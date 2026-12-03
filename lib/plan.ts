// "Plan my trip" buttons anywhere on the page send the visitor up to the search form in the hero
// (components/Top.tsx → SearchCard, id="plan-search"). If a destination is given (in the visitor's
// language, e.g. "פריז, צרפת"), the form's destination field is filled in for them.
// Plain links can simply use href="#plan-search"; the form highlights itself either way.
export const PLAN_EVENT = "tv-plan";
export const planTrip = (dest?: string) => window.dispatchEvent(new CustomEvent(PLAN_EVENT, { detail: { dest } }));

// Scroll to the contact form so the card starts just under the fixed header (same landing as the menu links in
// components/AnchorScroll.tsx). Plain scrollIntoView on #contact left the section's top padding + a header-sized gap.
export function goToContact() {
  const sec = document.getElementById("contact");
  if (!sec) return;
  const card = (sec.firstElementChild as HTMLElement | null) ?? sec;
  // page position without transforms (reveal animations start the card slightly lower)
  let top = 0;
  for (let n: HTMLElement | null = card; n; n = n.offsetParent as HTMLElement | null) top += n.offsetTop;
  const HEADER = 60; // header height once the page is scrolled
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  scrollTo({ top: Math.max(0, top - HEADER - 12), behavior: reduce ? "auto" : "smooth" });
}
