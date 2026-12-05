import type { Pair } from "@/lib/i18n";

// ---- One shape for every destination on the site ---------------------------------------------
// The registry (lib/destinations/index.ts) turns these into the lists each section reads:
// carousel cards + guides, visa check, Jewish travel, search, trip finder, contact-form options, SEO pages.

export type Region = "europe" | "asia" | "caucasus" | "north-america" | "africa";
export type Link = { l: string; href: string };

/** How much a fact can be trusted: read on an official site, reported by other sources, or our own estimate. */
export type Level = "official" | "secondary" | "estimate";

/** A travel advisory shown prominently (Ukraine, Russia…). level "high" = governments advise against travel. */
export type Advisory = { level: "high" | "caution"; t: Pair; d: Pair; sources: Link[]; checked: string };

export type Direct = "yes" | "seasonal" | "no" | "none";
export type Travel = {
  direct: Direct; hours: string; airlines: string[]; via?: string;
  /** rough ₪ ranges: mid-range meal per person, short taxi ride, public-transport ticket, 4★ hotel night */
  meal: string; taxi: string; transit?: string; hotel: string;
  note?: Pair;
};
export type Good = { plug: string; adapter: boolean; lang: Pair; tip: Pair };
export type Fit = { who: number[]; vibe: number[]; len: number[]; stay: number[]; minBudget: number };
/** 12 letters, Jan → Dec: b = best, g = good, l = low season */
export type Seasons = string;

export type Destination = {
  k: string;            // unique key, also the URL slug (/destinations/<k>)
  country: string;      // ISO 3166-1 alpha-2, lower case
  r: Region;
  img: string;          // public/img/<img>.jpg
  form: string;         // English label sent with the contact form
  tz: string;           // "UTC+2" style label
  zone: string;         // IANA time zone for the live clock
  n: Pair; c: Pair; b: Pair; d: Pair; cur: Pair;
  sights: Pair[]; airport: string; around: Pair; tip: Pair;
  hotels: string[];
  flags: string[];
  popular?: boolean;
  /** keys of Jewish-travel cities for this destination (lib/jewish.ts + new countries) */
  jewish?: string[];
  /** key of the visa-check entry */
  visa?: string;
  travel?: Travel;
  good?: Good;
  // Richer guide fields (new countries; optional for the original destinations)
  intro?: Pair;
  cities?: Pair[];
  airports?: { code: string; city: Pair }[];
  tips?: Pair[];
  advisory?: Advisory;
  /** date (YYYY-MM-DD) the guide facts were last reviewed */
  checked?: string;
  fit?: Fit;
  seasons?: Seasons;
  /** false = never suggested by the trip finder (e.g. active war zones) */
  recommend?: boolean;
  isNew?: boolean;
};

export type Status = "free" | "arrival" | "voa" | "evisa" | "visa" | "no" | "check";
export type Rule = { s: Status; stay?: Pair; note?: Pair };

/** Full entry requirements for Israeli passport holders, with where each fact came from. */
export type VisaDetail = {
  checked: string;
  level: Level;
  auth?: Pair;          // electronic visa / travel authorisation needed
  stay: Pair;
  passport: Pair;       // passport validity
  docs: Pair[];         // documents to carry
  processing: Pair;
  fee?: string;
  restrictions?: Pair[];
  sources: Link[];
};

export type VisaEntry = {
  k: string; img: string; form: string; n: Pair; links: Link[]; extra: Pair;
  rules: Record<string, Rule>;
  flag?: string;
  r?: Region;
  il?: VisaDetail;
  advisory?: Advisory;
};

export type JewishSite = { n: Pair; d: Pair; href?: string };
export type JewishCity = {
  k: string; r: Region; form: string; n: Pair; c: Pair; q: Pair;
  sites: JewishSite[]; kosher: Pair; tip: Pair;
  country?: string;
  shabbat?: Pair; stay?: Pair; itinerary?: Pair[]; links?: Link[];
  checked?: string; advisory?: Advisory;
};
export type JewishFood = { n: string; d: Pair; area: string; tag: "k" | "order" | "dir"; href?: string };
export type JewishPlace = { img: string; cap: string; lat: number; lon: number; where: Pair; go: Pair; food: JewishFood[] };

/** Everything one country adds to the site. Drop a new file in lib/destinations/countries and list it there. */
export type CountryEntry = {
  iso: string;
  name: Pair;
  dest: Destination;
  /** more destinations in the same country (own card, guide and page; share the country's visa entry and flag) */
  extra?: Destination[];
  /** a new visa-check entry, or `visaPatch` to update an existing one (keyed by dest.visa) */
  visa?: VisaEntry;
  visaPatch?: Partial<VisaEntry>;
  jewish?: { cities: JewishCity[]; places: Record<string, JewishPlace> };
  /** airports and cities for the search boxes (trip planner, transfers) */
  search: { airports: { code: string; city: Pair; name: Pair }[]; cities: Pair[] };
};
