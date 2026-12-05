// Country flags (public/flags/<code>.svg) for destinations and packages.
// A package that spans several countries lists them all.
import { p } from "@/lib/i18n";

// Destination flags come from the shared registry (lib/destinations).
export { DEST_FLAGS } from "@/lib/destinations";

const greece = p("Greece", "اليونان", "יוון");
const italy = p("Italy", "إيطاليا", "איטליה");

// Package → country chip (flags + name), shown above the offer pill on the package card.
export const PKG_COUNTRY: Record<string, { flags: string[]; c: ReturnType<typeof p> }> = {
  dAthens: { flags: ["gr"], c: greece },
  dSantorini: { flags: ["gr"], c: greece },
  dRome: { flags: ["it"], c: italy },
  dThessaloniki: { flags: ["gr"], c: greece },
  dCyprus: { flags: ["cy"], c: p("Cyprus", "قبرص", "קפריסין") },
  dCrete: { flags: ["gr"], c: greece },
  dBudapest: { flags: ["hu"], c: p("Hungary", "المجر", "הונגריה") },
  europe: { flags: ["fr", "it"], c: p("France & Italy", "فرنسا وإيطاليا", "צרפת ואיטליה") },
  swiss: { flags: ["ch"], c: p("Switzerland", "سويسرا", "שווייץ") },
  santorini: { flags: ["gr"], c: greece },
  phuket: { flags: ["th"], c: p("Thailand", "تايلاند", "תאילנד") },
  tokyo: { flags: ["jp"], c: p("Japan", "اليابان", "יפן") },
};
export const PKG_FLAGS: Record<string, string[]> = Object.fromEntries(Object.entries(PKG_COUNTRY).map(([k, v]) => [k, v.flags]));
