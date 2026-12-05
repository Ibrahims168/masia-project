-- Masia inquiry store (PostgreSQL 13+, e.g. Neon or Supabase). Run once as the database owner.
--
-- Why it exists: every website inquiry is saved here BEFORE the e-mail to Masia is attempted, so a mail outage never
-- loses a request. Failed e-mails are retried automatically (app/api/cron/leads + after each new inquiry).
-- Customer details are stored only as AES-256-GCM ciphertext (column `payload`, key LEAD_ENCRYPTION_KEY in Vercel);
-- this database never sees them in readable form.
--
-- Retention (enforced by the cron job, configurable with env vars):
--   * payload (the customer's details) is erased LEAD_PAYLOAD_DAYS (default 30) days after the e-mail was delivered:
--     Masia's inbox is the system of record, this table is only a delivery safety net;
--   * whole rows (reference, status, timestamps; no personal data once erased) are deleted after
--     LEAD_RETENTION_DAYS (default 365) days, including undelivered ones.
--
-- The application also creates the table itself if it is missing and it has the rights to (CREATE TABLE IF NOT EXISTS),
-- so with a single-owner connection string nothing needs to be run by hand. For least privilege, run this file and
-- give the website the masia_app connection string instead (see the ROLE section at the end).

CREATE TABLE IF NOT EXISTS inquiries (
  ref             text PRIMARY KEY CHECK (ref ~ '^MS-[0-9]{6}-[A-Z0-9]{4}$'),
  created_at      timestamptz NOT NULL DEFAULT now(),
  kind            text NOT NULL CHECK (kind IN ('trip', 'newsletter')),
  lang            text NOT NULL CHECK (lang IN ('he', 'ar', 'en')),
  rid             text UNIQUE,                    -- the browser's idempotency key (retries of one submission)
  dedupe_key      text UNIQUE,                    -- hash of the content + 15-minute window (double submits)
  payload         bytea,                          -- encrypted inquiry; NULL once erased by the retention job
  email_status    text NOT NULL DEFAULT 'sending' CHECK (email_status IN ('sending', 'sent', 'failed', 'gave_up')),
  email_attempts  integer NOT NULL DEFAULT 1,
  next_attempt_at timestamptz NOT NULL DEFAULT now() + interval '5 minutes', -- also a lease while 'sending'
  last_error      text,                           -- technical code only (e.g. smtp_451, ETIMEDOUT), never a message
  sent_at         timestamptz,
  confirm_status  text NOT NULL DEFAULT 'pending' CHECK (confirm_status IN ('pending', 'sent', 'skipped', 'failed')),
  erased_at       timestamptz
);
CREATE INDEX IF NOT EXISTS inquiries_due_idx ON inquiries (next_attempt_at) WHERE email_status IN ('sending', 'failed');
CREATE INDEX IF NOT EXISTS inquiries_created_idx ON inquiries (created_at);

-- ---- ROLE (recommended): a login that can only work with this one table --------------------------------------
-- Replace the password, run as the owner, then use this role's connection string as DATABASE_URL in Vercel.
--
-- CREATE ROLE masia_app LOGIN PASSWORD 'replace-with-a-long-random-password';
-- REVOKE ALL ON SCHEMA public FROM masia_app;
-- GRANT USAGE ON SCHEMA public TO masia_app;
-- GRANT SELECT, INSERT, UPDATE, DELETE ON inquiries TO masia_app;
-- (no CREATE, no access to any other table; the app's CREATE TABLE IF NOT EXISTS is then skipped harmlessly)
