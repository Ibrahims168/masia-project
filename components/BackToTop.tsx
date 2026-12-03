"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowUp } from "lucide-react";
import { t } from "@/lib/i18n";
import { useLang } from "@/lib/lang";

const R = 23; // progress ring radius (button is 52px)
const C = 2 * Math.PI * R;

// Bottom-right, above the WhatsApp button. Appears after the visitor has scrolled well down the page.
// A thin navy ring around it fills with the scroll progress.
export function BackToTop() {
  const { lang } = useLang();
  const [show, setShow] = useState(false);
  const ring = useRef<SVGCircleElement>(null);
  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const max = document.documentElement.scrollHeight - innerHeight;
        setShow(scrollY > 1200);
        if (ring.current) ring.current.style.strokeDashoffset = String(C * (1 - (max > 0 ? scrollY / max : 0)));
      });
    };
    if (scrollY > 0) onScroll(); // at the top it's hidden anyway: don't force a page measure during start-up
    addEventListener("scroll", onScroll, { passive: true });
    return () => { removeEventListener("scroll", onScroll); cancelAnimationFrame(frame); };
  }, []);
  return (
    <button type="button" onClick={() => scrollTo({ top: 0, behavior: "smooth" })} aria-label={t.toTop[lang]} title={t.toTop[lang]}
      tabIndex={show ? 0 : -1} aria-hidden={!show}
      // phones: smaller (40px) and lighter than WhatsApp, centred above it (WhatsApp is 52px at right-4 → right 22px)
      className={`group fixed bottom-[78px] right-[22px] z-40 grid size-10 place-items-center rounded-full bg-white/90 text-ink shadow-[0_8px_20px_-10px_rgba(5,17,39,.4)] ring-1 ring-sand-300 backdrop-blur transition duration-300 hover:bg-ink hover:text-[#D7B576] focus-visible:rounded-full sm:bottom-[86px] sm:right-6 sm:size-[52px] sm:bg-white sm:shadow-[0_12px_28px_-10px_rgba(5,17,39,.45)] ${show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"}`}>
      {/* scroll-progress ring */}
      <svg aria-hidden viewBox="0 0 52 52" className="absolute inset-0 -rotate-90">
        <circle cx="26" cy="26" r={R} fill="none" stroke="currentColor" strokeWidth="2" className="text-sand-200 group-hover:text-white/15" />
        {/* navy progress; gold on hover, when the button itself turns navy */}
        <circle ref={ring} cx="26" cy="26" r={R} fill="none" strokeWidth="2.5" strokeLinecap="round"
          strokeDasharray={C} strokeDashoffset={C} className="stroke-[#16295A] transition-[stroke-dashoffset] duration-150 group-hover:stroke-[#D7B576]" />
      </svg>
      <ArrowUp strokeWidth={2.4} className="relative size-4 transition-transform duration-300 group-hover:-translate-y-0.5 sm:size-5" />
    </button>
  );
}
