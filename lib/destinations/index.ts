import { t, p, type Pair, type Lang } from "@/lib/i18n";
import { jw } from "@/lib/jewish";
import { PLACES as JW_PLACES_BASE } from "@/lib/jewish-places";
import { LEGACY_DESTINATIONS } from "./legacy";
import { COUNTRIES } from "./countries";
import { SCHENGEN_IL } from "./countries/schengen";
import type { Destination, JewishCity, JewishPlace, Region, VisaEntry } from "./types";

export type * from "./types";
export { COUNTRIES };

// ---- Single source of truth for destinations -------------------------------------------------
// Every section reads its lists from here, so a country added in lib/destinations/countries shows up
// everywhere: carousel + guide, visa check, Jewish travel, search boxes, trip finder, contact form, SEO pages.

export const REGIONS: { k: Region; l: Pair }[] = [
  { k: "europe", l: t.regions.europe },
  { k: "asia", l: t.regions.asia },
  { k: "caucasus", l: p("Caucasus & Central Asia", "القوقاز وآسيا الوسطى", "הקווקז ומרכז אסיה") },
  { k: "north-america", l: p("North America", "أمريكا الشمالية", "צפון אמריקה") },
  { k: "africa", l: p("Africa", "أفريقيا", "אפריקה") },
];
export const regionLabel = (r: Region) => REGIONS.find((x) => x.k === r)!.l;

export const DESTINATIONS: Destination[] = [...LEGACY_DESTINATIONS, ...COUNTRIES.flatMap((c) => [c.dest, ...(c.extra ?? [])])];
export const destByKey = (k: string) => DESTINATIONS.find((d) => d.k === k);

/** Country names by ISO code (for the original destinations, the country is in d.c or d.n). */
export const COUNTRY_NAMES: Record<string, Pair> = {
  th: p("Thailand", "تايلاند", "תאילנד"), jp: p("Japan", "اليابان", "יפן"), vn: p("Vietnam", "فيتنام", "וייטנאם"), mv: p("Maldives", "المالديف", "האיים המלדיביים"),
  fr: p("France", "فرنسا", "צרפת"), it: p("Italy", "إيطاليا", "איטליה"), cz: p("Czechia", "التشيك", "צ׳כיה"), nl: p("Netherlands", "هولندا", "הולנד"),
  ch: p("Switzerland", "سويسرا", "שווייץ"), gr: p("Greece", "اليونان", "יוון"), cy: p("Cyprus", "قبرص", "קפריסין"), hu: p("Hungary", "المجر", "הונגריה"),
  ...Object.fromEntries(COUNTRIES.map((c) => [c.iso, c.name])),
};
export const countryOf = (d: Destination) => COUNTRY_NAMES[d.country] ?? d.c;

export const ZONES: Record<string, string> = Object.fromEntries(DESTINATIONS.map((d) => [d.k, d.zone]));
export const DEST_FLAGS: Record<string, string[]> = Object.fromEntries(DESTINATIONS.map((d) => [d.k, d.flags]));

// ---- Visa check -------------------------------------------------------------------------------
const LEGACY_ASIA = new Set(["thailand", "japan", "china", "singapore", "maldives", "indonesia", "vietnam", "srilanka", "uae"]);
const VISA_PATCH: Record<string, Partial<VisaEntry>> = {
  schengen: { il: SCHENGEN_IL },
  ...Object.fromEntries(COUNTRIES.filter((c) => c.visaPatch && c.dest.visa).map((c) => [c.dest.visa!, { ...c.visaPatch!, advisory: c.dest.advisory }])),
};
// A country's visa entry replaces an existing entry with the same key (e.g. Romania was already listed), keeping
// the existing rules for other passports; otherwise it is added at the end.
const NEW_VISA: VisaEntry[] = COUNTRIES.flatMap((c) => (c.visa ? [{ ...c.visa, advisory: c.visa.advisory ?? c.dest.advisory }] : []));
const LEGACY_VISA = t.visaDest as unknown as VisaEntry[];
export const VISA_DESTS: VisaEntry[] = [
  ...LEGACY_VISA.map((v) => {
    const patch = { ...VISA_PATCH[v.k], ...NEW_VISA.find((x) => x.k === v.k) };
    const r: Region = LEGACY_ASIA.has(v.k) ? "asia" : "europe";
    return { ...v, r, ...patch, rules: { ...v.rules, ...(patch.rules ?? {}) } } as VisaEntry;
  }),
  ...NEW_VISA.filter((x) => !LEGACY_VISA.some((v) => v.k === x.k)),
];
export const visaFor = (d: Destination) => (d.visa ? VISA_DESTS.find((v) => v.k === d.visa) : undefined);

// ---- Jewish travel ----------------------------------------------------------------------------
const LEGACY_JW_COUNTRY: Record<string, string> = {
  prague: "cz", budapest: "hu", rome: "it", venice: "it", amsterdam: "nl", paris: "fr", krakow: "pl", vienna: "at", berlin: "de",
  london: "gb", athens: "gr", thessaloniki: "gr", rhodes: "gr", cyprus: "cy", vietnam: "vn", thailand: "th", japan: "jp", singapore: "sg",
};
export const JEWISH_CITIES: JewishCity[] = [
  ...(jw.cities as unknown as JewishCity[]).map((c) => ({ ...c, country: LEGACY_JW_COUNTRY[c.k] })),
  ...COUNTRIES.flatMap((c) => c.jewish?.cities ?? []),
];
export const JEWISH_PLACES: Record<string, JewishPlace> = {
  ...(JW_PLACES_BASE as unknown as Record<string, JewishPlace>),
  ...Object.assign({}, ...COUNTRIES.map((c) => c.jewish?.places ?? {})),
};
/** Destination keys that have Jewish-heritage content (for the "Jewish heritage" filter). */
export const hasJewish = (d: Destination) => !!d.jewish?.some((k) => JEWISH_CITIES.some((c) => c.k === k));
/** The destination card a Jewish-travel city belongs to (for "open the destination guide"). */
export const destForJewishCity = (k: string) => DESTINATIONS.find((d) => d.jewish?.includes(k));

// ---- Contact form / lead e-mail destination options -------------------------------------------
const OTHER = t.destOpts.slice(-2); // "Other destination", "More than one" stay last
const NEW_OPTS: Pair[] = COUNTRIES.flatMap(({ dest, extra = [], name }) => [dest, ...extra].map((dest) => {
  const [city] = dest.form.split(", ");
  const first = dest.cities?.[0];
  if (!first || city === dest.form) return { ...name, en: dest.form };
  return { en: dest.form, ar: `${first.ar}، ${name.ar}`, he: `${first.he}, ${name.he}` };
}));
const BASE_OPTS = t.destOpts.slice(0, -2);
export const DEST_OPTS: Pair[] = [...BASE_OPTS, ...NEW_OPTS.filter((o) => !BASE_OPTS.some((b) => b.en === o.en)), ...OTHER];

// ---- Search ----------------------------------------------------------------------------------
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[׳'`"״]/g, "").trim();
const words = (x?: Pair) => (x ? [x.en, x.ar, x.he] : []);

/** Destinations matching a country, city or airport typed in any language. Best matches first. */
export function searchDestinations(q: string, list: Destination[] = DESTINATIONS) {
  const n = norm(q);
  if (!n) return list;
  const scored = list.map((d) => {
    const names = [...words(d.n), ...words(countryOf(d))].map(norm);
    const cities = [...words(d.c), ...(d.cities ?? []).flatMap(words), ...(d.airports ?? []).map((a) => a.code), d.airport].map(norm);
    let s = 0;
    if (names.some((x) => x.startsWith(n))) s = 3;
    else if (names.some((x) => x.includes(n))) s = 2;
    else if (cities.some((x) => x.includes(n))) s = 1;
    return { d, s };
  });
  return scored.filter((x) => x.s).sort((a, b) => b.s - a.s).map((x) => x.d);
}

/** The city a search matched, to show "Matches: Lviv" on the card. */
export function matchedCity(d: Destination, q: string, lang: Lang) {
  const n = norm(q);
  if (!n || [...words(d.n), ...words(countryOf(d))].some((x) => norm(x).includes(n))) return null;
  return d.cities?.find((c) => words(c).some((x) => norm(x).includes(n)))?.[lang] ?? null;
}

export const STATS = { destinations: DESTINATIONS.length, countries: new Set(DESTINATIONS.map((d) => d.country)).size };
