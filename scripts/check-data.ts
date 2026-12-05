// Data integrity check over the destination registry: duplicates, missing photos/flags, invalid time zones,
// broken links between destinations, visa entries, Jewish cities and the contact-form list.
// Run: npm run check:data   (informational lines are marked "(info)")
import fs from "node:fs";
import { DESTINATIONS, VISA_DESTS, JEWISH_CITIES, JEWISH_PLACES, DEST_OPTS, visaFor, destForJewishCity, COUNTRY_NAMES } from "@/lib/destinations";
const issues: string[] = [];
const img = (k: string) => fs.existsSync(`public/img/${k}.jpg`);
const flag = (k: string) => fs.existsSync(`public/flags/${k}.svg`);
const zoneOk = (z: string) => { try { new Intl.DateTimeFormat("en", { timeZone: z }); return true; } catch { return false; } };
const dup = (arr: string[], what: string) => { const s = new Set<string>(); for (const x of arr) { if (s.has(x)) issues.push(`duplicate ${what}: ${x}`); s.add(x); } };
dup(DESTINATIONS.map((d) => d.k), "destination key");
dup(DESTINATIONS.map((d) => d.n.en), "destination English name");
dup(VISA_DESTS.map((v) => v.k), "visa key");
dup(JEWISH_CITIES.map((c) => c.k), "Jewish city key");
dup(DEST_OPTS.map((o) => o.en), "form destination option");
for (const d of DESTINATIONS) {
  const tag = `[${d.k}]`;
  if (!img(d.img)) issues.push(`${tag} missing image public/img/${d.img}.jpg`);
  if (!/^[a-z]{2}$/.test(d.country)) issues.push(`${tag} bad country code ${d.country}`);
  if (!COUNTRY_NAMES[d.country] && !d.c) issues.push(`${tag} no country name for ${d.country}`);
  for (const f of d.flags) if (!flag(f)) issues.push(`${tag} missing flag ${f}.svg`);
  if (!d.flags.includes(d.country) && !(d.country === "gb" && d.flags.includes("gb"))) issues.push(`${tag} flags ${d.flags.join(",")} do not include its country ${d.country}`);
  if (!zoneOk(d.zone)) issues.push(`${tag} invalid IANA zone ${d.zone}`);
  for (const L of ["he", "en", "ar"] as const) for (const [f, v] of Object.entries({ n: d.n, d: d.d, b: d.b, cur: d.cur, around: d.around, tip: d.tip })) if (!v?.[L]?.trim()) issues.push(`${tag} empty ${f}.${L}`);
  if (!d.sights.length) issues.push(`${tag} no sights`);
  if (d.visa && !visaFor(d)) issues.push(`${tag} visa key ${d.visa} not in visa list`);
  if (!d.visa) issues.push(`${tag} (info) not linked to a visa entry`);
  for (const j of d.jewish ?? []) if (!JEWISH_CITIES.some((c) => c.k === j)) issues.push(`${tag} Jewish city ${j} missing`);
  if (!DEST_OPTS.some((o) => o.en === d.form)) issues.push(`${tag} form label "${d.form}" not in contact-form destination list`);
  // tz label vs real offset (January and July)
  const off = (m: number) => { const p = new Intl.DateTimeFormat("en", { timeZone: d.zone, timeZoneName: "shortOffset" }).formatToParts(new Date(Date.UTC(2026, m, 15))).find((x) => x.type === "timeZoneName")!.value; return p.replace("GMT", "UTC") || "UTC"; };
  const offs = [off(0), off(6)].map((s) => (s === "UTC" ? "UTC+0" : s));
  if (!offs.some((o) => d.tz.replace(/\s/g, "").replace(/−/g, "-").startsWith(o))) issues.push(`${tag} tz label "${d.tz}" vs actual ${offs.join("/")} (${d.zone})`);
  for (const a of d.airports ?? []) if (!/^[A-Z]{3}$/.test(a.code)) issues.push(`${tag} bad IATA ${a.code}`);
}
for (const v of VISA_DESTS) {
  if (!img(v.img.replace(/^\/img\//, "").replace(/\.jpg$/, ""))) issues.push(`[visa ${v.k}] missing image ${v.img}`);
  if (v.flag && !flag(v.flag)) issues.push(`[visa ${v.k}] missing flag ${v.flag}`);
  if (v.il && !v.il.sources?.length) issues.push(`[visa ${v.k}] Israeli-passport rule has no official source`);
  if (v.il?.checked && Date.now() - Date.parse(v.il.checked) > 1000 * 3600 * 24 * 120) issues.push(`[visa ${v.k}] (info) checked ${v.il.checked} — older than 4 months`);
}
for (const c of JEWISH_CITIES) {
  if (!destForJewishCity(c.k)) issues.push(`[jewish ${c.k}] (info) no destination guide links to this city`);
  if (!JEWISH_PLACES[c.k]) issues.push(`[jewish ${c.k}] (info) no map/places entry`);
  if (!c.links?.length) issues.push(`[jewish ${c.k}] (info) no external source links`);
}
console.log(`${DESTINATIONS.length} destinations, ${VISA_DESTS.length} visa entries, ${JEWISH_CITIES.length} Jewish cities, ${DEST_OPTS.length} form options`);
console.log(issues.length ? issues.join("\n") : "NO ISSUES");
