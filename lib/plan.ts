// "Plan my trip" buttons anywhere on the page send the visitor up to the search form in the hero
// (components/Top.tsx → SearchCard, id="plan-search"). If a destination is given (in the visitor's
// language, e.g. "פריז, צרפת"), the form's destination field is filled in for them.
// Plain links can simply use href="#plan-search"; the form highlights itself either way.
export const PLAN_EVENT = "tv-plan";
/**
 * Below-the-fold sections skip rendering until needed (content-visibility in app/globals.css), so until they have
 * been shown their height is only an estimate. Call this before measuring a position to jump to: it turns the
 * skipping off for the rest of the visit, so every section has its real height and the scroll lands exactly.
 * (Turning it off only for a forced layout is not enough: the browser records a section's real size for
 * `contain-intrinsic-size: auto` only when it actually paints a frame, so the estimates stayed and a jump to the
 * contact form landed ~650px too low.) The faster first load, which is what the skipping is for, is already done.
 */
export function measureReady() {
  const html = document.documentElement;
  if (html.classList.contains("cv-measure")) return;
  html.classList.add("cv-measure");
  void document.body.offsetHeight; // lay out with real sizes now, before the caller measures
}

export const planTrip = (dest?: string) => window.dispatchEvent(new CustomEvent(PLAN_EVENT, { detail: { dest } }));

// Scroll to the contact form so the card starts just under the fixed header (same landing as the menu links in
// components/AnchorScroll.tsx). Plain scrollIntoView on #contact left the section's top padding + a header-sized gap.
export function goToContact() {
  const sec = document.getElementById("contact");
  if (!sec) return;
  measureReady();
  const card = (sec.firstElementChild as HTMLElement | null) ?? sec;
  // page position without transforms (reveal animations start the card slightly lower)
  let top = 0;
  for (let n: HTMLElement | null = card; n; n = n.offsetParent as HTMLElement | null) top += n.offsetTop;
  const HEADER = 60; // header height once the page is scrolled
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  scrollTo({ top: Math.max(0, top - HEADER - 12), behavior: reduce ? "auto" : "smooth" });
}

// Cross-section links: the destination guide opens the visa check / Jewish travel at the right country, and those
// sections open the destination guide. Each section listens for its event; the page scrolls to it.
export const GUIDE_EVENT = "tv-guide-open";
export const VISA_EVENT = "tv-visa-open";
export const JEWISH_EVENT = "tv-jewish-open";

export function goToSection(id: string) {
  const sec = document.getElementById(id);
  if (!sec) return;
  measureReady();
  let top = 0;
  for (let n: HTMLElement | null = sec; n; n = n.offsetParent as HTMLElement | null) top += n.offsetTop;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  scrollTo({ top: Math.max(0, top - 60), behavior: reduce ? "auto" : "smooth" });
}
const open = (ev: string, id: string, k: string) => {
  window.dispatchEvent(new CustomEvent(ev, { detail: { k } }));
  if (id) setTimeout(() => goToSection(id), 30);
};
/** Open the destination guide pop-up for destination key k. */
export const openGuide = (k: string) => open(GUIDE_EVENT, "", k);
/** Scroll to the visa check with visa entry k selected. */
export const openVisa = (k: string) => open(VISA_EVENT, "visa", k);
/** Scroll to Jewish travel with city k open. */
export const openJewish = (k: string) => open(JEWISH_EVENT, "jewish", k);
