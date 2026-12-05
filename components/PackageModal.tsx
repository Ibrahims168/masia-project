"use client";
import { Photo } from "@/components/Photo";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { X, ArrowLeft, ArrowRight,Moon, Check, Minus, Sparkles, CalendarDays, PlaneTakeoff, Tag, ChevronLeft, ChevronRight, MessageCircle, Clock } from "lucide-react";
import { t, p } from "@/lib/i18n";
import { goToContact } from "@/lib/plan";
import { useLang } from "@/lib/lang";
import { PACKAGES, WHATSAPP } from "@/lib/config";
import { PKG_FLAGS } from "@/lib/flags";
import { Flags } from "@/components/visa-shared";
import { useFocusTrap } from "@/lib/useFocusTrap";
import { TRAVEL, tr as trT } from "@/lib/travel";
import { DealTag } from "@/components/DealTag";
import { useDragToClose } from "@/lib/useDragToClose";

type Pkg = (typeof PACKAGES)[number];

// Labels used only by this modal.
const L = {
  how: p("How it works", "كيف يعمل", "איך זה עובד"),
  steps: [
    p("Send a request with your dates and group", "أرسلوا طلبًا مع التواريخ والمجموعة", "שולחים בקשה עם תאריכים והרכב הקבוצה"),
    p("We tailor the hotel, flights and extras", "نصمم الفندق والرحلات والإضافات", "אנחנו מתאימים מלון, טיסות ותוספות"),
    p("You get one clear quote, no obligation", "تحصلون على عرض سعر واضح دون التزام", "מקבלים הצעת מחיר אחת ברורה, בלי התחייבות"),
  ],
  wa: p("Ask on WhatsApp", "اسألوا عبر واتساب", "שאלו אותנו בוואטסאפ"),
  waMsg: p("Hi! I'd like details about the package", "مرحبًا! أود تفاصيل عن الباقة", "היי! אשמח לפרטים על החבילה"),
  reply: p("We usually reply within one working day", "نرد عادةً خلال يوم عمل واحد", "בדרך כלל עונים תוך יום עבודה אחד"),
};

// Package id -> destination key (for season + flight facts)
const DEST_OF: Record<string, string> = { dRome: "rome", dAthens: "athens", dCyprus: "cyprus", dBudapest: "budapest", dSantorini: "santorini", dCrete: "crete", dThessaloniki: "", europe: "paris", swiss: "swiss", santorini: "santorini", phuket: "phuket", tokyo: "japan", bali: "" };

// Package details: same layout as the destination guide. Arrows move between packages.
export function PackageModal({ pk: start, onClose }: { pk: Pkg; onClose: () => void }) {
  const { lang } = useLang();
  const dialog = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  // phones (bottom sheet): pull down from the top to close
  useDragToClose(panel, onClose, { scroller, media: "(max-width: 639px)" });
  useFocusTrap(dialog);
  const [idx, setIdx] = useState(Math.max(0, PACKAGES.findIndex((p) => p.id === start.id)));
  const pk = PACKAGES[idx];
  const card = t.pk[pk.id as keyof typeof t.pk];
  const d = t.pkd[pk.id as keyof typeof t.pkd];
  const dest = t.dest.find((x) => x.k === DEST_OF[pk.id]);
  const fl = dest ? TRAVEL[dest.k] : undefined;
  const Arrow = lang === "en" ? ArrowRight : ArrowLeft;
  const onPrev = idx > 0 ? () => setIdx(idx - 1) : undefined;
  const onNext = idx < PACKAGES.length - 1 ? () => setIdx(idx + 1) : undefined;

  useEffect(() => {
    // Lock the page behind (both html and body, whichever is the scroller).
    const html = document.documentElement, body = document.body;
    const prev = [html.style.overflow, body.style.overflow];
    html.style.overflow = body.style.overflow = "hidden";
    dialog.current?.focus({ preventScroll: true });
    // Wheel / touch anywhere outside the scrollable body (banner, footer, backdrop)
    // never reaches the page: the wheel scrolls the modal content instead.
    const el = dialog.current;
    const onWheel = (e: WheelEvent) => {
      const sc = scroller.current;
      if (sc && sc.contains(e.target as Node)) return;
      e.preventDefault();
      sc?.scrollBy({ top: e.deltaY });
    };
    const onTouch = (e: TouchEvent) => { if (!scroller.current?.contains(e.target as Node)) e.preventDefault(); };
    el?.addEventListener("wheel", onWheel, { passive: false });
    el?.addEventListener("touchmove", onTouch, { passive: false });
    return () => {
      [html.style.overflow, body.style.overflow] = prev;
      el?.removeEventListener("wheel", onWheel);
      el?.removeEventListener("touchmove", onTouch);
    };
  }, []);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      const fwd = lang === "en" ? "ArrowRight" : "ArrowLeft", back = lang === "en" ? "ArrowLeft" : "ArrowRight";
      if (e.key === fwd) onNext?.();
      if (e.key === back) onPrev?.();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  });

  function quote() {
    onClose();
    window.dispatchEvent(new CustomEvent("tv-prefill", { detail: { from: "package", msg: `${card.n[lang]} · ${card.s[lang]}`, dest: d.form } }));
    setTimeout(() => goToContact(), 50);
  }

  const facts = [
    { Icon: Moon, label: t.pkNights[lang], value: `${pk.nights} ${t.pkNights[lang]}` },
    ...(dest ? [{ Icon: CalendarDays, label: t.bestTime[lang], value: dest.b[lang] }] : []),
    ...(fl ? [{ Icon: PlaneTakeoff, label: trT.flightTitle[lang], value: `${trT.direct[fl.direct][lang]} · ~${fl.hours} ${trT.hours[lang]}` }] : []),
    { Icon: Tag, label: ({ he: "מחיר", en: "Price", ar: "السعر" } as const)[lang], value: t.pkPrice[lang] },
  ];
  const PrevI = lang === "en" ? ChevronLeft : ChevronRight, NextI = lang === "en" ? ChevronRight : ChevronLeft;
  const wa = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`${L.waMsg[lang]}: ${card.n[lang]} (${pk.nights} ${t.pkNights[lang]})`)}`;
  const pad = (n: number) => String(n).padStart(2, "0");

  // Rendered on <body>: a modal inside a section would be positioned relative to that section if it is ever
  // contained (content-visibility, transform, filter), instead of covering the screen.
  return createPortal(
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6" role="dialog" aria-modal="true" ref={dialog} tabIndex={-1} style={{ outline: "none" }} aria-labelledby="pkg-title">
      <div className="fade-in absolute inset-0 bg-[#051127]/70 backdrop-blur-md" onClick={onClose} />

      {/* Previous / next package, outside the box */}
      {[{ go: onPrev, I: PrevI, side: "start-3 lg:start-6", l: t.prev[lang] }, { go: onNext, I: NextI, side: "end-3 lg:end-6", l: t.next[lang] }].map(({ go, I, side, l }) => go && (
        <button key={l} type="button" onClick={go} aria-label={l}
          className={`absolute top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/25 backdrop-blur-md transition hover:scale-105 hover:bg-white hover:text-ink sm:grid ${side}`}>
          <I size={24} />
        </button>
      ))}

      <div ref={panel} className="sheet-in relative flex max-h-[92vh] w-full flex-col overflow-hidden rounded-t-[2rem] bg-[#FAF8F4] shadow-[0_40px_120px_-30px_rgba(5,17,39,.7)] ring-1 ring-white/10 [will-change:transform] sm:mx-20 sm:max-w-[1240px] sm:rounded-[2rem]">
        {/* Banner */}
        <div className="relative h-52 shrink-0 sm:h-64 short:h-48">
          <Photo key={pk.id} img={pk.img} alt={card.n[lang]} fill sizes="(max-width:640px) 100vw, 1024px" className="fade-in object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#051127] via-[#051127]/40 to-[#051127]/10" />
          <span className="absolute left-1/2 top-2.5 h-1.5 w-12 -translate-x-1/2 rounded-full bg-white/70 sm:hidden" />
          {/* X on tablet/desktop only (phones swipe down to close) */}
          <button type="button" onClick={onClose} aria-label={t.close[lang]}
            className="absolute end-4 top-4 z-20 hidden h-10 w-10 place-items-center rounded-full bg-white/15 text-white ring-1 ring-white/30 backdrop-blur-md transition hover:rotate-90 hover:bg-white hover:text-ink sm:grid">
            <X size={19} />
          </button>
          <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:px-8 sm:pb-7 pointer-events-none">
            <div className="flex flex-wrap items-center gap-2">
              {pk.deal && <DealTag deal={pk.deal} className="relative" />}
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white ring-1 ring-white/30 backdrop-blur-md"><Flags codes={PKG_FLAGS[pk.id]} size={12} />{card.badge[lang]}</span>
            </div>
            <h3 id="pkg-title" className="mt-3 text-3xl font-extrabold tracking-tight sm:text-5xl short:text-4xl">{card.n[lang]}</h3>
            <p className="mt-2 line-clamp-2 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">{d.intro[lang]}</p>
          </div>
        </div>

        {/* Body */}
        <div ref={scroller} className="overflow-y-auto overscroll-contain [scrollbar-width:thin]">
          {/* Key facts: stat tiles */}
          <dl className={`grid grid-cols-2 gap-2.5 px-4 pt-4 sm:gap-3 sm:px-8 sm:pt-6 ${facts.length === 4 ? "lg:grid-cols-4" : "md:grid-cols-3"}`}>
            {facts.map(({ Icon, label, value }, i) => (
              <div key={i} className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-[0_8px_24px_-16px_rgba(5,17,39,.35)] ring-1 ring-sand-300/70 sm:p-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#F3E6C9] to-[#E6CF9F] text-gold-deep"><Icon size={18} /></span>
                <div className="min-w-0">
                  <dt className="text-[11.5px] font-semibold text-ink-soft">{label}</dt>
                  <dd className="mt-0.5 text-[13.5px] font-extrabold leading-snug sm:text-sm">{value}</dd>
                </div>
              </div>
            ))}
          </dl>

          <div key={pk.id} className="fade-in grid gap-5 p-4 sm:p-8 lg:grid-cols-[1fr_360px] lg:items-start lg:gap-6">
            <div className="space-y-5">
              {/* Included */}
              <section className="rounded-3xl bg-white p-5 ring-1 ring-sand-300/70 sm:p-6">
                <h4 className="flex items-center gap-2.5 text-lg font-extrabold">
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-[#22A06B]/10 text-[#22A06B]"><Check size={17} strokeWidth={2.5} /></span>{t.pkInc[lang]}
                </h4>
                <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {d.inc.map((x, i) => (
                    <li key={i} className="flex items-start gap-2.5 rounded-xl bg-[#22A06B]/[.06] px-3.5 py-3">
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#22A06B] text-white"><Check size={12} strokeWidth={3} /></span>
                      <span className="text-[14.5px] font-bold leading-snug">{x[lang]}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Optional experiences: top 4 */}
              <section className="rounded-3xl bg-white p-5 ring-1 ring-sand-300/70 sm:p-6">
                <h4 className="flex items-center gap-2.5 text-lg font-extrabold">
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-[#D7B576]/20 text-gold-deep"><Sparkles size={16} /></span>{t.pkPlan[lang]}
                </h4>
                <p className="mt-1 text-[13px] text-ink-soft">{t.pkNote[lang]}</p>
                <ol className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {d.ideas.slice(0, 6).map((x, i) => (
                    <li key={i} className="flex items-center gap-3 rounded-xl px-3.5 py-3 ring-1 ring-sand-300/70 transition hover:ring-gold">
                      <span className="font-brand text-xl font-light tabular-nums text-gold-deep" dir="ltr">0{i + 1}</span>
                      <span className="text-[14.5px] font-bold leading-snug">{x[lang]}</span>
                    </li>
                  ))}
                </ol>
              </section>
              {/* Not included */}
              <section className="rounded-3xl bg-white p-5 ring-1 ring-sand-300/70 sm:p-6">
                <h4 className="flex items-center gap-2.5 text-lg font-extrabold">
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-ink/[.06] text-ink-soft"><Minus size={16} strokeWidth={2.5} /></span>{t.pkExc[lang]}
                </h4>
                <ul className="mt-3">
                  {d.exc.map((x, i) => (
                    <li key={i} className="flex items-center gap-2.5 border-b border-dashed border-sand-300 py-3 text-sm font-semibold text-ink-soft last:border-0">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-ink-soft/40" />{x[lang]}
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            {/* Side panel: stays in view while the content scrolls */}
            <aside className="space-y-4 lg:sticky lg:top-[5px]">
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#16295A] to-[#051127] p-5 text-white shadow-[0_24px_60px_-30px_rgba(5,17,39,.8)] sm:p-6">
                <span aria-hidden className="absolute -end-10 -top-10 h-32 w-32 rounded-full bg-[#D7B576]/20 blur-2xl" />
                <p className="relative flex items-center gap-2 text-lg font-extrabold text-[#D7B576]"><Tag size={18} />{t.pkPrice[lang]}</p>
                <p className="relative mt-1.5 text-sm leading-relaxed text-white/75">{t.pkPriceL[lang]}</p>

                {/* How it works */}
                <p className="relative mt-5 text-xs font-bold uppercase tracking-wide text-white/50">{L.how[lang]}</p>
                <ol className="relative mt-3 space-y-3">
                  {L.steps.map((s, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white/10 text-xs font-extrabold text-[#D7B576] ring-1 ring-white/20" dir="ltr">{i + 1}</span>
                      <span className="pt-0.5 text-[13.5px] font-semibold leading-snug text-white/90">{s[lang]}</span>
                    </li>
                  ))}
                </ol>

                {WHATSAPP && (
                  <a href={wa} target="_blank" rel="noopener noreferrer"
                    className="relative mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-white/10 px-5 py-3 text-sm font-bold text-white ring-1 ring-white/25 transition hover:bg-[#25D366] hover:ring-[#25D366]">
                    <MessageCircle size={17} />{L.wa[lang]}
                  </a>
                )}
              </div>
              <p className="flex items-center justify-center gap-2 text-[12.5px] font-semibold text-ink-soft">
                <Clock size={14} className="text-gold-deep" />{L.reply[lang]}
              </p>
            </aside>
          </div>
        </div>

        {/* CTA */}
        <div className="flex shrink-0 items-center gap-2 border-t border-sand-300/70 bg-white/90 p-4 pb-[max(env(safe-area-inset-bottom),16px)] backdrop-blur sm:justify-between sm:px-8">
          {/* name + nights summary: only with room for it (desktop); on tablets it squeezed into a narrow column */}
          <div className="hidden min-w-0 lg:block">
            <p className="truncate text-sm font-extrabold">{card.n[lang]}</p>
            <p className="text-[12.5px] text-ink-soft">{pk.nights} {t.pkNights[lang]} · {t.pkPrice[lang]}</p>
          </div>
          {/* Package counter + desktop prev/next, so you can browse without closing */}
          <div className="hidden items-center gap-2 sm:flex lg:ms-auto lg:me-3">
            {[{ go: onPrev, I: PrevI, l: t.prev[lang] }].map(({ go, I, l }) => (
              <button key={l} type="button" onClick={go} disabled={!go} aria-label={l} className="grid h-10 w-10 place-items-center rounded-full ring-1 ring-sand-300 transition hover:ring-gold disabled:opacity-30"><I size={18} /></button>
            ))}
            <span className="min-w-[64px] text-center text-sm font-extrabold tabular-nums text-ink" dir="ltr">{pad(idx + 1)} <span className="text-ink-soft">/ {pad(PACKAGES.length)}</span></span>
            {[{ go: onNext, I: NextI, l: t.next[lang] }].map(({ go, I, l }) => (
              <button key={l} type="button" onClick={go} disabled={!go} aria-label={l} className="grid h-10 w-10 place-items-center rounded-full ring-1 ring-sand-300 transition hover:ring-gold disabled:opacity-30"><I size={18} /></button>
            ))}
          </div>
          {WHATSAPP && (
            <a href={wa} target="_blank" rel="noopener noreferrer" aria-label={L.wa[lang]}
              className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#25D366] text-white shadow-soft transition hover:-translate-y-0.5 lg:hidden"><MessageCircle size={20} /></a>
          )}
          <button type="button" onClick={quote}
            className="group flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D7B576] to-[#C2935F] px-5 py-3.5 font-extrabold text-ink shadow-[0_12px_30px_-12px_rgba(194,147,95,.9)] transition hover:-translate-y-0.5 hover:brightness-105 sm:flex-none sm:px-8">
            <span className="whitespace-nowrap">{t.pkQuote[lang]}</span>
            <Arrow size={18} className="transition group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
          </button>
          {[{ go: onPrev, I: PrevI, l: t.prev[lang] }, { go: onNext, I: NextI, l: t.next[lang] }].map(({ go, I, l }) => (
            <button key={l} type="button" onClick={go} disabled={!go} aria-label={l} className="grid h-12 w-12 shrink-0 place-items-center rounded-full ring-1 ring-sand-300 disabled:opacity-30 sm:hidden"><I size={20} /></button>
          ))}
        </div>
      </div>
    </div>,
    document.body,
  );
}
