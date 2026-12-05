# Masia: launch checklist

What still has to come from the business owner, an external service or a professional before the site goes live.
The code does not invent any of it: until a value is filled in, the site shows a visible placeholder or hides the feature.

Status as of 2026-12-05.

---

## 1. Business information (fill in `lib/config.ts`)

| Field | Where it shows | Current value | Needed |
|---|---|---|---|
| `BUSINESS.legalName` | Privacy, terms, accessibility pages | empty → "[להשלמה]" | Registered name exactly as in the registry (e.g. "… בע״מ") |
| `BUSINESS.regNumber` | Privacy, terms | empty → "[להשלמה]" | ח.פ. (company no.) or ע.מ. (licensed dealer no.) |
| `BUSINESS.address` | Privacy, accessibility, contact sections of the legal pages | empty → "[להשלמה]" | Office / service address |
| `BUSINESS.email` | Privacy & accessibility requests | empty → "[להשלמה]" | Mailbox that answers privacy and accessibility requests (may be info@masiaofficials.com) |
| `BUSINESS.a11yContact` | Accessibility statement | empty → "[להשלמה]" | Name (and contact) of the accessibility coordinator (רכז/ת נגישות) |
| `BUSINESS.phone` | Legal pages | 055-299-1289 | Confirm |
| `BUSINESS.updated` | "Updated" date on legal pages | נובמבר 2026 / November 2026 | Set to the date the final texts are approved |
| `WHATSAPP`, `PHONE`, `EMAIL` | Whole site, e-mails, structured data | 972552991289, 055-299-1289, info@masiaofficials.com | Confirm each |
| `WHATSAPP_GROUP` | "Join the deals group" | a chat.whatsapp.com invite link | Confirm it is the right group and the link is still valid |
| `SOCIAL.instagram`, `SOCIAL.facebook` | Header, footer, Instagram section | masia_officials, a facebook.com/share link | Confirm; prefer the page's permanent URL over a share link |
| `TRAVELOR_URL` | "Book it yourself" section | travelor.com affiliate link (fid=86848) | Confirm the affiliate ID is yours |
| `SITE_URL` / `NEXT_PUBLIC_SITE_URL` | Canonical URLs, sitemap, link previews | https://masiaofficials.com | Confirm the final domain |
| `DEPARTURES` | Search card | Amman, Tel Aviv, Istanbul, Dubai, Cairo | Confirm these are departure points you sell |

## 2. Claims the owner must confirm (or remove)

The site states these as facts. Keep only what is true and provable; edit the text in `lib/i18n.ts` otherwise.

- **"Certified travel agency" / "סוכנות נסיעות מוסמכת" / "Officially certified"**: header badge, trust section, footer,
  about text and the structured data in `app/page.tsx`. Confirm which certification or licence this refers to; if
  there is none, change the wording.
- **"24/7 WhatsApp support"**: listed in package inclusions. Confirm you can actually answer around the clock.
- **Reviews** (`lib/reviews.ts`, `REVIEWS_ARE_SAMPLES = false`): the file states they are real reviews published with
  the travellers' permission. Confirm you have each reviewer's permission and can show the original (message,
  Google review…). If any are samples, set `REVIEWS_ARE_SAMPLES = true` or remove them. Publishing invented reviews
  as real ones is misleading advertising.
- **Airline logos** (`PARTNERS`, `SHOW_PARTNERS = true`): 12 airline logos shown under "trusted partners". Logos are
  trademarks: keep only airlines you have a commercial relationship with and permission to show, or set
  `SHOW_PARTNERS = false`.
- **Instagram section** (`components/InstaFeed.tsx`): the story highlights are marked in the code as PLACEHOLDERS
  (stock-style photos with "our customers'" captions). Replace with real customer photos (with permission) or
  change the captions so they don't claim to be customers.
- **Packages and deals** (`SHOW_DEALS = true`): 7 deals with nights and inclusions. Confirm each is a real, bookable
  offer.

## 3. Image licences

- 187 photos have a source, author and licence recorded (`lib/photo-credits.json`, `lib/dest-credits.json`,
  `lib/sight-credits.json`). Most are CC BY / CC BY-SA, which **require attribution**: the new `/credits` page (linked
  in the footer) now provides it, generated from those files.
- **About 41 photos have no recorded source.** Confirm you own or have a licence for each, or replace them:
  - `public/img/`: bali, bangkok, hero-beach, hero-phiphi-poster, krabi, thailand
  - `public/img/hero-m/` (mobile hero crops): bali, bangkok, halong, krabi, phiphi, thailand
  - `public/img/insta/`: all 18 (fl-*, ht-*, tr-*, halong, phiphi-boats, phiphi-view, phuket-street, songthaew)
  - `public/img/jw/`: berlin, krakow, london, singapore, thailand, vienna
  - `public/img/sections/why.jpg`, `public/img/travel/` friends, groups, honeymoon, solo

  When a photo is from a free-licence source, add its record to the matching credits file and it appears on `/credits`.

## 4. External services (need your accounts, credentials or approval)

Nothing below was set up, deployed or changed. Set the variables in **Vercel → Settings → Environment Variables**
(Production, and Preview if you test there), then redeploy. See `.env.example`.

| Service | What to do | Variables |
|---|---|---|
| **Mailbox (Hostinger)** | Already used. Allowlist info@masiaofficials.com in webmail so leads never land in Junk. Check SPF, DKIM and DMARC records for the domain in Hostinger's e-mail settings (deliverability of the customer confirmations). | `SMTP_PASS` (required), optional `LEAD_TO`, `SMTP_USER/HOST/PORT`, `LEAD_CONFIRMATION` |
| **Postgres database** (Neon, Supabase or Vercel Postgres; free tiers are enough) | Create a database in an EU region if possible. Run `db/schema.sql` as the owner, create the `masia_app` role at the bottom of that file with its own password, and put a **pooled** connection string for `masia_app` in Vercel. Keep the owner credentials out of Vercel. | `DATABASE_URL`, `LEAD_ENCRYPTION_KEY` (generate, store a copy in your password manager), optional `LEAD_PAYLOAD_DAYS`, `LEAD_RETENTION_DAYS`, `DATABASE_POOL_MAX` |
| **Vercel Cron** | Already declared in `vercel.json` (daily, the Hobby limit). On Pro, change to `*/10 * * * *` for faster retries. | `CRON_SECRET` |
| **Alerts** | Create an incoming webhook in Slack, Discord or Teams. | `ALERT_WEBHOOK_URL` |
| **Uptime monitor** (Better Stack, UptimeRobot…) | Monitor `https://<domain>/api/health` every 1–5 minutes; alert on non-200. Optionally also monitor `/`. | none |
| **Domain / DNS** | Add the domain in Vercel and create the DNS records it shows. Not done: needs your approval. | none |

After deploying: send **one** inquiry from the live site with your own address and check that the lead, the
confirmation and the reference (MS-…) arrive. Then run `node --env-file=.env.local scripts/leads-admin.mjs stats`
locally (with the production `DATABASE_URL` and key) to see it recorded as `sent`.

## 5. Content to verify manually

Verified against official or primary reporting on 2026-12-05 (no change needed): Thailand visa-free stay is 30 days
(cut from 60 on 15 Sep 2026); the Maldives bans Israeli passports (law ratified April 2025); China requires a visa
for Israelis; Turkey is visa-free up to 90 days in 180; Vietnam requires an e-visa (up to 90 days); ETIAS is not yet
operating and has no start date; Israel's NSC warning levels shown (Egypt 4, Georgia 3, Azerbaijan 3) match the latest
reporting.

Still to check by hand (the site now labels these "not yet verified, confirm on the official site"):
- **Visa entries without a checked Israeli-passport detail** (23): Greece, Italy, France, Czechia, Netherlands,
  Switzerland, Hungary, Germany, Austria, Poland, Cyprus (Schengen rule is checked once, under "Schengen"), Thailand,
  Japan, China, Singapore, Maldives, Indonesia, Vietnam, Sri Lanka, UAE, Turkey. Each links to its official portal.
  - **Sri Lanka**: a free 30-day ETA scheme for 40 countries started 25 May 2026; whether Israel is included could not
    be confirmed from an official list. The site says "e-visa / ETA required", which is true either way.
  - **UAE**: sources disagree (visa-free on arrival vs. advance e-visa). The site shows "check", which is the honest
    status until confirmed with the UAE ICP or the airline.
- **Advisories**: re-check the Israeli NSC travel-warnings page before launch and monthly
  (Egypt, Georgia, Azerbaijan, Ukraine, Russia carry an advisory on the site).
- **Jewish-travel cities without a source or check date** (18): Prague, Budapest, Rome, Venice, Amsterdam, Paris,
  Kraków, Vienna, Berlin, London, Athens, Thessaloniki, Rhodes, Cyprus, Vietnam, Thailand, Japan, Singapore. The site
  now marks them "general information, not yet checked; we confirm for your dates". To mark one as checked, add
  `links` (official community / Chabad / kashrut sites) and `checked: "YYYY-MM-DD"` in `lib/jewish.ts`.
- Flight times, prices and costs are labelled as estimates on the site; spot-check the popular destinations.
- Re-run `npm run check:data`: it reports any visa detail older than 4 months.

## 6. Professional legal review (Israeli lawyer)

The texts in `lib/legal.ts` were written to describe what the site actually does, but they are **not legal advice**:
- **Privacy policy**: now states that inquiries are stored encrypted in a database, the processors used (website
  host, e-mail provider, database provider) and the retention periods (details ~30 days after delivery, technical
  record 12 months). Confirm compliance with the Protection of Privacy Law and its 2025 Amendment 13, whether a
  database registration or a privacy officer is required, and the cross-border transfer wording (Vercel, the database
  and Hostinger may store data outside Israel).
- **Terms of use**: liability for visa and entry information, booking and cancellation terms, Consumer Protection Law
  (distance sales / cancellation).
- **Accessibility statement**: Equal Rights for Persons with Disabilities (Service Accessibility) Regulations,
  regulation 35: the coordinator's details, the date of the last accessibility check, and known limitations.
- **Marketing consent**: the newsletter / WhatsApp group sign-up and the Communications Law ("spam law", section 30A).
- **Reviews and airline logos**: see section 2.
- **Travel-agency licensing**: whether the "certified agency" wording requires a specific licence or registration.
