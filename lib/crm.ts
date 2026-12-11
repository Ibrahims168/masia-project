"use client";
// Masia's own CRM (Supabase project "masia-site", schema in db/crm.sql).
// The site only calls three locked-down database functions with the publishable key (safe to ship to browsers:
// it can't read or change any table). The /admin page signs in separately to read the data.
//   site_ping   every 30 s while the tab is visible → "who is on the site now" + source of each visit
//   site_signal buying signals: WhatsApp click, visa check, finished trip planner
//   site_lead   a copy of every form that /api/lead accepted (the e-mail flow is unchanged)
// Everything is best effort: a failure here never affects the visitor.
import { TRACKING_ON } from "@/lib/track";

export const CRM_URL = "https://yjraxxxnbtduwjchxuoj.supabase.co";
export const CRM_KEY = "sb_publishable_Z5-dFmB3SITu4zJqUsGqmg_XSuCKXld";

const SESSION_KEY = "masia_sid";
const SOURCE_KEY = "masia_src";

function rpc(fn: string, args: Record<string, unknown>) {
  if (!TRACKING_ON || typeof window === "undefined") return;
  try {
    fetch(`${CRM_URL}/rest/v1/rpc/${fn}`, {
      method: "POST", keepalive: true,
      headers: { apikey: CRM_KEY, "Content-Type": "application/json" },
      body: JSON.stringify(args),
    }).catch(() => {});
  } catch {}
}

/** One random id per browser (no personal data), so signals and a later form can be linked. */
export function sessionId(): string {
  try {
    let s = localStorage.getItem(SESSION_KEY);
    if (!s || s.length < 8) {
      s = typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2, 12)}`;
      localStorage.setItem(SESSION_KEY, s);
    }
    return s;
  } catch { return ""; }
}

type Source = { source: string; campaign: string; landing: string };
/** First-touch source: UTM tags if present, otherwise the referring site, otherwise "direct". Kept for the browser. */
function source(): Source {
  try {
    const saved = localStorage.getItem(SOURCE_KEY);
    if (saved) return JSON.parse(saved) as Source;
    const q = new URLSearchParams(location.search);
    let src = q.get("utm_source") || (q.get("fbclid") ? "facebook" : q.get("gclid") ? "google" : "");
    if (!src && document.referrer) {
      try { const h = new URL(document.referrer).hostname.replace(/^www\./, ""); if (h && h !== location.hostname) src = h; } catch {}
    }
    // campaign + ad (utm_content = the ad's name, set as a dynamic URL parameter on the Meta ads)
    const campaign = [q.get("utm_campaign"), q.get("utm_content")].filter(Boolean).join(" · ");
    const s: Source = { source: (src || "direct").slice(0, 60), campaign: campaign.slice(0, 80), landing: location.pathname.slice(0, 200) };
    localStorage.setItem(SOURCE_KEY, JSON.stringify(s));
    return s;
  } catch { return { source: "direct", campaign: "", landing: "" }; }
}

const device = () => (typeof window !== "undefined" && window.matchMedia?.("(max-width: 767px)").matches ? "mobile" : "desktop");

/** Heartbeat. newPage = a page view (first load or route change), not just the 30 s tick. */
export function ping(newPage = false) {
  const id = sessionId();
  if (!id) return;
  const s = source();
  rpc("site_ping", { p_session: id, p_source: s.source, p_campaign: s.campaign || null, p_landing: s.landing, p_device: device(), p_path: location.pathname, p_new_page: newPage });
}

export type Signal = "whatsapp" | "visa_check" | "planner_done";
// The same signals go to the Meta Pixel as custom events (destination key only, never personal data), so ads can
// re-target people who checked a visa or finished the planner for a given destination.
const PIXEL_EVENT: Partial<Record<Signal, string>> = { visa_check: "VisaCheck", planner_done: "PlannerDone" };
export function signal(kind: Signal, detail?: string) {
  const id = sessionId();
  if (id) rpc("site_signal", { p_session: id, p_kind: kind, p_detail: detail ? String(detail).slice(0, 120) : null });
  const ev = PIXEL_EVENT[kind];
  if (ev && TRACKING_ON) try { (window as unknown as { fbq?: (...a: unknown[]) => void }).fbq?.("trackCustom", ev, detail ? { destination: String(detail).slice(0, 40) } : {}); } catch {}
}

/** A copy of a form the lead API accepted. */
export function saveLead(body: Record<string, unknown>, ref: string) {
  const lead: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(body)) if (typeof v === "string" || typeof v === "number") lead[k] = String(v).slice(0, 2000);
  // Meta's browser ids, so a later "booked" (Conversions API, db/crm-capi.sql) is matched to the ad click.
  try {
    const c = (n: string) => document.cookie.split("; ").find((x) => x.startsWith(n + "="))?.slice(n.length + 1);
    const fbp = c("_fbp"), fbc = c("_fbc");
    if (fbp) lead.fbp = fbp.slice(0, 120);
    if (fbc) lead.fbc = fbc.slice(0, 200);
  } catch {}
  rpc("site_lead", { p_session: sessionId() || null, p_ref: ref || null, p_lead: lead });
}
