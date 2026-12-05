import { NextResponse, after } from "next/server";
import { createHash, randomInt } from "node:crypto";
import type { Lead, Trip } from "@/lib/lead-email";
import { SITE_URL } from "@/lib/config";
import * as store from "@/lib/server/inquiries";
import { mailConfigured, sendConfirmation, sendLead } from "@/lib/server/mail";
import { processDueSoon } from "@/lib/server/retry";
import { alert, errCode, log } from "@/lib/server/log";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 30;

// Receives every website form (trip requests, offers sign-ups). Server only: no env var here reaches the browser.
//
// Flow: validate → de-duplicate → rate-limit → SAVE to the database (encrypted, lib/server/inquiries.ts) →
// e-mail Masia (lib/server/mail.ts) → customer confirmation (best effort) → { ok, ref }.
//   * Saved but the e-mail failed: the visitor still gets { ok, ref } (the request is safe and is re-sent
//     automatically by lib/server/retry.ts), and an alert goes out.
//   * No database configured (DATABASE_URL unset): e-mail only, and the visitor sees an error if it fails
//     (the form then offers WhatsApp with the request filled in), so nothing is silently lost.
// Logs carry only the reference and technical codes (lib/server/log.ts), never the customer's details.

// ---- abuse limits (in memory, per server instance; Vercel keeps warm instances, so these hold for bursts) ----
const MIN = 60_000;
const buckets = new Map<string, number[]>();
/** Records a hit and returns true when key has more than max hits inside win ms. */
function over(key: string, max: number, win: number) {
  const now = Date.now();
  const list = (buckets.get(key) || []).filter((t) => now - t < win);
  list.push(now);
  buckets.set(key, list);
  if (buckets.size > 5000) for (const [k, v] of buckets) if (!v.some((t) => now - t < 60 * MIN)) buckets.delete(k);
  return list.length > max;
}

// ---- duplicate protection inside one instance (two identical requests at the same moment); the database's unique
// keys cover the rest (other instances, later retries).
type Result = { ok: true; ref: string; confirm: boolean } | { ok: false; error: string; status: number };
const seen = new Map<string, { at: number; done: Promise<Result> }>();
const DEDUPE_MS = 15 * MIN;
function prune() {
  const now = Date.now();
  for (const [k, v] of seen) if (now - v.at > DEDUPE_MS) seen.delete(k);
}

// ---- input cleaning ------------------------------------------------------------------------------------
// Strips control characters (incl. CR/LF, which is what header injection needs) and bidi overrides that
// could disguise text; keeps line breaks only where multiline is allowed (the message).
function str(v: unknown, max = 200, multiline = false) {
  if (typeof v !== "string") return "";
  let s = v.normalize("NFC").replace(/[\u202A-\u202E\u2066-\u2069]/g, "");
  s = multiline ? s.replace(/\r\n?/g, "\n").replace(/[\u0000-\u0009\u000B-\u001F\u007F\u2028\u2029]/g, "") : s.replace(/[\u0000-\u001F\u007F\u2028\u2029]+/g, " ");
  return s.replace(/[ \t]+/g, " ").replace(/\n{4,}/g, "\n\n\n").trim().slice(0, max);
}
const isEmail = (s: string) =>
  s.length <= 254 && /^[^\s@<>()[\]\\,;:"]{1,64}@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)*\.[A-Za-z]{2,24}$/.test(s);
// International or Israeli numbers: digits with optional + ( ) - . spaces; 7–15 digits in total.
const isPhone = (s: string) => /^\+?[\d\s\-().]{7,24}$/.test(s) && (s.match(/\d/g)?.length ?? 0) >= 7 && (s.match(/\d/g)?.length ?? 0) <= 15;
const isName = (s: string) => s.length >= 2 && /\p{L}/u.test(s) && !/https?:|www\.|[<>]/i.test(s);
const path = (v: unknown) => { const s = str(v, 200); return /^\/[\w\-./%#?=&~]*$/.test(s) ? s : ""; };
const TRIP_KEYS = ["src", "type", "dest", "from", "dates", "travellers", "budget", "match", "region", "interests", "length", "stay", "passport", "rooms", "pickup", "drop", "time", "bags", "vehicle"] as const;

// Reference: MS-YYMMDD-XXXX (Israel date + 4 unambiguous characters), e.g. MS-261205-7KQ2.
function newRef(at: Date) {
  const d = at.toLocaleDateString("en-CA", { timeZone: "Asia/Jerusalem" }).replace(/-/g, "").slice(2);
  const A = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";
  return `MS-${d}-${Array.from({ length: 4 }, () => A[randomInt(A.length)]).join("")}`;
}

const fail = (error: string, status: number) => NextResponse.json({ ok: false, error }, { status });

/** Saves, e-mails, confirms. Never throws. */
async function deliver(lead: Lead & { ref: string }, keys: { rid?: string; dedupeKey: string }): Promise<Result> {
  // 1. Save first (if a database is configured), so an e-mail outage can't lose the request.
  let stored = false;
  const state = store.storeState();
  if (state === "misconfigured") await alert("lead_store_misconfigured", { hint: "LEAD_ENCRYPTION_KEY missing or not 32 bytes" });
  if (state === "on") {
    for (let i = 0; i < 2 && !stored; i++) {
      try {
        const r = await store.create(lead, keys);
        if (r.status === "duplicate") {
          log("info", "lead_duplicate", { ref: r.ref, status: r.emailStatus });
          return { ok: true, ref: r.ref, confirm: false };
        }
        stored = true;
        log("info", "lead_stored", { ref: lead.ref, kind: lead.kind });
      } catch (err) {
        if (errCode(err) === "REF_COLLISION") { lead.ref = newRef(new Date()); continue; }
        await alert("lead_store_failed", { ref: lead.ref, code: errCode(err) });
        break; // fall back to e-mail only
      }
    }
  }

  // 2. E-mail Masia.
  if (!mailConfigured()) {
    await alert("lead_mail_not_configured", { ref: lead.ref, stored });
    return stored ? { ok: true, ref: lead.ref, confirm: false } : { ok: false, error: "config", status: 500 };
  }
  try {
    await sendLead(lead);
  } catch (err) {
    const code = errCode(err);
    if (stored) {
      await store.markFailed(lead.ref, 1, code).catch(() => {});
      await alert("lead_email_failed_queued", { ref: lead.ref, code });
      return { ok: true, ref: lead.ref, confirm: false };
    }
    await alert("lead_email_failed_lost", { ref: lead.ref, code, note: "no database: the visitor was asked to retry or use WhatsApp" });
    return { ok: false, error: "send", status: 502 };
  }
  if (stored) await store.markSent(lead.ref).catch((err) => log("warn", "lead_mark_sent_failed", { ref: lead.ref, code: errCode(err) }));

  // 3. Customer confirmation, best effort (Masia already has the request).
  const c = await sendConfirmation(lead);
  if (stored) await store.markConfirm(lead.ref, c).catch(() => {});
  return { ok: true, ref: lead.ref, confirm: c === "sent" };
}

export async function POST(req: Request) {
  // Only this site may post here (blocks other sites from using the form to send mail). Tools without an Origin header pass.
  const origin = req.headers.get("origin");
  if (origin) {
    const host = req.headers.get("x-forwarded-host") || req.headers.get("host") || "";
    const allowed = [host, new URL(SITE_URL).host, "www." + new URL(SITE_URL).host.replace(/^www\./, "")];
    let oh = ""; try { oh = new URL(origin).host; } catch {}
    if (!allowed.includes(oh)) return fail("origin", 403);
  }
  if (Number(req.headers.get("content-length") || 0) > 32_000) return fail("size", 413);

  let b: Record<string, unknown>;
  try { b = await req.json(); } catch { return fail("bad", 400); }
  if (!b || typeof b !== "object") return fail("bad", 400);

  // Bot traps: a hidden field people never see, and forms sent faster than a person can type.
  // Bots get a normal-looking answer so they don't adapt; nothing is sent.
  if (str(b.hp_url) || str(b.company)) { log("warn", "lead_bot_honeypot"); return NextResponse.json({ ok: true, ref: "" }); }
  const elapsed = Number(b.elapsed);
  if (Number.isFinite(elapsed) && elapsed >= 0 && elapsed < 1500) { log("warn", "lead_bot_too_fast"); return NextResponse.json({ ok: true, ref: "" }); }

  const email = str(b.email, 254).toLowerCase();
  const lang = ["he", "ar", "en"].includes(str(b.lang, 5)) ? str(b.lang, 5) : "he";
  if (!isEmail(email)) return fail("email", 400);
  const at = new Date();
  const meta = { at, page: path(b.page), landing: path(b.landing), src: /^[a-z>\s]{1,60}$/.test(str(b.src, 60)) ? str(b.src, 60) : "" };

  let lead: Lead;
  if (b.kind === "newsletter") {
    lead = { kind: "newsletter", email, lang, ...meta };
  } else {
    const name = str(b.name, 100), phone = str(b.phone, 30);
    if (!name || !phone) return fail("fields", 400);
    if (!isName(name)) return fail("name", 400);
    if (!isPhone(phone)) return fail("phone", 400);
    let trip: Trip = {};
    try {
      const t = typeof b.trip === "string" && b.trip ? JSON.parse(b.trip.slice(0, 8000)) : {};
      if (t && typeof t === "object") trip = Object.fromEntries(TRIP_KEYS.map((k) => [k, str((t as Record<string, unknown>)[k], 160)]).filter(([, v]) => v));
    } catch {}
    // Drop the summary the trip planner pre-filled (it duplicates the trip details); keep whatever the visitor typed.
    let message = str(b.message, 4000, true);
    const auto = str(b.auto, 4000, true);
    if (auto && message.startsWith(auto)) message = message.slice(auto.length).trim();
    lead = { kind: "trip", name, email, phone, lang, trip, destination: str(b.destination, 120), message, ...meta };
  }

  // Same request again (double click, retry after a timeout, two tabs)? Answer with the first one's result.
  prune();
  const rid = /^[\w-]{8,64}$/.test(str(b.rid, 64)) ? str(b.rid, 64) : "";
  const { at: _at, page: _p, landing: _l, src: _s, ...content } = lead;
  const fp = createHash("sha256").update(JSON.stringify(content)).digest("hex");
  const prev = (rid && seen.get(`rid:${rid}`)) || seen.get(`fp:${fp}`);
  if (prev) {
    const r = await prev.done;
    log("info", "lead_duplicate", { ref: r.ok ? r.ref : undefined, code: r.ok ? undefined : r.error });
    return r.ok ? NextResponse.json(r) : fail(r.error, r.status);
  }

  // Rate limits, counted only for valid, new requests: 5 per visitor (IP) per 10 minutes, 200 per hour overall.
  // Platform-set headers first (Vercel overwrites these, so a visitor can't fake them to dodge the limit).
  // The address is only used as an in-memory counter key; it is never logged or stored.
  const ip = req.headers.get("x-vercel-forwarded-for")?.split(",")[0].trim() || req.headers.get("x-real-ip")
    || req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (over(`ip:${ip}`, 5, 10 * MIN) || over("all", 200, 60 * MIN)) {
    log("warn", "lead_rate_limited");
    return fail("rate", 429);
  }

  const full = Object.assign(lead, { ref: newRef(at) });
  // The same content within the same 15-minute window counts as one inquiry across all server instances.
  const dedupeKey = `${fp}:${Math.floor(at.getTime() / DEDUPE_MS)}`;
  const done = deliver(full, { rid: rid || undefined, dedupeKey });
  const entry = { at: Date.now(), done };
  seen.set(`fp:${fp}`, entry);
  if (rid) seen.set(`rid:${rid}`, entry);
  const r = await done;
  if (!r.ok) { seen.delete(`fp:${fp}`); if (rid) seen.delete(`rid:${rid}`); return fail(r.error, r.status); }
  // After answering: re-send any earlier inquiries whose e-mail is due for a retry.
  if (store.storeState() === "on") after(processDueSoon);
  return NextResponse.json(r);
}
