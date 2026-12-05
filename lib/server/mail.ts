// Sends inquiry e-mails through the Hostinger mailbox (SMTP). Server code only; used by the lead API and the retry job.
//   SMTP_PASS          required. Password of the info@masiaofficials.com mailbox (Hostinger → Emails → Manage).
//   SMTP_USER          mailbox that sends. Default info@masiaofficials.com
//   SMTP_HOST          default smtp.hostinger.com     SMTP_PORT  default 465 (SSL)
//   LEAD_TO            where inquiries arrive (comma-separated for several). Default: same mailbox as SMTP_USER
//   LEAD_CONFIRMATION  "off" stops the automatic confirmation e-mail to the customer. Default on.
import { createHash } from "node:crypto";
import nodemailer, { type SendMailOptions, type Transporter } from "nodemailer";
import { renderLead, renderConfirmation, LOGO_CID, type Lead } from "@/lib/lead-email";
import { LOGO_PNG_BASE64 } from "@/lib/email-logo";
import { errCode, log } from "@/lib/server/log";

const USER = process.env.SMTP_USER || "info@masiaofficials.com";
const TO = process.env.LEAD_TO || USER;
const PORT = Number(process.env.SMTP_PORT || 465);
const CONFIRM = process.env.LEAD_CONFIRMATION !== "off";

export const mailConfigured = () => !!process.env.SMTP_PASS;

let transport: Transporter | null = null;
const mailer = () => (transport ??= nodemailer.createTransport({
  host: process.env.SMTP_HOST || "smtp.hostinger.com",
  port: PORT,
  secure: PORT === 465,
  auth: { user: USER, pass: process.env.SMTP_PASS },
  connectionTimeout: 10_000, greetingTimeout: 10_000, socketTimeout: 20_000,
}));

async function send(opts: SendMailOptions) {
  try { return await mailer().sendMail(opts); } catch (err) {
    // one quick retry for a dropped connection or a temporary (4xx) refusal; not for a wrong password (535) or a rejected address
    const code = (err as { responseCode?: number }).responseCode;
    if (code && !(code >= 400 && code < 500)) throw err;
    await new Promise((r) => setTimeout(r, 1200));
    return mailer().sendMail(opts);
  }
}

/** E-mails the inquiry to Masia. Throws on failure (the caller records errCode(err)). */
export async function sendLead(lead: Lead & { ref: string }) {
  const { subject, html, text } = renderLead(lead);
  const t0 = Date.now();
  const info = await send({
    from: { name: "Masia Website", address: USER }, to: TO,
    replyTo: lead.kind === "trip" ? { name: lead.name, address: lead.email } : lead.email,
    subject, html, text, headers: { "X-Masia-Ref": lead.ref },
  });
  log("info", "lead_email_sent", { ref: lead.ref, kind: lead.kind, ms: Date.now() - t0, smtp: String(info.response || "").slice(0, 3) });
}

// Confirmations are capped at 3 per address per day (per server instance), so nobody can use the form to flood
// someone else's inbox. The address is only kept as a one-way hash.
const confirmHits = new Map<string, number[]>();
function overConfirmCap(email: string) {
  const key = createHash("sha256").update(email).digest("base64url");
  const now = Date.now(), day = 86_400_000;
  const list = (confirmHits.get(key) || []).filter((t) => now - t < day);
  list.push(now);
  confirmHits.set(key, list);
  if (confirmHits.size > 5000) for (const [k, v] of confirmHits) if (!v.some((t) => now - t < day)) confirmHits.delete(k);
  return list.length > 3;
}

/** Customer confirmation (trip requests only), best effort: never throws. */
export async function sendConfirmation(lead: Lead & { ref: string }): Promise<"sent" | "skipped" | "failed"> {
  if (!CONFIRM || lead.kind !== "trip" || overConfirmCap(lead.email)) return "skipped";
  try {
    const c = renderConfirmation(lead);
    await send({
      from: { name: "Masia", address: USER }, to: { name: lead.name, address: lead.email }, replyTo: TO.split(",")[0].trim(),
      subject: c.subject, html: c.html, text: c.text,
      headers: { "X-Masia-Ref": lead.ref, "Auto-Submitted": "auto-generated", "X-Auto-Response-Suppress": "All" },
      attachments: [{ filename: "masia.png", content: Buffer.from(LOGO_PNG_BASE64, "base64"), contentType: "image/png", cid: LOGO_CID, contentDisposition: "inline" }],
    });
    log("info", "confirmation_sent", { ref: lead.ref });
    return "sent";
  } catch (err) {
    log("warn", "confirmation_failed", { ref: lead.ref, code: errCode(err) });
    return "failed";
  }
}
