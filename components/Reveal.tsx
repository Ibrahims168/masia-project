"use client";
import { useEffect } from "react";

// Fades in every [data-reveal] element as it scrolls into view.
//
// Nothing is hidden up front (no-JS and the first paint show everything). An IntersectionObserver then reports, as
// part of the browser's normal next frame, where each element is: those still below the screen get `data-below`
// (hidden by CSS, invisible to the visitor because they are off screen) and fade in, via `data-in`, when they
// scroll into view. Elements already on screen, or above it after a reload half-way down, are simply left alone.
// The observer does the measuring, so hydration never forces a page-wide style and layout pass (the previous
// version read getComputedStyle / getBoundingClientRect for every element: ~0.7 s of blocking work on phones).
//
// The flags are data attributes, not classes: React rewrites className whenever a component re-renders (hover,
// open/close), which would otherwise hide the element again. Cards inside a sideways slider are revealed together
// with the slider: otherwise the ones off to the side stay invisible and fade in mid-swipe, which feels jerky.
const SLIDER = ".overflow-x-auto, .overflow-x-scroll";

export function Reveal() {
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const groups = new Map<Element, HTMLElement[]>();
    for (const el of document.querySelectorAll<HTMLElement>("[data-reveal]")) {
      const target = el.parentElement?.closest(SLIDER) ?? el;
      groups.set(target, [...(groups.get(target) ?? []), el]);
    }
    const seen = new Set<Element>();
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        const els = groups.get(e.target) ?? [];
        const first = !seen.has(e.target);
        seen.add(e.target);
        if (e.isIntersecting) {
          if (!first) els.forEach((el) => el.setAttribute("data-in", ""));
          io.unobserve(e.target);
        } else if (first) {
          // fully below the screen: hide now, fade in later. Anything else (in the bottom strip the margin
          // excludes, or above the screen after a reload half-way down) stays visible for good.
          if (e.boundingClientRect.top >= window.innerHeight) els.forEach((el) => el.setAttribute("data-below", ""));
          else io.unobserve(e.target);
        }
      }),
      { rootMargin: "0px 0px -8% 0px" },
    );
    groups.forEach((_, t) => io.observe(t));
    return () => io.disconnect();
  }, []);
  return null;
}
