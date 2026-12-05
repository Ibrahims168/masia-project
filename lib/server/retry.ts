// Retries inquiry e-mails that failed (or were interrupted). Called by the cron route and, opportunistically, right
// after each new inquiry. Safe to run in parallel: rows are leased (lib/server/inquiries.ts → claimDue).
import * as store from "@/lib/server/inquiries";
import { mailConfigured, sendConfirmation, sendLead } from "@/lib/server/mail";
import { alert, errCode, log } from "@/lib/server/log";

export async function processDue(limit = 10) {
  const res = { tried: 0, sent: 0, failed: 0, gaveUp: 0 };
  if (store.storeState() !== "on" || !mailConfigured()) return res;
  for (const d of await store.claimDue(limit)) {
    res.tried++;
    try {
      await sendLead(d.lead);
      await store.markSent(d.ref);
      res.sent++;
      log("info", "lead_email_retry_sent", { ref: d.ref, attempt: d.attempts });
      if (d.confirmStatus === "pending") await store.markConfirm(d.ref, await sendConfirmation(d.lead));
    } catch (err) {
      const code = errCode(err);
      const last = await store.markFailed(d.ref, d.attempts, code);
      if (last) { res.gaveUp++; await alert("lead_email_gave_up", { ref: d.ref, attempts: d.attempts, code }); }
      else { res.failed++; log("warn", "lead_email_retry_failed", { ref: d.ref, attempt: d.attempts, code }); }
    }
  }
  return res;
}

let lastRun = 0;
/** At most once a minute per instance; used after a new inquiry has been answered. Never throws. */
export async function processDueSoon() {
  if (Date.now() - lastRun < 60_000) return;
  lastRun = Date.now();
  try { await processDue(3); } catch (err) { log("warn", "retry_pass_failed", { code: errCode(err) }); }
}
