import { NextResponse } from "next/server";
import { timingSafeEqual } from "node:crypto";
import * as store from "@/lib/server/inquiries";
import { mailConfigured } from "@/lib/server/mail";
import { processDue } from "@/lib/server/retry";
import { alert, errCode, log } from "@/lib/server/log";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

// Scheduled job (vercel.json → crons): re-sends inquiry e-mails that failed, applies the retention policy and
// raises alerts for anything undelivered. Only Vercel Cron (or a scheduler you configure) can call it: the request
// must carry "Authorization: Bearer <CRON_SECRET>". Without CRON_SECRET set, the route is disabled.
// The answer contains counts only, never inquiry contents.
function authorized(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret) return false;
  const got = Buffer.from(req.headers.get("authorization") || "");
  const want = Buffer.from(`Bearer ${secret}`);
  return got.length === want.length && timingSafeEqual(got, want);
}

export async function GET(req: Request) {
  if (!authorized(req)) return NextResponse.json({ ok: false }, { status: 401 });
  const state = store.storeState();
  if (state !== "on") {
    if (state === "misconfigured") await alert("lead_store_misconfigured", { hint: "LEAD_ENCRYPTION_KEY missing or not 32 bytes" });
    return NextResponse.json({ ok: true, store: state });
  }
  try {
    const retry = mailConfigured() ? await processDue(25) : null;
    if (!mailConfigured()) await alert("lead_mail_not_configured", { where: "cron" });
    const kept = await store.housekeeping();
    const s = await store.stats();
    if (s.gave_up > 0 || s.oldest_undelivered_min > 60) await alert("leads_undelivered", { gave_up: s.gave_up, failed: s.failed, oldest_min: s.oldest_undelivered_min });
    log("info", "cron_leads", { tried: retry?.tried ?? 0, sent: retry?.sent ?? 0, failed: s.failed, gave_up: s.gave_up, erased: kept.erased, deleted: kept.deleted });
    return NextResponse.json({ ok: true, retry, retention: kept, stats: s });
  } catch (err) {
    await alert("cron_leads_failed", { code: errCode(err) });
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
