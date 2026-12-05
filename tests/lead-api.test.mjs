// Regression tests for the lead API (app/api/lead/route.ts): validation, header/HTML injection, bot traps,
// duplicate protection, rate limits, honest failure on an e-mail outage, and the security headers.
// No real e-mail is sent: run it against a local production build that points at tests/smtp-sink.mjs.
//
//   npm run build
//   npm run test:smtp-sink                                   # terminal 1
//   SMTP_HOST=127.0.0.1 SMTP_PORT=2525 SMTP_PASS=x SMTP_USER=sender@masia.test LEAD_TO=inbox@masia.test npx next start -p 3100   # terminal 2
//   BASE=http://localhost:3100 npm run test:api              # terminal 3
//
// Inquiry database (optional): start the server with DATABASE_URL, LEAD_ENCRYPTION_KEY, CRON_SECRET and
// LEAD_PAYLOAD_DAYS=0 (so the retention step can be checked right away), pass the same DATABASE_URL and CRON_SECRET
// to this test, and SERVER_LOG=<file the server's output goes to> to check that no customer details are logged.
// Use a throw-away test database only: the test reads and erases rows.
//
// Never point BASE at the live site: these tests submit forms.
import fs from "node:fs";
const BASE = process.env.BASE || "http://localhost:3100";
const MAIL = new URL("./.mail/", import.meta.url);
let ipN = 0;
const post = (body, { origin = BASE, ip, headers = {} } = {}) =>
  fetch(BASE + "/api/lead", {
    method: "POST",
    headers: { "content-type": "application/json", origin, "x-vercel-forwarded-for": ip || `10.0.${Date.now() % 250}.${++ipN}`, ...headers },
    body: typeof body === "string" ? body : JSON.stringify(body),
  }).then(async (r) => ({ status: r.status, body: await r.json().catch(() => null), headers: r.headers }));
const mails = () => fs.readdirSync(MAIL).filter((f) => f.endsWith(".eml")).length;
const base = (o = {}) => ({ kind: "trip", name: "בדיקה Test", email: `qa+${Math.random().toString(36).slice(2, 8)}@example.test`, phone: "+972 55-000-0000", lang: "he", elapsed: 9000, message: "TEST — QA automated check, please ignore", ...o });
let pass = 0, failN = 0;
const ok = (cond, name, extra = "") => { if (cond) pass++; else failN++; console.log(`${cond ? "PASS" : "FAIL"}  ${name} ${cond ? "" : extra}`); };

fs.rmSync(new URL("FAIL", MAIL), { force: true });
let m0 = mails();
let r = await post(base({ trip: JSON.stringify({ dest: "תאילנד", dates: "01/03/2027 – 10/03/2027", travellers: "2" }) }));
ok(r.status === 200 && r.body?.ok && /^MS-\d{6}-[A-Z2-9]{4}$/.test(r.body.ref), "valid trip lead accepted with reference", JSON.stringify(r.body));
ok(mails() - m0 === 2, "lead + customer confirmation delivered to SMTP", `got ${mails() - m0}`);
const files = fs.readdirSync(MAIL).filter((f) => f.endsWith(".eml")).sort((a, b) => parseInt(a) - parseInt(b));
const leadMail = fs.readFileSync(new URL(files.at(-2), MAIL), "utf8");
const confMail = fs.readFileSync(new URL(files.at(-1), MAIL), "utf8");
ok(/X-Env-To: .*inbox@masia\.test/.test(leadMail), "lead goes to LEAD_TO");
ok(/^Reply-To: .*qa\+/mi.test(leadMail), "lead reply-to is the customer");
ok(/X-Env-To: .*qa\+/.test(confMail) && /^Reply-To: .*inbox@masia\.test/mi.test(confMail), "confirmation to customer, reply-to Masia");
ok(/charset=utf-8/i.test(leadMail), "UTF-8 encoding declared");

// Validation
ok((await post(base({ email: "not-an-email" }))).body?.error === "email", "invalid e-mail rejected");
ok((await post(base({ phone: "12" }))).body?.error === "phone", "invalid phone rejected");
ok((await post(base({ name: "<script>" }))).body?.error === "name", "markup in name rejected");
ok((await post(base({ name: "" }))).body?.error === "fields", "missing name rejected");
ok((await post("{not json")).status === 400, "malformed JSON → 400");
ok((await post(base(), { origin: "https://evil.example" })).status === 403, "foreign Origin → 403");
ok((await post("x".repeat(40000), { headers: { "content-length": "40000" } })).status === 413, "oversized body → 413");

// Header injection: CR/LF in name/email must not create headers
m0 = mails();
r = await post(base({ name: "Eve\r\nBcc: victim@example.test", email: "eve@example.test\r\nBcc: v@example.test" }));
ok(r.body?.error === "email" || (r.body?.ok && !fs.readFileSync(new URL(`${mails()}.eml`, MAIL), "utf8").match(/^Bcc:/mi)), "CRLF header injection neutralised", JSON.stringify(r.body));
m0 = mails();
r = await post(base({ name: "Eve\r\nBcc: victim@example.test" }));
const last = fs.readFileSync(new URL(`${mails() - (r.body?.ok ? 1 : 0)}.eml`, MAIL), "utf8");
ok(r.body?.ok && !/^Bcc:/mi.test(last), "CRLF in name stays inside one header");

// HTML injection in message is escaped in the e-mail
m0 = mails();
r = await post(base({ message: "<img src=x onerror=alert(1)><a href='javascript:x'>hi</a>" }));
const leadHtml = fs.readFileSync(new URL(`${m0 + 1}.eml`, MAIL), "utf8");
ok(r.body?.ok && !/<img src=3Dx|<img src=x/i.test(leadHtml), "HTML in message escaped in lead e-mail");

// Bots
m0 = mails();
r = await post(base({ hp_url: "http://spam" }));
ok(r.body?.ok && r.body.ref === "" && mails() === m0, "honeypot: fake OK, nothing sent");
r = await post(base({ elapsed: 200 }));
ok(r.body?.ok && r.body.ref === "" && mails() === m0, "too-fast submit: fake OK, nothing sent");

// Duplicates
const dup = base({ rid: "dup-test-12345678" });
m0 = mails();
const [a, b] = await Promise.all([post(dup), post(dup)]);
ok(a.body?.ref && a.body.ref === b.body?.ref && mails() - m0 === 2, "parallel double-submit → one e-mail pair, same ref", `${a.body?.ref} ${b.body?.ref} mails=${mails() - m0}`);

// Rate limit (same IP): 5 per 10 min
const ip = "10.9.9.9";
const codes = [];
for (let i = 0; i < 7; i++) codes.push((await post(base(), { ip })).status);
ok(codes.slice(0, 5).every((c) => c === 200) && codes[6] === 429, "per-IP rate limit kicks in after 5", codes.join(","));

// Newsletter
m0 = mails();
r = await post({ kind: "newsletter", email: "news-qa@example.test", lang: "en", elapsed: 9000 });
ok(r.body?.ok && mails() - m0 === 1, "newsletter: one e-mail to Masia, no confirmation", `mails=${mails() - m0}`);

const DB = process.env.DATABASE_URL;
const sql = DB ? (await import("postgres")).default(DB, { max: 1, prepare: false, ssl: /localhost|127.0.0.1/.test(DB) ? false : "require", onnotice: () => {} }) : null;
const cron = (auth = `Bearer ${process.env.CRON_SECRET}`) => fetch(BASE + "/api/cron/leads", { headers: auth ? { authorization: auth } : {} });

if (!sql) {
  // No database: an e-mail failure must be reported honestly, and a retry goes through once mail works again.
  fs.writeFileSync(new URL("FAIL", MAIL), "");
  const failing = base({ rid: "fail-test-12345678" });
  r = await post(failing);
  ok(r.status === 502 && r.body?.error === "send", "SMTP failure → 502 'send' (not a fake success)", JSON.stringify(r.body));
  fs.rmSync(new URL("FAIL", MAIL));
  r = await post(failing);
  ok(r.status === 200 && r.body?.ok, "retry of the same request after recovery succeeds");
} else {
  // ---- Inquiry database -------------------------------------------------------------------------------------
  const one = base({ rid: "db-stored-12345678" });
  r = await post(one);
  const [row] = await sql`SELECT * FROM inquiries WHERE ref = ${r.body?.ref ?? ""}`;
  ok(!!row, "inquiry saved in the database", JSON.stringify(r.body));
  ok(row && row.email_status === "sent" && row.confirm_status === "sent", "delivery status tracked (sent + confirmation sent)", row && `${row.email_status}/${row.confirm_status}`);
  ok(row && Buffer.isBuffer(row.payload) && !row.payload.toString("latin1").includes(one.email.split("@")[0]) && !row.payload.toString("utf8").includes(one.phone), "stored details are encrypted (no plaintext e-mail/phone)");
  const before = (await sql`SELECT count(*)::int AS n FROM inquiries`)[0].n;
  const again = await post(one);
  ok(again.body?.ref === r.body?.ref && (await sql`SELECT count(*)::int AS n FROM inquiries`)[0].n === before, "re-submitting the same request: same reference, no second row");

  // e-mail outage: the visitor still gets a reference, the row waits for a retry, the cron re-sends it
  fs.writeFileSync(new URL("FAIL", MAIL), "");
  m0 = mails();
  const q = await post(base({ rid: "db-queued-12345678", email: "qa-queued@example.test" }));
  ok(q.status === 200 && q.body?.ok && /^MS-/.test(q.body.ref) && q.body.confirm === false, "mail outage with database: request accepted with reference (queued)", JSON.stringify(q.body));
  const [qrow] = await sql`SELECT * FROM inquiries WHERE ref = ${q.body?.ref ?? ""}`;
  ok(qrow?.email_status === "failed" && /^smtp_4/.test(qrow?.last_error || "") && qrow.email_attempts === 1, "failed attempt recorded with a technical code only", qrow && `${qrow.email_status} ${qrow.last_error}`);
  fs.rmSync(new URL("FAIL", MAIL));
  await sql`UPDATE inquiries SET next_attempt_at = now() - interval '1 second' WHERE ref = ${q.body.ref}`; // skip the back-off wait
  ok((await cron("")).status === 401 && (await cron("Bearer wrong")).status === 401, "cron route refuses requests without the secret");
  const c = await cron();
  const cj = await c.json().catch(() => null);
  const [qrow2] = await sql`SELECT * FROM inquiries WHERE ref = ${q.body.ref}`;
  ok(c.status === 200 && cj?.retry?.sent >= 1 && qrow2?.email_status === "sent" && qrow2.email_attempts === 2, "cron retry delivered the queued inquiry", JSON.stringify(cj?.retry));
  ok(mails() - m0 === 2, "retry sent the lead and the pending customer confirmation", `mails=${mails() - m0}`);
  ok(!JSON.stringify(cj).includes("@"), "cron answer contains counts only");
  ok(cj?.retention?.erased >= 1 && (await sql`SELECT count(*)::int AS n FROM inquiries WHERE email_status = 'sent' AND payload IS NOT NULL`)[0].n === 0, "retention: delivered details erased (LEAD_PAYLOAD_DAYS=0 in this test)", JSON.stringify(cj?.retention));

  // the same inquiry is never e-mailed twice by parallel workers (leases)
  fs.writeFileSync(new URL("FAIL", MAIL), "");
  const p = await post(base({ rid: "db-parallel-12345678", email: "qa-parallel@example.test" }));
  fs.rmSync(new URL("FAIL", MAIL));
  await sql`UPDATE inquiries SET next_attempt_at = now() - interval '1 second' WHERE ref = ${p.body?.ref ?? ""}`;
  m0 = mails();
  // Back-to-back workers: the first leases and sends it, the others must not touch it. (Truly parallel workers rely
  // on PostgreSQL row locks, FOR UPDATE SKIP LOCKED; set PARALLEL=1 to run them at once against a real server.)
  if (process.env.PARALLEL) await Promise.all([cron(), cron(), cron()]); else for (let i = 0; i < 3; i++) await cron();
  ok(mails() - m0 === 2, "repeated retry workers send the queued inquiry exactly once (lead + confirmation)", `mails=${mails() - m0}`);
  const h2 = await fetch(BASE + "/api/health");
  const hj = await h2.json();
  ok(h2.status === 200 && hj.db === "ok" && hj.mail === "configured" && Object.keys(hj).length === 3, "health endpoint: 200, coarse states only", JSON.stringify(hj));
  await sql.end();
}

// Server log must not contain any customer detail (needs SERVER_LOG = path of the server's captured output)
if (process.env.SERVER_LOG) {
  const logTxt = fs.readFileSync(process.env.SERVER_LOG, "utf8");
  const leaks = ["example.test", "+972 55-000-0000", "בדיקה", "QA automated", "news-qa", "Eve"].filter((x) => logTxt.includes(x));
  ok(!leaks.length, "server log contains no customer details", leaks.join(","));
  ok(/"event":"lead_/.test(logTxt), "server log has structured lead events");
}

// Method / headers
const g = await fetch(BASE + "/api/lead");
ok(g.status === 405, "GET /api/lead → 405", String(g.status));
const h = await fetch(BASE + "/");
for (const k of ["content-security-policy", "x-content-type-options", "referrer-policy", "permissions-policy", "x-frame-options"]) ok(!!h.headers.get(k), `header ${k}`);
ok(!h.headers.get("x-powered-by"), "no X-Powered-By");
console.log(`\n${pass} passed, ${failN} failed`);
if (failN) process.exitCode = 1;
