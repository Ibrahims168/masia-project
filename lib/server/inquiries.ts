// Durable inquiry store (PostgreSQL). Server code only. Schema, access control and retention: db/schema.sql.
//
// Life of an inquiry:
//   create()  → row saved (payload encrypted) with email_status 'sending' and a 5-minute lease, BEFORE any e-mail
//   markSent() / markFailed()  → after the e-mail attempt; failures get a retry time with back-off
//   claimDue() → retry worker (cron + after each new inquiry) takes rows whose retry time or lease has passed
//   housekeeping() → erases payloads / deletes rows past retention
// Nothing here is reachable from the browser: there is no read API, only the authenticated cron route.
import postgres from "postgres";
import { encryptionKey, open, seal } from "@/lib/server/crypto";
import type { Lead } from "@/lib/lead-email";

const URL = process.env.DATABASE_URL || process.env.POSTGRES_URL || "";
const PAYLOAD_DAYS = Number(process.env.LEAD_PAYLOAD_DAYS || 30);
const RETENTION_DAYS = Number(process.env.LEAD_RETENTION_DAYS || 365);
/** Back-off between e-mail attempts (minutes), indexed by attempts made. After the last one: 'gave_up' + alert. */
const BACKOFF_MIN = [0, 2, 10, 30, 120, 360];
export const MAX_ATTEMPTS = BACKOFF_MIN.length;

export type StoreState = "off" | "misconfigured" | "on";
/** "off": no DATABASE_URL. "misconfigured": a database but no valid LEAD_ENCRYPTION_KEY (nothing is stored then). */
export function storeState(): StoreState {
  if (!URL) return "off";
  return encryptionKey() ? "on" : "misconfigured";
}

let sql: postgres.Sql | null = null;
function db() {
  if (!sql) {
    const local = /@(localhost|127\.0\.0\.1|\[::1\])[:/]/.test(URL);
    sql = postgres(URL, {
      max: Number(process.env.DATABASE_POOL_MAX || 3), // serverless: few connections per instance
      idle_timeout: 20,
      connect_timeout: 8,
      prepare: false, // works through transaction poolers (Neon / Supabase pooled URLs)
      ssl: local || /sslmode=disable/.test(URL) ? false : "require",
      onnotice: () => {},
    });
  }
  return sql;
}

let schemaReady: Promise<void> | null = null;
function ensureSchema() {
  return (schemaReady ??= (async () => {
    const s = db();
    try {
      await s`CREATE TABLE IF NOT EXISTS inquiries (
        ref text PRIMARY KEY CHECK (ref ~ '^MS-[0-9]{6}-[A-Z0-9]{4}$'),
        created_at timestamptz NOT NULL DEFAULT now(),
        kind text NOT NULL CHECK (kind IN ('trip', 'newsletter')),
        lang text NOT NULL CHECK (lang IN ('he', 'ar', 'en')),
        rid text UNIQUE, dedupe_key text UNIQUE, payload bytea,
        email_status text NOT NULL DEFAULT 'sending' CHECK (email_status IN ('sending', 'sent', 'failed', 'gave_up')),
        email_attempts integer NOT NULL DEFAULT 1,
        next_attempt_at timestamptz NOT NULL DEFAULT now() + interval '5 minutes',
        last_error text, sent_at timestamptz,
        confirm_status text NOT NULL DEFAULT 'pending' CHECK (confirm_status IN ('pending', 'sent', 'skipped', 'failed')),
        erased_at timestamptz)`;
      await s`CREATE INDEX IF NOT EXISTS inquiries_due_idx ON inquiries (next_attempt_at) WHERE email_status IN ('sending', 'failed')`;
      await s`CREATE INDEX IF NOT EXISTS inquiries_created_idx ON inquiries (created_at)`;
    } catch (err) {
      // a least-privilege role may not CREATE; fine as long as the table exists
      if ((err as { code?: string }).code !== "42501") { schemaReady = null; throw err; }
    }
  })());
}

export type Created = { status: "created"; ref: string } | { status: "duplicate"; ref: string; emailStatus: string };

/** Saves the inquiry (encrypted). If the same submission was already saved, returns that one instead. */
export async function create(lead: Lead & { ref: string }, keys: { rid?: string; dedupeKey: string }): Promise<Created> {
  const key = encryptionKey();
  if (!key) throw Object.assign(new Error("no encryption key"), { code: "NO_KEY" });
  await ensureSchema();
  const s = db();
  const payload = seal(lead, lead.ref, key);
  const rows = await s`INSERT INTO inquiries (ref, kind, lang, rid, dedupe_key, payload)
    VALUES (${lead.ref}, ${lead.kind}, ${lead.lang || "he"}, ${keys.rid || null}, ${keys.dedupeKey}, ${payload})
    ON CONFLICT DO NOTHING RETURNING ref`;
  if (rows.length) return { status: "created", ref: lead.ref };
  const prev = await s`SELECT ref, email_status FROM inquiries
    WHERE (${keys.rid || null}::text IS NOT NULL AND rid = ${keys.rid || null}) OR dedupe_key = ${keys.dedupeKey} LIMIT 1`;
  if (prev.length) return { status: "duplicate", ref: prev[0].ref, emailStatus: prev[0].email_status };
  // a reference collision (1 in ~900,000 per day): the caller retries with a new reference
  throw Object.assign(new Error("ref collision"), { code: "REF_COLLISION" });
}

export async function markSent(ref: string) {
  await db()`UPDATE inquiries SET email_status = 'sent', sent_at = now(), last_error = NULL WHERE ref = ${ref}`;
}

/** Records a failed attempt. Returns true when this was the last attempt (now 'gave_up'). */
export async function markFailed(ref: string, attempts: number, code: string) {
  const last = attempts >= MAX_ATTEMPTS;
  const wait = BACKOFF_MIN[Math.min(attempts, BACKOFF_MIN.length - 1)];
  await db()`UPDATE inquiries SET email_status = ${last ? "gave_up" : "failed"}, last_error = ${code.slice(0, 40)},
    next_attempt_at = now() + make_interval(mins => ${wait}) WHERE ref = ${ref}`;
  return last;
}

export async function markConfirm(ref: string, status: "sent" | "skipped" | "failed") {
  await db()`UPDATE inquiries SET confirm_status = ${status} WHERE ref = ${ref}`;
}

export type Due = { ref: string; attempts: number; confirmStatus: string; lead: Lead & { ref: string } };

/**
 * Takes up to `limit` inquiries whose e-mail is due for a retry (failed and past its back-off, or stuck in 'sending'
 * past its lease, e.g. a crashed instance). Each is leased for 5 minutes, so parallel workers never take the same one.
 */
export async function claimDue(limit: number): Promise<Due[]> {
  const key = encryptionKey();
  if (!key) return [];
  await ensureSchema();
  const rows = await db()`UPDATE inquiries SET email_status = 'sending', email_attempts = email_attempts + 1,
      next_attempt_at = now() + interval '5 minutes'
    WHERE ref IN (SELECT ref FROM inquiries WHERE email_status IN ('sending', 'failed') AND next_attempt_at <= now()
      AND payload IS NOT NULL ORDER BY next_attempt_at LIMIT ${limit} FOR UPDATE SKIP LOCKED)
    RETURNING ref, payload, email_attempts, confirm_status`;
  const out: Due[] = [];
  for (const r of rows) {
    try {
      const lead = open<Lead & { ref: string; at?: string | Date }>(r.payload as Buffer, r.ref, key);
      if (lead.at) lead.at = new Date(lead.at);
      out.push({ ref: r.ref, attempts: r.email_attempts, confirmStatus: r.confirm_status, lead: lead as Lead & { ref: string } });
    } catch {
      // unreadable (key changed): stop retrying it; the row expires with the retention policy
      await db()`UPDATE inquiries SET email_status = 'gave_up', last_error = 'DECRYPT_FAILED' WHERE ref = ${r.ref}`;
    }
  }
  return out;
}

/** Retention: erase delivered payloads after PAYLOAD_DAYS, delete rows after RETENTION_DAYS. */
export async function housekeeping() {
  await ensureSchema();
  const s = db();
  const erased = await s`UPDATE inquiries SET payload = NULL, erased_at = now()
    WHERE payload IS NOT NULL AND email_status = 'sent' AND sent_at < now() - make_interval(days => ${PAYLOAD_DAYS})`;
  const deleted = await s`DELETE FROM inquiries WHERE created_at < now() - make_interval(days => ${RETENTION_DAYS})`;
  return { erased: erased.count, deleted: deleted.count };
}

/** Counts for monitoring (no personal data). */
export async function stats() {
  await ensureSchema();
  const [r] = await db()`SELECT
      count(*) FILTER (WHERE email_status = 'failed')::int AS failed,
      count(*) FILTER (WHERE email_status = 'gave_up' AND payload IS NOT NULL)::int AS gave_up,
      count(*) FILTER (WHERE email_status = 'sending' AND next_attempt_at < now())::int AS stuck,
      count(*) FILTER (WHERE created_at > now() - interval '24 hours')::int AS last_24h,
      coalesce(extract(epoch FROM now() - min(created_at) FILTER (WHERE email_status IN ('failed', 'sending', 'gave_up') AND payload IS NOT NULL)) / 60, 0)::int AS oldest_undelivered_min
    FROM inquiries`;
  return r as { failed: number; gave_up: number; stuck: number; last_24h: number; oldest_undelivered_min: number };
}

export async function ping() {
  await db()`SELECT 1`;
}
