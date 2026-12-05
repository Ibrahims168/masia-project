import { NextResponse } from "next/server";
import * as store from "@/lib/server/inquiries";
import { mailConfigured } from "@/lib/server/mail";
import { errCode, log } from "@/lib/server/log";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// For an uptime monitor (e.g. Better Stack / UptimeRobot, checking every few minutes): 200 = the site can take
// inquiries, 503 = something a visitor would notice is broken (e-mail not configured, or the database configured but
// unreachable). It reveals only coarse states, no versions, hosts or data, and makes no e-mail login (no SMTP load).
export async function GET() {
  const mail = mailConfigured() ? "configured" : "missing";
  const state = store.storeState();
  let db: "off" | "ok" | "error" | "misconfigured" = state === "on" ? "ok" : state;
  if (db === "ok") {
    try { await store.ping(); } catch (err) { db = "error"; log("error", "health_db_unreachable", { code: errCode(err) }); }
  }
  const ok = mail === "configured" && db !== "error" && db !== "misconfigured";
  return NextResponse.json({ status: ok ? "ok" : "degraded", mail, db }, { status: ok ? 200 : 503, headers: { "Cache-Control": "no-store" } });
}
