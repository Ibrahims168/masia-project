"use client";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLang } from "@/lib/lang";
import { t } from "@/lib/i18n";

// Infinite card carousel (Destinations, Packages). The list is rendered three times side by side; after each
// glide the position is quietly moved back into the middle copy, so you can keep going in either direction forever.
export const GLIDE_MS = 850;
export const AUTO_MS = 4000;
export const EASE = "cubic-bezier(.22,1,.36,1)";
export const mod = (n: number, m: number) => ((n % m) + m) % m;

type Props<T> = {
  items: readonly T[];
  keyOf: (it: T) => string;
  nameOf: (it: T) => string;
  label: string;
  /** Change this to jump back to the first card (e.g. a region switch). */
  resetKey?: string;
  /** Stop autoplay (e.g. while a pop-up is open). */
  paused?: boolean;
  onOpen: (it: T) => void;
  /** Card contents; `on` = the centred card. */
  render: (it: T, on: boolean) => React.ReactNode;
  cardClass?: string;
  sizes?: (cw: number) => number;
};

// ~4 cards across on desktop, ~3 on tablets, 1 big card on phones
const defaultSize = (cw: number) => (cw < 640 ? cw * 0.8 : cw < 1024 ? cw * 0.42 : Math.min((cw - 88) / 4.3, 400));

export function Carousel<T>({ items, keyOf, nameOf, label, resetKey = "", paused = false, onOpen, render,
  cardClass = "h-[420px] sm:h-[460px] short:h-[clamp(300px,calc(100svh-22rem),460px)]", sizes = defaultSize }: Props<T>) {
  const { lang } = useLang();
  const rtl = lang !== "en";
  const N = items.length;
  // Visual order is always left → right; in Hebrew/Arabic the list runs right → left, so reverse it.
  const seq = rtl ? [...items].reverse() : [...items];
  const startPos = N + (rtl ? N - 1 : 0);
  const fwd = rtl ? -1 : 1;

  const [pos, setPos] = useState(startPos);
  const [jump, setJump] = useState(false); // true for one frame while re-centring (no transitions)
  const [drag, setDrag] = useState<number | null>(null);
  const [cw, setCw] = useState(1200);
  const [hover, setHover] = useState(false);
  const [visible, setVisible] = useState(false);
  const [still, setStill] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const settleT = useRef<ReturnType<typeof setTimeout>>(undefined);
  const dragInfo = useRef({ x: 0, moved: false });

  const real = mod(pos, N); // index in seq
  const active = rtl ? N - 1 - real : real; // index in items

  const W = sizes(cw);
  const G = cw < 640 ? 14 : 22;
  const x = cw / 2 - (pos * (W + G) + W / 2) + (drag ?? 0);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setCw(e.contentRect.width));
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const upd = () => setStill(mq.matches || document.documentElement.classList.contains("a11y-still"));
    upd();
    mq.addEventListener("change", upd);
    const mo = new MutationObserver(upd);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => { ro.disconnect(); io.disconnect(); mq.removeEventListener("change", upd); mo.disconnect(); };
  }, []);

  // After a glide, slide back into the middle copy without animating (invisible: the cards look identical).
  const settle = () => {
    clearTimeout(settleT.current);
    settleT.current = setTimeout(() => {
      setPos((p) => {
        if (p >= N && p < 2 * N) return p;
        setJump(true);
        requestAnimationFrame(() => requestAnimationFrame(() => setJump(false)));
        return N + mod(p, N);
      });
    }, GLIDE_MS + 40);
  };
  const goTo = (p: number) => {
    setPos(Math.max(0, Math.min(3 * N - 1, p)));
    settle();
  };
  const step = (d: number) => goTo(pos + d);

  // List or language change: start again at the first card.
  // Reset during render (not in an effect), so the new list is never painted at the old position and seen gliding over.
  const resetSig = `${resetKey}|${rtl}`;
  const [lastSig, setLastSig] = useState(resetSig);
  if (lastSig !== resetSig) { setLastSig(resetSig); setJump(true); setPos(startPos); }
  useEffect(() => { clearTimeout(settleT.current); requestAnimationFrame(() => requestAnimationFrame(() => setJump(false))); }, [resetSig]);
  useEffect(() => () => clearTimeout(settleT.current), []);

  // Autoplay: only while on screen, not hovered, no pop-up open, and motion allowed.
  const playing = visible && !hover && !paused && drag === null && !still;
  useEffect(() => {
    if (!playing) return;
    const id = setTimeout(() => step(fwd), AUTO_MS);
    return () => clearTimeout(id);
  }); // re-armed after every render, so any interaction restarts the countdown

  // Swipe / drag (mouse and touch). Vertical scrolling still works thanks to touch-action: pan-y.
  // The drag only starts once the finger clearly moves sideways; a mostly-vertical move lets go at once so the
  // page scrolls normally. pointercancel (the browser taking over to scroll) never counts as a swipe.
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    const x0 = e.clientX, y0 = e.clientY;
    dragInfo.current = { x: x0, moved: false };
    let mode: "wait" | "drag" | "off" = "wait";
    let last = 0;
    const stop = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", cancel);
    };
    const move = (ev: PointerEvent) => {
      const dx = ev.clientX - x0, dy = ev.clientY - y0;
      if (mode === "wait") {
        if (Math.abs(dy) > 8 && Math.abs(dy) > Math.abs(dx)) { mode = "off"; stop(); return; } // vertical: page scroll
        if (Math.abs(dx) < 8) return;
        mode = "drag";
        dragInfo.current.moved = true;
      }
      last = dx;
      setDrag(dx);
    };
    const up = () => {
      stop();
      if (mode !== "drag") return;
      setDrag(null);
      if (Math.abs(last) > W * 0.12) step(-Math.sign(last) * Math.max(1, Math.round(Math.abs(last) / (W + G))));
    };
    const cancel = () => { stop(); if (mode === "drag") setDrag(null); };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", cancel);
  };

  // Dots: glide to that card the shortest way round.
  const dotGo = (i: number) => {
    const s = rtl ? N - 1 - i : i;
    const t0 = pos - real + s;
    goTo([t0 - N, t0, t0 + N].reduce((a, b) => (Math.abs(b - pos) < Math.abs(a - pos) ? b : a)));
  };

  const cards = [...seq, ...seq, ...seq];

  return (
    <>
      {/* Full-width stage; edges fade out so the loop feels endless */}
      <div ref={stage} data-reveal role="region" aria-roledescription="carousel" aria-label={label} tabIndex={0}
        onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
        onFocus={() => setHover(true)} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setHover(false); }}
        onKeyDown={(e) => { if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); } if (e.key === "ArrowRight") { e.preventDefault(); step(1); } }}
        className={`dest-stage relative select-none -mb-8 overflow-hidden pb-12 pt-4 outline-none short:pt-3 short:pb-11 ${jump ? "dest-jump" : ""}`}>
        <div dir="ltr" onPointerDown={onPointerDown}
          onClickCapture={(e) => { if (dragInfo.current.moved) { e.preventDefault(); e.stopPropagation(); dragInfo.current.moved = false; } }}
          className={`flex touch-pan-y ${drag !== null ? "cursor-grabbing" : "cursor-grab"}`}
          style={{ gap: G, transform: `translate3d(${x}px,0,0)`, transition: drag !== null || jump ? "none" : `transform ${GLIDE_MS}ms ${EASE}`, willChange: "transform" }}>
          {cards.map((it, i) => {
            const on = i === pos;
            const near = Math.abs(i - pos) <= 2;
            // Only cards that can be on screen get their content (photo, texts, buttons). The rest of the 3 loop
            // copies stay empty boxes of the same size: identical while gliding, ~70% fewer elements to build.
            // ±4 covers the widest screens (≈4.5 cards across) plus the card sliding in.
            const live = Math.abs(i - pos) <= 4;
            return (
              <button key={`${keyOf(it)}-${i}`} type="button" dir={rtl ? "rtl" : "ltr"} tabIndex={on ? 0 : -1} aria-hidden={!near || undefined}
                aria-haspopup={on ? "dialog" : undefined} aria-label={on ? undefined : nameOf(it)}
                onClick={() => (on ? onOpen(it) : goTo(i))}
                className={`group relative shrink-0 overflow-hidden rounded-[1.75rem] text-start ${cardClass}`}
                style={{ width: W, transform: `scale(${on ? 1 : 0.88})`, transition: `transform ${GLIDE_MS}ms ${EASE}, box-shadow ${GLIDE_MS}ms ${EASE}`,
                  boxShadow: on ? "0 30px 60px -25px rgba(5,17,39,.55)" : "0 10px 30px -20px rgba(5,17,39,.35)" }}>
                {live ? render(it, on) : <span aria-hidden className="absolute inset-0 bg-[#0B1A3D]" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Controls: arrows, progress dots, counter.
          Laid out left → right like the cards, so each arrow sits on the side it moves toward.
          In Hebrew/Arabic the counter goes first, i.e. on the left (the end of a right-to-left line). */}
      <div dir="ltr" className={`mx-auto mt-5 flex max-w-7xl items-center short:mt-2 justify-center gap-3 px-4 sm:gap-6 sm:px-6 ${rtl ? "[&>.dest-count]:order-first" : ""}`}>
        <button type="button" onClick={() => step(-1)} aria-label={rtl ? t.next[lang] : t.prev[lang]}
          className="grid h-12 w-12 shrink-0 place-items-center rounded-full border short:h-10 short:w-10 border-sand-300 bg-white text-ink shadow-soft transition duration-300 hover:-translate-x-0.5 hover:border-gold hover:bg-gold">
          <ChevronLeft size={22} />
        </button>
        {N > 10 ? (
          // Many cards (e.g. "All destinations"): one slim progress track instead of a dot per card.
          <div className="relative h-1.5 w-[clamp(5rem,30vw,16rem)] overflow-hidden rounded-full bg-sand-300" role="progressbar" aria-label={label}
            aria-valuemin={1} aria-valuemax={N} aria-valuenow={active + 1}>
            <span className="absolute inset-y-0 rounded-full bg-gold transition-all duration-500"
              style={{ width: `${100 / N}%`, [rtl ? "right" : "left"]: `${(active * 100) / N}%` }} />
          </div>
        ) : (
        <div className="flex items-center gap-1.5" dir="ltr">
          {seq.map((it, s) => {
            const i = rtl ? N - 1 - s : s;
            const on = i === active;
            return (
              <button key={keyOf(it)} type="button" onClick={() => dotGo(i)} aria-label={nameOf(it)} aria-current={on || undefined} className="grid h-6 min-w-6 place-items-center px-0.5">
                <span className="relative block h-1.5 overflow-hidden rounded-full bg-sand-300 transition-all duration-500" style={{ width: on ? 34 : 6 }}>
                  {on && <span key={`${pos}-${playing}`} className={`absolute inset-0 rounded-full bg-gold ${playing ? "dest-progress" : ""}`}
                    style={{ transformOrigin: rtl ? "right" : "left", animationDuration: `${AUTO_MS}ms` }} />}
                </span>
              </button>
            );
          })}
        </div>
        )}
        <button type="button" onClick={() => step(1)} aria-label={rtl ? t.prev[lang] : t.next[lang]}
          className="grid h-12 w-12 shrink-0 place-items-center rounded-full border short:h-10 short:w-10 border-sand-300 bg-white text-ink shadow-soft transition duration-300 hover:translate-x-0.5 hover:border-gold hover:bg-gold">
          <ChevronRight size={22} />
        </button>
        <span className={`dest-count min-w-[3.5rem] sm:min-w-[4.5rem] text-center text-sm font-bold tabular-nums text-ink-soft ${N > 10 ? "" : "hidden sm:block"}`}>
          <span className="text-ink">{String(active + 1).padStart(2, "0")}</span> / {String(N).padStart(2, "0")}
        </span>
      </div>
      <p className="sr-only" aria-live="polite">{items[active] ? nameOf(items[active]) : ""}</p>
    </>
  );
}
