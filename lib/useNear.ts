"use client";
import { useEffect, useState, type RefObject } from "react";

/**
 * Becomes true (and stays true) once `ref` comes within `margin` of the viewport. Used to add content that only
 * matters on screen, such as the second copy that makes a marquee loop seamlessly, after the first paint instead
 * of in the server HTML: the page ships fewer elements, and the first client render still matches the server's.
 */
export function useNear(ref: RefObject<Element | null>, margin = "600px") {
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || near) return;
    if (typeof IntersectionObserver === "undefined") { setNear(true); return; }
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { setNear(true); io.disconnect(); } }, { rootMargin: margin });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, margin, near]);
  return near;
}
