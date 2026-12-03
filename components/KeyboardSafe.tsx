"use client";
import { useEffect } from "react";

// Phones: when a form field is focused and the on-screen keyboard opens, make sure the field is not hidden
// under the keyboard. The visible area is window.visualViewport (it shrinks when the keyboard is open);
// if the field is below it (or under the fixed header), the page scrolls so the field sits in the upper
// third of what's left, leaving room to see what you type.
const FIELD = 'input:not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="button"]):not([type="submit"]), textarea, select, [contenteditable="true"]';

export function KeyboardSafe() {
  useEffect(() => {
    const vv = window.visualViewport;
    if (!vv) return;
    const HEADER = 72; // fixed header + a little air

    const touch = matchMedia("(pointer: coarse)").matches;
    const reveal = () => {
      const el = document.activeElement as HTMLElement | null;
      if (!el || !el.matches(FIELD)) return;
      const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
      // Fields with a suggestions list (destination / place pickers): on phones scroll only as much as needed so
      // the field plus the first few suggestions fit above the keyboard. Never further than the header, never up.
      if (touch && el.getAttribute("role") === "combobox") {
        const box = ((el.closest("label") as HTMLElement | null) ?? el).getBoundingClientRect();
        const ROOM = 170; // ≈ 2-3 suggestion rows under the field
        const need = box.bottom + ROOM - (vv.offsetTop + vv.height);
        const max = box.top - (vv.offsetTop + HEADER);
        const d = Math.min(need, max);
        if (d > 8) window.scrollBy({ top: d, behavior: reduce ? "auto" : "smooth" });
        return;
      }
      const r = el.getBoundingClientRect();
      const top = vv.offsetTop + HEADER;
      const bottom = vv.offsetTop + vv.height - 16;
      if (r.bottom <= bottom && r.top >= top) return; // already fully visible
      const target = vv.offsetTop + Math.max(HEADER, vv.height * 0.3);
      window.scrollBy({ top: r.top - target, behavior: reduce ? "auto" : "smooth" });
    };

    let timer = 0;
    const soon = (ms: number) => { clearTimeout(timer); timer = window.setTimeout(reveal, ms); };
    const onResize = () => soon(80); // keyboard finished opening / changed height
    const onFocus = (e: FocusEvent) => {
      const el = e.target as HTMLElement;
      if (!el?.matches?.(FIELD)) return;
      soon(350); // wait for the keyboard to open (~250-300ms on iOS/Android), so we know how much room is left
    };

    vv.addEventListener("resize", onResize);
    document.addEventListener("focusin", onFocus);
    return () => { clearTimeout(timer); vv.removeEventListener("resize", onResize); document.removeEventListener("focusin", onFocus); };
  }, []);
  return null;
}
