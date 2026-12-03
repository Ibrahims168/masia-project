"use client";
import { useEffect } from "react";

// Pauses every CSS animation inside page sections that are off screen (CSS rule in app/globals.css:
// `main > [data-off] *`). The decorative loops (spinning borders, glows, pulsing shadows, marquees, floating
// phones…) otherwise keep the browser recalculating styles ~60 times a second even far below the fold,
// which kept the main thread ~90% busy on desktop and drained battery on phones.
export function PauseOffscreen() {
  useEffect(() => {
    const blocks = Array.from(document.querySelectorAll<HTMLElement>("main > *"));
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) e.target.removeAttribute("data-off");
        else e.target.setAttribute("data-off", "");
      }),
      { rootMargin: "200px 0px" }, // resume a little before a section scrolls in
    );
    blocks.forEach((b) => io.observe(b));
    return () => io.disconnect();
  }, []);
  return null;
}
