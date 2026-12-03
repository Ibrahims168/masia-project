"use client";
import { useEffect, useRef, type RefObject } from "react";

// Swipe a bottom sheet down to close it (phones).
// - Drag starts anywhere on the panel, but inside the scrolling area only when it is scrolled to the top,
//   so normal scrolling still works.
// - Horizontal swipes (carousels) are ignored.
// - Uses the CSS `translate` property, so it never fights the `.sheet-in` transform animation.
// `media`: only active while this media query matches (e.g. the panel is a sheet only on phones).
export function useDragToClose(
  panel: RefObject<HTMLElement | null>,
  onClose: () => void,
  opts: { scroller?: RefObject<HTMLElement | null>; media?: string } = {},
) {
  const close = useRef(onClose);
  close.current = onClose;
  const { scroller, media } = opts;

  useEffect(() => {
    const el = panel.current;
    if (!el) return;
    let x0 = 0, y0 = 0, t0 = 0, dy = 0, armed = false, active = false;

    const start = (e: TouchEvent) => {
      armed = active = false;
      if (media && !matchMedia(media).matches) return;
      const sc = scroller?.current ?? el;
      armed = !sc.contains(e.target as Node) || sc.scrollTop <= 0;
      x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; t0 = e.timeStamp; dy = 0;
    };
    const move = (e: TouchEvent) => {
      if (!armed) return;
      const dx = e.touches[0].clientX - x0, d = e.touches[0].clientY - y0;
      if (!active) {
        if (Math.abs(dx) > Math.abs(d) && Math.abs(dx) > 6) { armed = false; return; } // sideways swipe
        if (d < -6) { armed = false; return; } // scrolling up: let the content scroll
        if (d < 8) return;
        active = true;
        el.style.transition = "none";
      }
      e.preventDefault();
      dy = Math.max(0, d - 8);
      el.style.translate = `0 ${dy}px`;
    };
    const end = (e: TouchEvent) => {
      if (!active) { armed = false; return; }
      active = armed = false;
      const speed = dy / Math.max(1, e.timeStamp - t0); // px per ms
      el.style.transition = "translate .28s cubic-bezier(.22,1,.36,1)";
      if (dy > 120 || (speed > 0.5 && dy > 40)) {
        el.style.translate = "0 110%";
        setTimeout(() => close.current(), 220);
      } else {
        el.style.translate = "0 0";
      }
    };

    el.addEventListener("touchstart", start, { passive: true });
    el.addEventListener("touchmove", move, { passive: false });
    el.addEventListener("touchend", end);
    el.addEventListener("touchcancel", end);
    return () => {
      el.removeEventListener("touchstart", start);
      el.removeEventListener("touchmove", move);
      el.removeEventListener("touchend", end);
      el.removeEventListener("touchcancel", end);
    };
  }, [panel, scroller, media]);
}
