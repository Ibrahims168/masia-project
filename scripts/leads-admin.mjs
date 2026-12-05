// Masia inquiry store: local admin tool. Runs on YOUR computer only (needs the production DATABASE_URL and
// LEAD_ENCRYPTION_KEY, e.g. in .env.local, which is git-ignored). Nothing here is exposed on the website.
//
//   node --env-file=.env.local scripts/leads-admin.mjs stats            counts by status (no personal data)
//   node --env-file=.env.local scripts/leads-admin.mjs list             undelivered inquiries: ref, age, attempts, error code
//   node --env-file=.env.local scripts/leads-admin.mjs show MS-261205-7KQ2   decrypts one inquiry and prints it here
//   node --env-file=.env.local scripts/leads-admin.mjs requeue MS-261205-7KQ2 | all   retry e-mail now (next cron run / next inquiry)
//
// Use `show` only when an inquiry could not be e-mailed (status gave_up); then handle it by hand.
import postgres from "postgres";
import { createDecipheriv } from "node:crypto";

const URL = process.env.DATABASE_URL || process.env.POSTGRES_URL;
if (!URL) { console.error("DATABASE_URL is not set"); process.exit(1); }
const local = /@(localhost|127\.0\.0\.1)[:/]/.test(URL);
const sql = postgres(URL, { max: 1, prepare: false, ssl: local || /sslmode=disable/.test(URL) ? false : "require", onnotice: () => {} });
const [cmd, arg] = process.argv.slice(2);

function open(blob, aad) {
  const key = Buffer.from(process.env.LEAD_ENCRYPTION_KEY || "", "base64");
  if (key.length !== 32) throw new Error("LEAD_ENCRYPTION_KEY is missing or not 32 bytes");
  const d = createDecipheriv("aes-256-gcm", key, blob.subarray(1, 13));
  d.setAAD(Buffer.from(aad));
  d.setAuthTag(blob.subarray(13, 29));
  return JSON.parse(Buffer.concat([d.update(blob.subarray(29)), d.final()]).toString("utf8"));
}

try {
  if (cmd === "stats") {
    console.table(await sql`SELECT email_status, confirm_status, count(*)::int AS n, count(payload)::int AS with_details
      FROM inquiries GROUP BY 1, 2 ORDER BY 1, 2`);
  } else if (cmd === "list") {
    console.table(await sql`SELECT ref, kind, to_char(created_at, 'YYYY-MM-DD HH24:MI') AS created, email_status, email_attempts AS attempts,
        last_error, to_char(next_attempt_at, 'YYYY-MM-DD HH24:MI') AS next_try
      FROM inquiries WHERE email_status <> 'sent' AND payload IS NOT NULL ORDER BY created_at`);
  } else if (cmd === "show" && arg) {
    const [r] = await sql`SELECT ref, payload, email_status FROM inquiries WHERE ref = ${arg}`;
    if (!r) console.error("not found");
    else if (!r.payload) console.error("details already erased by the retention policy");
    else console.log(JSON.stringify({ status: r.email_status, ...open(r.payload, r.ref) }, null, 2));
  } else if (cmd === "requeue" && arg) {
    const rows = arg === "all"
      ? await sql`UPDATE inquiries SET email_status = 'failed', email_attempts = 1, next_attempt_at = now() WHERE email_status = 'gave_up' AND payload IS NOT NULL RETURNING ref`
      : await sql`UPDATE inquiries SET email_status = 'failed', email_attempts = 1, next_attempt_at = now() WHERE ref = ${arg} AND payload IS NOT NULL RETURNING ref`;
    console.log(`requeued ${rows.length}`);
  } else {
    console.log("usage: stats | list | show <ref> | requeue <ref|all>");
  }
} finally {
  await sql.end();
}
