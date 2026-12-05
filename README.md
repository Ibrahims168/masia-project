# Masia website (Next.js + Tailwind CSS)

Trilingual (Hebrew RTL, the default / Arabic RTL / English) travel-agency site. Next.js 15 (App Router), Tailwind CSS 3, TypeScript.

## Run locally
```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck  # TypeScript
npm run build && npm start
```
Don't run `npm run build` while `npm run dev` is running in the same folder: both write to `.next`.

## Deploy to Vercel
1. Push this folder to a GitHub repo.
2. On vercel.com choose **Add New → Project**, import the repo. Framework is detected as Next.js, no settings needed.
3. Click **Deploy**. Then add the Masia domain under **Settings → Domains** and point the DNS records Vercel shows you.

Preview deployments are automatically kept out of search engines (`robots.txt` disallows everything and an
`X-Robots-Tag: noindex` header is sent whenever `VERCEL_ENV` is not `production`).

## Forms and e-mail (required before going live)
Every form on the site posts to `app/api/lead/route.ts`, which e-mails Masia through the Hostinger mailbox and sends the
customer an automatic confirmation with an inquiry reference (MS-YYMMDD-XXXX). Set these in **Vercel → Settings →
Environment Variables** (Production and Preview), then redeploy. See `.env.example`.
- `SMTP_PASS` (required): password of info@masiaofficials.com. Without it every form shows an error.
- `LEAD_TO` (optional): where leads arrive; comma-separate to add a backup inbox.
- `SMTP_USER`, `SMTP_HOST`, `SMTP_PORT`, `LEAD_CONFIRMATION=off` (optional).

Protections built in: input cleaning (no e-mail header injection), HTML escaping in the e-mails, a hidden honeypot field
and a minimum fill time against bots, duplicate-submission protection (double clicks / retries get the same reference),
rate limits (5 requests per visitor per 10 minutes, 200 per hour overall), an Origin check, and an honest error (with a
"send on WhatsApp instead" button that carries the request) whenever the e-mail could not be sent.

### Inquiry store (database)
With `DATABASE_URL` + `LEAD_ENCRYPTION_KEY` set, every inquiry is saved **before** the e-mail is sent, so none is lost
when the mailbox is down:
- Each inquiry gets a unique reference (MS-YYMMDD-XXXX) and a row in the `inquiries` table (`db/schema.sql`; the app
  creates it on first use, or run the file yourself). Name, e-mail, phone and message are encrypted (AES-256-GCM) with
  `LEAD_ENCRYPTION_KEY`; the database only ever sees ciphertext.
- E-mail status is tracked (`sending → sent | failed → gave_up`). A failed e-mail is retried with backoff
  (2 min, 10 min, 30 min, 2 h, 6 h, 6 attempts) by `/api/cron/leads` and opportunistically after the next inquiry; rows
  are leased with `FOR UPDATE SKIP LOCKED`, so parallel workers never send the same inquiry twice.
- Duplicates (double clicks, retries, the same form re-sent within 15 minutes) return the original reference.
- Retention: details are erased `LEAD_PAYLOAD_DAYS` (30) days after delivery; the bare row (reference, dates, status)
  is deleted after `LEAD_RETENTION_DAYS` (365) days.
- There is no web page or API that lists or shows inquiries. To look at undelivered ones, run the local tool:
  `node --env-file=.env.local scripts/leads-admin.mjs stats | list | show <ref> | requeue <ref|all>`.
- Access control: create the least-privilege role at the bottom of `db/schema.sql` and use it in `DATABASE_URL`
  (owner/admin credentials stay with you, not in Vercel).

Without a database the site still works: the e-mail is sent directly and, if it fails, the visitor sees an error with a
"send on WhatsApp instead" button (nothing is written to the logs).

### Monitoring
- **Logs**: one JSON line per event (`lead_stored`, `lead_email_sent`, `lead_email_failed_queued`, `cron_leads`…), with
  references and technical codes only. Names, e-mails, phones, messages and IPs are never logged (`lib/server/log.ts`).
- **Alerts**: set `ALERT_WEBHOOK_URL` (Slack/Discord/Teams) to be told about failed e-mails, inquiries that gave up,
  inquiries undelivered for over an hour, database outages and unexpected server errors (`instrumentation.ts`).
  Each kind of alert is sent at most once per 10 minutes per server instance.
- **Uptime**: point an uptime monitor (e.g. Better Stack, UptimeRobot) at `/api/health`; it answers 200 when the site can
  take inquiries and 503 when e-mail is not configured or the database is unreachable. It reveals no data or versions.
- **Cron**: `vercel.json` runs `/api/cron/leads` daily (the Vercel Hobby limit). On Pro, change the schedule to
  `*/10 * * * *` for faster retries. Requires `CRON_SECRET`.

Test after deploying: submit the contact form with your own e-mail and check that both the lead (Masia) and the
confirmation (you) arrive. In Hostinger webmail, allowlist info@masiaofficials.com so lead e-mails never land in Junk.
To regenerate the logo embedded in the e-mails: `node scripts/email-logo.mjs`.

## Tests
- `npm run test:api`: regression tests for the lead API (validation, injection, bot traps, duplicates, rate limits,
  e-mail failure, security headers). It runs against a local production build connected to a fake mail server, so no
  real e-mail is sent; the steps are at the top of `tests/lead-api.test.mjs`. Never run it against the live site.
- `npm run lint`, `npm run typecheck`: ESLint (Next.js rules) and TypeScript.
- `npm run check:data`: checks the destination registry (duplicates, missing photos/flags, invalid time zones, broken
  links between destinations, visa, Jewish-travel and contact-form lists).

## Security headers
Set in `next.config.mjs` for every page: Content-Security-Policy (own scripts/styles/images only; the one embedded
third party is the OpenStreetMap iframe), HSTS (production), X-Content-Type-Options, X-Frame-Options, Referrer-Policy,
Permissions-Policy and Cross-Origin-Opener-Policy. If you add an external script, embed or analytics tool, add its
domain to the CSP there or the browser will block it.

## Where things are
- `lib/i18n.ts`: site texts in Hebrew, Arabic and English.
- `lib/destinations/`: the destination registry (one file per country). Every section (carousel and guides, visa check,
  Jewish travel, search, trip finder, contact form, `/destinations/<key>` SEO pages, sitemap) reads from it.
- `lib/legal.ts` + `lib/config.ts` → `BUSINESS`: privacy policy, terms and accessibility statement.
- `components/Top.tsx`: header, hero and the search card; `components/Sections.tsx`: services, FAQ, contact, footer.
- `public/img/`: photos (served as AVIF/WebP through next/image). After replacing a photo, run `node scripts/image-meta.mjs`.
- `tailwind.config.ts`: the Masia navy/gold palette.

## Before going live (`lib/config.ts`)
- `BUSINESS`: legal name, registration number, address, privacy/accessibility e-mail and accessibility coordinator.
  Until filled in, the privacy, terms and accessibility pages show "[להשלמה]" placeholders.
- `WHATSAPP` / `PHONE` / `EMAIL` / `WHATSAPP_GROUP` / `SOCIAL`: check every number and link.
- `PARTNERS` / `SHOW_PARTNERS`: the "airline partners" strip shows airline logos; keep only airlines you really work
  with (and may show), or set `SHOW_PARTNERS = false`.
- See `docs/LAUNCH-CHECKLIST.md` for the full list of business details, services and checks needed before launch.
