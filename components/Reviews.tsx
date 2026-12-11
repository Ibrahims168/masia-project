"use client";
import { useEffect, useRef, useState } from "react";
import { Quote, MessageCircle, X } from "lucide-react";
import { rv, REVIEWS, type Review, shown } from "@/lib/reviews";
import { useLang } from "@/lib/lang";
import { WHATSAPP } from "@/lib/config";
import { Head } from "@/components/Sections";
import { useNear } from "@/lib/useNear";

const wrap = "mx-auto max-w-7xl px-4 sm:px-6";

// Star rating as ONE element (a repeated star background) instead of 5 SVG icons per card: the review rows repeat
// every card several times, so this saves ~300 elements. Filled stars sit over a faint row of outline stars.
const STAR = (fill: string, stroke: string) =>
  `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'><path d='M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z' fill='${fill}' stroke='${stroke}' stroke-width='1.5' stroke-linejoin='round'/></svg>`)}")`;
const STAR_ON = STAR("#D7B576", "#D7B576"), STAR_OFF = STAR("none", "#D7B576");
function Stars({ n, size = 15 }: { n: number; size?: number }) {
  const cell = size + 2; // star + gap
  const bg = (img: string): React.CSSProperties => ({ backgroundImage: img, backgroundSize: `${cell}px ${size}px`, backgroundRepeat: "repeat-x" });
  return (
    <span role="img" aria-label={`${n} / 5`} className="relative block shrink-0" style={{ width: cell * 5, height: size, ...bg(STAR_OFF) }}>
      <span className="absolute inset-y-0 start-0" style={{ width: cell * n, ...bg(STAR_ON) }} />
    </span>
  );
}

// Destination flag (public/flags/<code>.svg)
function DestFlag({ k }: { k: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={`/flags/${k}.svg`} alt="" width={20} height={14} loading="lazy" decoding="async" className="h-3.5 w-5 shrink-0 rounded-[3px] object-cover ring-1 ring-black/10" />;
}

// Reviews: two endless auto-sliding rows in opposite directions on every screen (pause on hover/touch; static for reduced motion).
// Phones get smaller, compact cards and a slower glide, so both rows fit on one screen and are easy to read.
export function Reviews() {
  const { lang } = useLang();
  const [open, setOpen] = useState<Review | null>(null);
  const [orig, setOrig] = useState(false); // popup: show the review as originally written
  useEffect(() => { setOrig(false); }, [open]);
  const dlg = useRef<HTMLDialogElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  const near = useNear(rowRef);
  // Full-review popup: native <dialog> gives focus trapping + Escape for free; lock page scroll while it's open.
  useEffect(() => {
    const d = dlg.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
    if (!open) return;
    const html = document.documentElement, prev = html.style.overflow;
    html.style.overflow = "hidden";
    return () => { html.style.overflow = prev; };
  }, [open]);
  if (!REVIEWS.length) return null;
  const ov = open ? shown(open, lang, orig) : null;
  const month = (d: string) => new Intl.DateTimeFormat(lang === "en" ? "en-GB" : lang, { month: "short", year: "numeric" }).format(new Date(`${d}-01`));

  const card = (r: Review, i: number, dup = false) => { const v = shown(r, lang); return (
    <figure key={(dup ? "d" : "") + i} aria-hidden={dup || undefined} dir={lang === "en" ? "ltr" : "rtl"}
      className={`${dup ? "marquee-dup " : ""}group relative flex w-[250px] shrink-0 flex-col rounded-3xl bg-white p-4 ring-1 ring-sand-300 cursor-pointer transition duration-300 hover:-translate-y-1 hover:shadow-card hover:ring-[#D7B576]/60 sm:w-[360px] sm:p-7 short:w-[340px] short:p-5`}>
      <div className="flex items-center justify-between">
        <Stars n={r.rating} size={13} />
        <Quote aria-hidden size={22} className="text-[#D7B576]/35 transition group-hover:text-[#D7B576]/70 rtl:-scale-x-100" />
      </div>
      <blockquote dir={v.lang === "en" ? "ltr" : "rtl"} lang={v.lang} className="mt-2.5 flex-1 text-start sm:mt-4 short:mt-2">
        <p className="text-[15px] font-extrabold leading-snug text-ink sm:text-lg short:text-base">{v.title}</p>
        <p className="mt-1.5 line-clamp-3 text-[13px] leading-relaxed text-ink-soft sm:mt-2 sm:line-clamp-4 sm:text-[14.5px] short:mt-1 short:line-clamp-2 short:text-[14px]">{v.text}</p>
        {/* "Read more" stretches (::after) over the whole card, so tapping anywhere on it opens the full review */}
        <button type="button" tabIndex={dup ? -1 : undefined} onClick={() => setOpen(r)}
          className="mt-1.5 text-[12.5px] font-bold text-gold-deep underline-offset-2 after:absolute after:inset-0 after:rounded-3xl after:content-[''] hover:underline sm:text-[13.5px]">
          {rv.more[lang]}
        </button>
      </blockquote>
      <figcaption className="mt-3 flex items-center gap-2.5 sm:mt-5 sm:gap-3 short:mt-3">
        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-ink text-[13px] font-bold text-[#D7B576] sm:size-10 sm:text-base short:size-9">
          {r.name.charAt(0)}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[12.5px] font-extrabold text-ink sm:text-sm" dir="auto">{r.name}{v.from && <> · <span className="font-medium text-ink-soft">{v.from}</span></>}</span>
          <span className="mt-0.5 flex items-center gap-1.5 text-[11px] text-ink-soft sm:text-xs">
            <span className="flex shrink-0 gap-1">{r.to.map((k) => <DestFlag key={k} k={k} />)}</span>
            <span className="truncate" dir="auto">{v.trip}{r.date ? ` · ${month(r.date)}` : ""}</span>
          </span>
        </span>
      </figcaption>
    </figure>
  ); };

  const invite = (cls: string) => WHATSAPP && (
    <a href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(rv.write[lang])}`} target="_blank" rel="noopener noreferrer"
      className={`group shrink-0 items-center gap-2 rounded-full bg-white py-2 pe-5 ps-2 text-[15px] font-extrabold text-ink shadow-soft ring-1 ring-sand-300 transition hover:-translate-y-0.5 hover:shadow-card hover:ring-[#25D366] ${cls}`}>
      <span className="grid size-9 place-items-center rounded-full bg-[#25D366]/[.12] text-[#25D366] transition group-hover:bg-[#25D366] group-hover:text-white">
        <MessageCircle size={18} />
      </span>
      {rv.write[lang]}
    </a>
  );

  return (
    <section id="reviews" className="pt-16 sm:pt-24 short:pt-14">
      <div className={`${wrap} mb-5 flex flex-col items-center gap-4 sm:mb-10 sm:gap-5 short:mb-3 sm:items-start lg:flex-row lg:items-end lg:justify-between`}>
        <Head tag={rv.tag[lang]} h={rv.h[lang]} l={rv.l[lang]} className="" />
        {/* invite, desktop: beside the heading (top-left in Hebrew/Arabic, top-right in English) */}
        {invite("hidden lg:mb-1 lg:inline-flex")}
      </div>

      {/* Two rows gliding in opposite directions; the second starts half-way through the list so the rows never line up.
          Speed: --m on phones (slow, easy to read), --d from sm up. */}
      {[REVIEWS, [...REVIEWS.slice(Math.ceil(REVIEWS.length / 2)), ...REVIEWS.slice(0, Math.ceil(REVIEWS.length / 2))]].map((row, r) => (
        <div key={r} ref={r ? undefined : rowRef} className={`marquee overflow-hidden ${r ? "pb-4 pt-1.5 sm:pt-1 short:pb-2" : "pb-1.5 pt-2 sm:pb-1 sm:pt-4 short:pt-2"}`} dir="ltr">
          <div className="marquee-track flex w-max items-stretch gap-4 [--dur:var(--m)] sm:[--dur:var(--d)]"
            style={{ "--m": `${row.length * (r ? 13 : 11)}s`, "--d": `${row.length * (r ? 20 : 17)}s`, animationDuration: "var(--dur)", animationDirection: r ? "reverse" : "normal" } as React.CSSProperties}>
            {row.map((x, i) => card(x, i))}
            {/* the second copy (for a seamless loop) is added once the rows near the screen: ~400 fewer elements in the page HTML */}
            {near && row.map((x, i) => card(x, i, true))}
          </div>
        </div>
      ))}

      {/* Full review popup */}
      <dialog ref={dlg} onClose={() => setOpen(null)} onClick={(e) => { if (e.target === e.currentTarget) setOpen(null); }}
        aria-labelledby="rv-title" dir={lang === "en" ? "ltr" : "rtl"}
        className="m-auto w-[min(92vw,560px)] rounded-3xl bg-white p-0 shadow-card backdrop:bg-navy/60 backdrop:backdrop-blur-sm">
        {open && (
          <div className="relative max-h-[85vh] overflow-y-auto p-6 sm:p-8">
            <button type="button" onClick={() => setOpen(null)} aria-label={rv.close[lang]}
              className="absolute end-4 top-4 grid size-9 place-items-center rounded-full bg-sand-100 text-ink transition hover:bg-sand-200">
              <X size={18} />
            </button>
            <Stars n={open.rating} size={16} />
            <blockquote dir={ov!.lang === "en" ? "ltr" : "rtl"} lang={ov!.lang} className="mt-4 text-start">
              <p id="rv-title" className="pe-10 text-xl font-extrabold leading-snug text-ink">{ov!.title}</p>
              <p className="mt-3 whitespace-pre-line text-[15.5px] leading-relaxed text-ink-soft">{ov!.text}</p>
            </blockquote>
            {(ov!.translated || orig) && (
              <p className="mt-3 text-[12.5px] text-ink-soft">
                {ov!.translated && <>{rv.translated[open.lang][lang]} · </>}
                <button type="button" onClick={() => setOrig(!orig)} className="font-bold text-[#8a6a2e] underline underline-offset-2">
                  {orig ? rv.showTr[lang] : rv.original[lang]}
                </button>
              </p>
            )}
            <div className="mt-6 flex items-center gap-3 border-t border-sand-300 pt-5">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-ink text-base font-bold text-gold">{open.name.charAt(0)}</span>
              <span className="min-w-0">
                <span className="block text-[15px] font-extrabold text-ink" dir="auto">{open.name}{ov!.from && <> · <span className="font-medium text-ink-soft">{ov!.from}</span></>}</span>
                <span className="mt-0.5 flex items-center gap-1.5 text-[13px] text-ink-soft">
                  <span className="flex shrink-0 gap-1">{open.to.map((k) => <DestFlag key={k} k={k} />)}</span>
                  <span dir="auto">{ov!.trip}{open.date ? ` · ${month(open.date)}` : ""}</span>
                </span>
              </span>
            </div>
          </div>
        )}
      </dialog>

      {/* invite, phones/tablets: under the reviews */}
      <div className={`${wrap} mt-4 flex justify-center lg:hidden`}>{invite("inline-flex")}</div>
    </section>
  );
}
