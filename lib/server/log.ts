// Server-side structured logging and alerting. Server code only (API routes, instrumentation).
//
// Every log line is one JSON object: { level, event, ...fields, t }. Only technical facts go in: an event name, the
// inquiry reference, error codes, counts and timings. Never personal data: field names that usually carry it are
// dropped, and any value that looks like an e-mail address or phone number is masked, as a safety net.
//
// Alerts: when ALERT_WEBHOOK_URL is set (a Slack, Discord or Microsoft Teams incoming-webhook URL), alert() also
// posts a one-line message there, at most once per event type per 10 minutes per server instance.

type Level = "info" | "warn" | "error";
type Value = string | number | boolean | null | undefined;
export type Fields = Record<string, Value>;

const DENY = /^(name|email|e-?mail|phone|tel|message|msg|text|lead|payload|body|ip|address|to|from|replyto|subject|html|trip|password|pass|secret|token|key|auth)$/i;
const EMAIL = /[^\s@<>"']+@[^\s@<>"']+\.[a-z]{2,}/gi;
// Must not start right after a letter, digit or "-", so our inquiry references (MS-261205-1234, whose date + suffix
// can be 10 digits) are never mistaken for a phone number.
const PHONE = /(?<![\w-])\+?\d[\d\s().-]{6,}\d/g;

function clean(fields: Fields = {}) {
  const out: Record<string, Value> = {};
  for (const [k, v] of Object.entries(fields)) {
    if (v === undefined || DENY.test(k)) continue;
    // phone-like runs with 9+ digits are masked
    out[k] = typeof v === "string"
      ? v.slice(0, 300).replace(EMAIL, "[email]").replace(PHONE, (m) => ((m.match(/\d/g)?.length ?? 0) >= 9 ? "[number]" : m))
      : v;
  }
  return out;
}

export function log(level: Level, event: string, fields?: Fields) {
  const line = JSON.stringify({ level, event, ...clean(fields), t: new Date().toISOString() });
  (level === "error" ? console.error : level === "warn" ? console.warn : console.info)(line);
}

/**
 * A short, safe description of an error: SMTP reply code, Node/driver error code or the error's class name.
 * Never the message itself, which can contain addresses or connection details.
 */
export function errCode(err: unknown): string {
  const e = err as { responseCode?: number; code?: string | number; name?: string } | null;
  if (!e) return "unknown";
  if (typeof e.responseCode === "number") return `smtp_${e.responseCode}`;
  if (e.code != null && /^[A-Za-z0-9_]{1,40}$/.test(String(e.code))) return String(e.code);
  return /^[A-Za-z]{1,40}$/.test(e.name || "") ? e.name! : "unknown";
}

const lastAlert = new Map<string, number>();
const ALERT_EVERY = 10 * 60_000;

/** Logs an error and, if a webhook is configured, notifies the team (throttled). Never throws. */
export async function alert(event: string, fields?: Fields) {
  log("error", event, fields);
  const url = process.env.ALERT_WEBHOOK_URL;
  if (!url) return;
  const now = Date.now();
  if (now - (lastAlert.get(event) ?? 0) < ALERT_EVERY) return;
  lastAlert.set(event, now);
  const c = clean(fields);
  const detail = Object.entries(c).map(([k, v]) => `${k}=${v}`).join(" ");
  const text = `⚠️ Masia website: ${event}${detail ? ` (${detail})` : ""} [${process.env.VERCEL_ENV || process.env.NODE_ENV}]`;
  try {
    // `text` for Slack/Teams, `content` for Discord
    await fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ text, content: text }), signal: AbortSignal.timeout(3000) });
  } catch (err) {
    log("warn", "alert_webhook_failed", { code: errCode(err) });
  }
}
