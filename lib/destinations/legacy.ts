import { t } from "@/lib/i18n";
import { TRAVEL, GOOD } from "@/lib/travel";
import type { Destination, Fit } from "./types";

// The original 20 destinations live in t.dest (lib/i18n.ts) with their texts in three languages.
// The per-destination maps that used to be spread over several components are kept here, in one place,
// and merged into the shared Destination shape by lib/destinations/index.ts.

const ZONES: Record<string, string> = {
  bangkok: "Asia/Bangkok", phuket: "Asia/Bangkok", krabi: "Asia/Bangkok", samui: "Asia/Bangkok", phangan: "Asia/Bangkok",
  japan: "Asia/Tokyo", vietnam: "Asia/Ho_Chi_Minh", maldives: "Indian/Maldives",
  paris: "Europe/Paris", rome: "Europe/Rome", prague: "Europe/Prague", amsterdam: "Europe/Amsterdam", swiss: "Europe/Zurich", santorini: "Europe/Athens",
  athens: "Europe/Athens", mykonos: "Europe/Athens", crete: "Europe/Athens", rhodes: "Europe/Athens", cyprus: "Asia/Nicosia", budapest: "Europe/Budapest",
};

const FLAGS: Record<string, string[]> = {
  bangkok: ["th"], phuket: ["th"], krabi: ["th"], samui: ["th"], phangan: ["th"],
  japan: ["jp"], vietnam: ["vn"], maldives: ["mv"],
  paris: ["fr"], rome: ["it"], prague: ["cz"], amsterdam: ["nl"], swiss: ["ch"],
  santorini: ["gr"], athens: ["gr"], mykonos: ["gr"], crete: ["gr"], rhodes: ["gr"],
  cyprus: ["cy"], budapest: ["hu"],
};

// Destination → visa-check entry (t.visaDest)
const VISA: Record<string, string> = {
  bangkok: "thailand", phuket: "thailand", krabi: "thailand", samui: "thailand", phangan: "thailand", japan: "japan", vietnam: "vietnam", maldives: "maldives",
  paris: "schengen", rome: "schengen", prague: "schengen", amsterdam: "schengen", swiss: "schengen", santorini: "schengen",
  athens: "schengen", mykonos: "schengen", crete: "schengen", rhodes: "schengen", budapest: "schengen", cyprus: "cyprus",
};

// Destination → Jewish-travel city (lib/jewish.ts)
const JEWISH: Record<string, string[]> = {
  prague: ["prague"], budapest: ["budapest"], rome: ["rome"], paris: ["paris"], amsterdam: ["amsterdam"], athens: ["athens"], rhodes: ["rhodes"],
  cyprus: ["cyprus"], japan: ["japan"], vietnam: ["vietnam"], bangkok: ["thailand"], phuket: ["thailand"], krabi: ["thailand"], samui: ["thailand"], phangan: ["thailand"],
};

const POPULAR = new Set(["bangkok", "phuket", "japan", "maldives", "paris", "rome", "santorini", "athens", "cyprus", "budapest"]);

// How well each destination suits each trip-finder answer (0–3), and which t.planner row holds its seasons.
// Order matches t.quizWho / quizVibe / quizLen / quizStay.
const FIT: Record<string, Fit & { season: string }> = {
  //            couple honey family friends solo group | beach city culture nature luxury night
  bangkok:  { who: [1, 0, 3, 3, 3, 3], vibe: [0, 3, 3, 1, 2, 3], len: [3, 2, 1, 1], stay: [3, 3, 3, 1], minBudget: 0, season: "thailand" },
  phuket:   { who: [2, 2, 3, 3, 2, 3], vibe: [3, 1, 1, 2, 2, 3], len: [2, 3, 2, 2], stay: [2, 3, 3, 3], minBudget: 0, season: "thailand" },
  krabi:    { who: [3, 3, 2, 2, 2, 2], vibe: [3, 0, 1, 3, 2, 1], len: [2, 3, 2, 1], stay: [2, 3, 3, 3], minBudget: 0, season: "thailand" },
  samui:    { who: [3, 3, 3, 1, 1, 2], vibe: [3, 0, 1, 2, 3, 1], len: [2, 3, 3, 2], stay: [1, 2, 3, 3], minBudget: 1, season: "gulf" },
  phangan:  { who: [1, 1, 0, 3, 3, 3], vibe: [3, 0, 0, 3, 1, 3], len: [2, 3, 3, 2], stay: [3, 3, 2, 2], minBudget: 0, season: "gulf" },
  japan:    { who: [2, 2, 3, 2, 3, 2], vibe: [0, 3, 3, 2, 2, 2], len: [1, 2, 3, 3], stay: [2, 3, 3, 1], minBudget: 1, season: "japan" },
  vietnam:  { who: [2, 2, 2, 3, 3, 3], vibe: [2, 3, 3, 3, 1, 2], len: [1, 2, 3, 3], stay: [3, 3, 3, 2], minBudget: 0, season: "vietnam" },
  maldives: { who: [3, 3, 1, 1, 1, 1], vibe: [3, 0, 0, 1, 3, 0], len: [3, 3, 2, 1], stay: [0, 1, 3, 3], minBudget: 2, season: "maldives" },
  paris:     { who: [3, 3, 2, 2, 2, 2], vibe: [0, 3, 3, 0, 3, 3], len: [3, 3, 2, 1], stay: [2, 3, 3, 1], minBudget: 1, season: "france" },
  rome:      { who: [3, 2, 3, 2, 2, 3], vibe: [0, 3, 3, 0, 2, 2], len: [3, 3, 2, 1], stay: [2, 3, 3, 1], minBudget: 1, season: "italy" },
  prague:    { who: [2, 1, 2, 3, 3, 3], vibe: [0, 3, 3, 1, 1, 3], len: [3, 2, 1, 1], stay: [3, 3, 2, 0], minBudget: 0, season: "czechia" },
  amsterdam: { who: [2, 1, 2, 3, 3, 2], vibe: [0, 3, 2, 1, 1, 3], len: [3, 2, 1, 1], stay: [3, 3, 2, 0], minBudget: 1, season: "netherlands" },
  swiss:     { who: [3, 3, 3, 2, 2, 2], vibe: [0, 1, 1, 3, 3, 0], len: [1, 3, 3, 2], stay: [1, 2, 3, 2], minBudget: 2, season: "switzerland" },
  santorini: { who: [3, 3, 1, 2, 1, 1], vibe: [3, 0, 1, 1, 3, 1], len: [3, 3, 1, 1], stay: [1, 3, 3, 3], minBudget: 2, season: "greece" },
  athens:    { who: [2, 1, 3, 3, 3, 3], vibe: [1, 3, 3, 0, 1, 2], len: [3, 2, 1, 0], stay: [3, 3, 2, 0], minBudget: 0, season: "greece" },
  mykonos:   { who: [2, 2, 0, 3, 2, 3], vibe: [3, 1, 0, 0, 3, 3], len: [3, 3, 1, 0], stay: [1, 3, 3, 3], minBudget: 2, season: "greece" },
  crete:     { who: [2, 2, 3, 2, 2, 3], vibe: [3, 0, 2, 3, 2, 1], len: [2, 3, 3, 1], stay: [2, 3, 3, 3], minBudget: 1, season: "greece" },
  rhodes:    { who: [3, 2, 3, 2, 2, 3], vibe: [3, 1, 3, 1, 2, 2], len: [3, 3, 1, 0], stay: [2, 3, 3, 2], minBudget: 1, season: "greece" },
  cyprus:    { who: [2, 1, 3, 3, 2, 3], vibe: [3, 1, 1, 1, 2, 3], len: [3, 3, 1, 0], stay: [3, 3, 3, 2], minBudget: 0, season: "cyprus" },
  budapest:  { who: [2, 1, 2, 3, 3, 3], vibe: [0, 3, 3, 0, 2, 3], len: [3, 2, 1, 0], stay: [3, 3, 2, 0], minBudget: 0, season: "hungary" },
};

export const LEGACY_DESTINATIONS: Destination[] = t.dest.map((d) => {
  const f = FIT[d.k];
  const seasons = f ? (t.planner.find((x) => x.k === f.season)?.seasons as string | undefined) : undefined;
  return {
    ...d,
    r: d.r as Destination["r"],
    hotels: [...d.hotels],
    sights: [...d.sights],
    country: FLAGS[d.k]?.[0] ?? "",
    zone: ZONES[d.k] ?? "UTC",
    flags: FLAGS[d.k] ?? [],
    visa: VISA[d.k],
    jewish: JEWISH[d.k],
    popular: POPULAR.has(d.k),
    travel: TRAVEL[d.k],
    good: GOOD[d.k],
    fit: f,
    seasons,
  };
});
