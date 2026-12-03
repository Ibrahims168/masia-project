import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { renderLead, type Lead, type Trip } from "@/lib/lead-email";

export const runtime = "nodejs";

// Receives the contact form + offers signup and e-mails them through the Hostinger mailbox (SMTP).
// Env vars (Vercel → Settings → Environment Variables, or .env.local for local testing):
//   SMTP_PASS  required. The password of the info@masiaofficials.com mailbox (Hostinger → Emails → Manage).
//   SMTP_USER  mailbox that sends. Default info@masiaofficials.com
//   SMTP_HOST  default smtp.hostinger.com     SMTP_PORT  default 465 (SSL)
//   LEAD_TO    where leads arrive. Default: same mailbox as SMTP_USER
const USER = process.env.SMTP_USER || "info@masiaofficials.com";
const TO = process.env.LEAD_TO || USER;
const PORT = Number(process.env.SMTP_PORT || 465);

const transport = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "smtp.hostinger.com",
  port: PORT,
  secure: PORT === 465,
  auth: { user: USER, pass: process.env.SMTP_PASS },
});

// Light spam protection: max 5 submissions per IP per 10 minutes (per server instance).
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now(), win = 10 * 60_000;
  const list = (hits.get(ip) || []).filter((t) => now - t < win);
  list.push(now);
  hits.set(ip, list);
  return list.length > 5;
}

const str = (v: unknown, max = 200) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const isEmail = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);

export async function POST(req: Request) {
  let b: Record<string, unknown>;
  try { b = await req.json(); } catch { return NextResponse.json({ ok: false }, { status: 400 }); }

  // Honeypot: real visitors never see or fill the "company" field.
  if (str(b.company)) return NextResponse.json({ ok: true });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (limited(ip)) return NextResponse.json({ ok: false, error: "rate" }, { status: 429 });

  const email = str(b.email, 120), lang = str(b.lang, 5);
  if (!isEmail(email)) return NextResponse.json({ ok: false, error: "email" }, { status: 400 });

  let lead: Lead;
  if (b.kind === "newsletter") {
    lead = { kind: "newsletter", email, lang };
  } else {
    const name = str(b.name, 100), phone = str(b.phone, 40);
    if (!name || !phone) return NextResponse.json({ ok: false, error: "fields" }, { status: 400 });
    let trip: Trip = {};
    try {
      const t = typeof b.trip === "string" && b.trip ? JSON.parse(b.trip) : {};
      trip = Object.fromEntries(["src", "type", "dest", "from", "dates", "travellers", "budget", "match", "region", "interests", "length", "stay", "passport", "rooms", "pickup", "drop", "time", "bags", "vehicle"].map((k) => [k, str(t?.[k], 120)]).filter(([, v]) => v));
    } catch {}
    // Drop the summary the trip planner pre-filled (it duplicates the trip details); keep whatever the visitor typed.
    let message = str(b.message, 4000);
    const auto = str(b.auto, 4000);
    if (auto && message.startsWith(auto)) message = message.slice(auto.length).trim();
    lead = { kind: "trip", name, email, phone, lang, trip, destination: str(b.destination, 120), message };
  }

  if (!process.env.SMTP_PASS) {
    console.error("[lead] SMTP_PASS is not set; lead not sent:", lead);
    return NextResponse.json({ ok: false, error: "config" }, { status: 500 });
  }

  const { subject, html, text } = renderLead(lead);
  try {
    await transport.sendMail({ from: `"Masia Website" <${USER}>`, to: TO, replyTo: email, subject, html, text });
  } catch (err) {
    console.error("[lead] SMTP error", err);
    return NextResponse.json({ ok: false, error: "send" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
