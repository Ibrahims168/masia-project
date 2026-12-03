"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Phone, Mail as MailIcon } from "lucide-react";
import { ArrowUpLeft, ArrowUpRight, ArrowLeft, ArrowRight, Plus, Instagram, ChevronDown, Sun, CloudSun, CloudRain, Heart, Hotel, Check, BadgeCheck, MapPinned, Package, PlaneTakeoff, MessageCircle, Facebook, X, Star, MapPin, Info as InfoIcon, CalendarDays, Wallet, Clock, PlaneLanding, Bus, Lightbulb, ChevronLeft, ChevronRight, HeartHandshake, PartyPopper, Users, Backpack, Plug, Languages, HandCoins, Quote, Sparkles } from "lucide-react";
import { t, p, type Lang } from "@/lib/i18n";
import { WHATSAPP, FORM_ENDPOINT, SOCIAL, PHONE, EMAIL } from "@/lib/config";
import { NAV } from "@/lib/reviews";
import { TRAVEL, tr as trT, GOOD, goodUi } from "@/lib/travel";
import { legalUi } from "@/lib/legal";
import { STR as LEAD_LABELS } from "@/lib/lead-email";
import { useLang } from "@/lib/lang";
import { useDragToClose } from "@/lib/useDragToClose";
import { planTrip } from "@/lib/plan";
import { DEST_FLAGS } from "@/lib/flags";
import { Flags } from "@/components/visa-shared";
import { Mark, Wordmark } from "@/components/Top";
import { LocalTimes, useNow, timeIn, ZONES } from "@/components/LocalTime";
import { Carousel, EASE, GLIDE_MS, mod } from "@/components/Carousel";
import baseCredits from "@/lib/photo-credits.json";
import sightCredits from "@/lib/sight-credits.json";
const credits = [...baseCredits, ...(sightCredits as typeof baseCredits)];


export function Head({ tag, h, l, className = "mb-8 sm:mb-10" }: { tag: string; h: string; l?: string; className?: string }) {
  return (
    <div data-reveal className={`mx-auto max-w-2xl text-center sm:mx-0 sm:text-start ${className}`}>
      <span className="inline-block rounded-full bg-ink px-4 py-1.5 text-xs font-semibold text-sand-50">{tag}</span>
      <h2 className="mt-4 text-3xl font-extrabold leading-tight sm:text-5xl short:text-4xl">{h}</h2>
      {l && <p className="mt-3 text-lg text-ink-soft short:mt-2 short:text-base">{l}</p>}
    </div>
  );
}
const wrap = "mx-auto max-w-7xl px-4 sm:px-6";

type Dest = (typeof t.dest)[number];

// Pop-up guide for one destination: bottom sheet on phones, centred window on larger screens.
// Currency symbol from the English currency name.
const CUR_SYM: Record<string, string> = { EUR: "€", THB: "฿", JPY: "¥", VND: "₫", CZK: "Kč", CHF: "₣", MVR: "Rf", LKR: "Rs", HUF: "Ft" };
const curSymbol = (en: string) => CUR_SYM[en.match(/(([A-Z]{3}))/)?.[1] ?? ""] ?? "";

function DestModal({ d, lang, onClose, onPrev, onNext }: { d: Dest; lang: Lang; onClose: () => void; onPrev?: () => void; onNext?: () => void }) {
  const dialog = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const bodyScroll = useRef<HTMLDivElement>(null);
  // phones (bottom sheet): pull down from the top to close
  useDragToClose(panel, onClose, { scroller: bodyScroll, media: "(max-width: 639px)" });
  const now = useNow();
  const Arrow = lang === "en" ? ArrowRight : ArrowLeft;
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      const fwd = lang === "en" ? "ArrowRight" : "ArrowLeft", back = lang === "en" ? "ArrowLeft" : "ArrowRight";
      if (e.key === fwd) onNext?.();
      if (e.key === back) onPrev?.();
    };
    document.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prev; document.removeEventListener("keydown", onKey); };
  }, [onClose, onNext, onPrev, lang]);

  function plan() {
    onClose();
    window.dispatchEvent(new CustomEvent("tv-prefill", { detail: { msg: d.n[lang], dest: d.form } }));
    setTimeout(() => planTrip(`${d.n[lang]}, ${d.c[lang]}`), 50); // up to the search form, destination filled in
  }

  const tr = TRAVEL[d.k];
  const facts = [
    { Icon: CalendarDays, label: t.bestTime[lang], value: d.b[lang] },
    { Icon: Clock, label: t.ltLocal[lang], value: now ? `${timeIn(now, ZONES[d.k]).text} · ${d.tz}` : d.tz, ltr: true },
    { Icon: Wallet, label: t.planCurrency[lang], value: d.cur[lang], sym: curSymbol(d.cur.en) },
    ...(tr ? [{ Icon: PlaneTakeoff, label: trT.flightTitle[lang], value: `${trT.direct[tr.direct][lang]} · ~${tr.hours} ${trT.hours[lang]}` }] : []),
  ];
  const info = [
    { Icon: PlaneLanding, label: t.dmAirport[lang], value: d.airport, ltr: true },
    { Icon: Bus, label: t.dmAround[lang], value: d.around[lang] },
  ];
  const good = GOOD[d.k];
  const costs = tr ? [
    { l: trT.meal[lang], v: tr.meal }, { l: trT.taxi[lang], v: tr.taxi },
  ] : [];

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6" role="dialog" aria-modal="true" ref={dialog} tabIndex={-1} style={{ outline: "none" }} aria-labelledby="dest-title">
      <div className="fade-in absolute inset-0 bg-[#051127]/75 backdrop-blur-sm" onClick={onClose} />
      {/* Previous / next destination, outside the box */}
      {[{ go: onPrev, I: lang === "en" ? ChevronLeft : ChevronRight, side: "start-3 lg:start-6", l: "Previous" }, { go: onNext, I: lang === "en" ? ChevronRight : ChevronLeft, side: "end-3 lg:end-6", l: "Next" }].map(({ go, I, side, l }) => go && (
        <button key={l} type="button" onClick={go} aria-label={l}
          className={`absolute top-1/2 z-10 hidden h-14 w-14 -translate-y-1/2 place-items-center rounded-full bg-white/95 text-ink shadow-card transition hover:scale-105 hover:bg-gold sm:grid ${side}`}>
          <I size={26} />
        </button>
      ))}
      <div ref={panel} className="sheet-in relative flex max-h-[92vh] w-full flex-col overflow-hidden rounded-t-[1.75rem] bg-white shadow-card [will-change:transform] sm:mx-20 sm:max-w-5xl sm:rounded-[1.75rem]">
        {/* Banner */}
        <div className="relative h-48 shrink-0 sm:h-60">
          <Image key={d.k} src={`/img/${d.img}.jpg`} alt={d.n[lang]} fill sizes="(max-width:640px) 100vw, 1024px" className="fade-in object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#051127]/90 via-[#051127]/25 to-transparent" />
          <span className="absolute left-1/2 top-2.5 h-1.5 w-12 -translate-x-1/2 rounded-full bg-white/70 sm:hidden" />
          {/* X on tablet/desktop only (phones swipe down to close) */}
          <button type="button" onClick={onClose} aria-label="Close"
            className="absolute end-4 top-4 z-20 hidden h-10 w-10 place-items-center rounded-full bg-white/90 text-ink shadow-soft transition hover:rotate-90 hover:bg-white sm:grid">
            <X size={20} />
          </button>
          <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-8">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink"><Flags codes={DEST_FLAGS[d.k]} size={12} />{d.c[lang]}</span>
            <h3 id="dest-title" className="mt-2 text-3xl font-extrabold sm:text-5xl">{d.n[lang]}</h3>
            <p className="mt-1.5 max-w-2xl text-sm text-white/85 sm:text-base">{d.d[lang]}</p>
          </div>
        </div>

        {/* Body */}
        <div ref={bodyScroll} className="overflow-y-auto overscroll-contain [scrollbar-width:thin]">
          {/* Key facts */}
          <dl className="grid grid-cols-2 border-b border-sand-300 sm:grid-cols-4">
            {facts.map((f, i) => { const { Icon, label, value, ltr } = f as typeof f & { ltr?: boolean }; return (
              <div key={i} className={`p-4 sm:p-5 ${i % 2 ? "border-s border-sand-300" : ""} ${i > 1 ? "border-t border-sand-300 sm:border-t-0" : ""} ${i === 2 ? "sm:border-s" : ""}`}>
                <dt className="flex items-center gap-1.5 text-[12px] font-semibold text-ink-soft"><Icon size={15} className="text-gold-deep" />{label}</dt>
                <dd className="mt-1 flex items-center gap-2 text-sm font-extrabold leading-snug sm:text-[15px]" dir={ltr ? "ltr" : undefined} style={ltr ? { justifyContent: lang === "en" ? "flex-start" : "flex-end" } : undefined}>
                  {"sym" in f && f.sym && <span className="grid h-7 min-w-7 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#D7B576] to-[#C2935F] px-1.5 text-[13px] font-extrabold text-ink">{f.sym}</span>}{value}
                </dd>
              </div>
            ); })}
          </dl>

          <div key={d.k} className="fade-in grid gap-6 p-5 sm:p-8 lg:grid-cols-[1.25fr_1fr] lg:gap-10">
            <div className="space-y-7">
              {/* Places to visit: top 4 */}
              <div>
                <h4 className="flex items-center gap-2 text-lg font-extrabold"><MapPin size={19} className="text-gold-deep" />{t.dmSights[lang]}</h4>
                <ol className="mt-3 grid gap-x-6 sm:grid-cols-2">
                  {d.sights.slice(0, 4).map((x, i) => (
                    <li key={i} className="flex items-center gap-3 border-b border-sand-200 py-3.5">
                      <span className="font-brand text-2xl font-light tabular-nums text-gold-deep" dir="ltr">0{i + 1}</span>
                      <span className="text-[15px] font-bold leading-snug">{x[lang]}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Good to know */}
              {good && (
                <div>
                  <h4 className="flex items-center gap-2 text-lg font-extrabold"><Lightbulb size={19} className="text-gold-deep" />{goodUi.title[lang]}</h4>
                  <dl className="mt-4 grid gap-2.5 sm:grid-cols-3">
                    <div className="rounded-2xl bg-sand-50 p-3.5 ring-1 ring-sand-200">
                      <dt className="flex items-center gap-1.5 text-xs font-bold text-ink-soft"><Plug size={14} className="text-gold-deep" />{goodUi.plug[lang]}</dt>
                      <dd className="mt-1 text-sm font-extrabold" dir="ltr" style={{ textAlign: lang === "en" ? "left" : "right" }}>{good.plug}</dd>
                      <dd className={`mt-1.5 inline-block rounded-full px-2 py-0.5 text-[11px] font-bold ${good.adapter ? "bg-[#FDECEA] text-[#B42318]" : "bg-[#E3F4EC] text-[#11663F]"}`}>{good.adapter ? goodUi.adapterYes[lang] : goodUi.adapterNo[lang]}</dd>
                    </div>
                    <div className="rounded-2xl bg-sand-50 p-3.5 ring-1 ring-sand-200">
                      <dt className="flex items-center gap-1.5 text-xs font-bold text-ink-soft"><Languages size={14} className="text-gold-deep" />{goodUi.lang[lang]}</dt>
                      <dd className="mt-1 text-sm font-bold leading-snug">{good.lang[lang]}</dd>
                    </div>
                    <div className="rounded-2xl bg-sand-50 p-3.5 ring-1 ring-sand-200">
                      <dt className="flex items-center gap-1.5 text-xs font-bold text-ink-soft"><HandCoins size={14} className="text-gold-deep" />{goodUi.tip[lang]}</dt>
                      <dd className="mt-1 text-sm font-bold leading-snug">{good.tip[lang]}</dd>
                    </div>
                  </dl>
                </div>
              )}
            </div>

            {/* Practical info */}
            <div className="space-y-4">
              <div>
                <h4 className="flex items-center gap-2 text-lg font-extrabold"><InfoIcon size={19} className="text-gold-deep" />{t.dmInfo[lang]}</h4>
                <dl className="mt-4 divide-y divide-sand-200 rounded-2xl ring-1 ring-sand-300">
                  {info.map(({ Icon, label, value, ltr }, i) => (
                    <div key={i} className="flex gap-3 p-3.5">
                      <Icon size={18} className="mt-0.5 shrink-0 text-gold-deep" />
                      <div>
                        <dt className="text-xs font-bold text-ink-soft">{label}</dt>
                        <dd className="mt-0.5 text-sm font-semibold" dir={ltr ? "ltr" : undefined}>{value}</dd>
                      </div>
                    </div>
                  ))}
                </dl>
              </div>
              {costs.length > 0 && (
                <div className="rounded-2xl bg-sand-50 p-4 ring-1 ring-sand-200">
                  <p className="text-xs font-bold text-ink-soft">{trT.costTitle[lang]}</p>
                  <ul className="mt-2 grid grid-cols-2 gap-2 text-center">
                    {costs.map((c) => (
                      <li key={c.l} className="rounded-xl bg-white px-1.5 py-2.5 ring-1 ring-sand-200">
                        <p className="truncate text-[11px] text-ink-soft">{c.l}</p>
                        <p className="text-base font-extrabold" dir="ltr">{c.v === "—" ? "—" : `₪${c.v}`}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <p className="flex gap-2.5 rounded-2xl bg-[#FDF3DC] p-3.5 text-sm leading-relaxed text-[#6B4708]">
                <Lightbulb size={17} className="mt-0.5 shrink-0" /><span><b>{t.dmTip[lang]}: </b>{d.tip[lang]}</span>
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="flex shrink-0 gap-2 border-t border-sand-300 bg-white p-4 pb-[max(env(safe-area-inset-bottom),16px)] sm:justify-end sm:px-8">
          {[{ go: onPrev, I: lang === "en" ? ChevronLeft : ChevronRight, l: "Previous" }, { go: onNext, I: lang === "en" ? ChevronRight : ChevronLeft, l: "Next" }].map(({ go, I, l }) => (
            <button key={l} type="button" onClick={go} disabled={!go} aria-label={l} className="grid h-12 w-12 shrink-0 place-items-center rounded-xl ring-1 ring-sand-300 disabled:opacity-30 sm:hidden"><I size={20} /></button>
          ))}
          <button type="button" onClick={plan}
            className="order-first flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#D7B576] to-[#C2935F] px-5 py-3.5 font-extrabold text-ink shadow-soft transition hover:brightness-105 sm:order-none sm:flex-none sm:px-8">
            <span className="whitespace-nowrap">{t.plan[lang]}<span className="hidden sm:inline"> · {d.n[lang]}</span></span><Arrow size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}

// Destinations: Europe / Asia switch + infinite carousel (shared with Packages, see components/Carousel.tsx).
export function Destinations() {
  const { lang } = useLang();
  const rtl = lang !== "en";
  const Arr = rtl ? ArrowUpLeft : ArrowUpRight;
  const [region, setRegion] = useState<"asia" | "europe">("europe");
  const [sel, setSel] = useState<Dest | null>(null);
  const list = t.dest.filter((d) => d.r === region);
  const N = list.length;

  return (
    <section id="destinations" className="pt-16 sm:pt-24 short:pt-14">
      <div className={`${wrap} mb-8 flex flex-col gap-5 lg:mb-10 short:mb-4 lg:flex-row lg:items-end lg:justify-between lg:gap-10`}>
        <Head tag={t.destTag[lang]} h={t.destH[lang]} l={t.destBest[lang]} className="" />
        <div className="flex flex-col items-center gap-3 sm:items-start lg:items-end">
          <div data-reveal role="tablist" className="inline-flex rounded-full border border-sand-300 bg-white p-1 shadow-soft">
            {(["europe", "asia"] as const).map((r) => (
              <button key={r} type="button" role="tab" aria-selected={region === r} onClick={() => setRegion(r)}
                className={`rounded-full px-6 py-2 text-sm font-bold transition ${region === r ? "bg-[#0B1A3D] text-white shadow-soft" : "text-ink-soft hover:text-ink"}`}>
                {t.regions[r][lang]}
              </button>
            ))}
          </div>
          <LocalTimes region={region} />
        </div>
      </div>

      <Carousel items={list} keyOf={(d) => d.k} nameOf={(d) => d.n[lang]} label={t.destTag[lang]} resetKey={region} paused={!!sel} onOpen={setSel}
        render={(d, on) => (
          <>
            <Image src={`/img/${d.img}.jpg`} alt="" fill draggable={false} sizes="(max-width:640px) 80vw, (max-width:1024px) 42vw, 400px"
              className="pointer-events-none object-cover"
              style={{ transform: `scale(${on ? 1.02 : 1.15})`, transition: `transform 1400ms ${EASE}` }} />
            <div className="absolute inset-0 bg-gradient-to-t from-[#051127]/90 via-[#051127]/20 to-transparent" />
            <div className="absolute inset-0 bg-[#051127]" style={{ opacity: on ? 0 : 0.35, transition: `opacity ${GLIDE_MS}ms ${EASE}` }} />
            <span className="absolute start-5 top-5 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink backdrop-blur"
              style={{ opacity: on ? 1 : 0, transform: `translateY(${on ? 0 : -8}px)`, transition: `all 600ms ${EASE} ${on ? 250 : 0}ms` }}><Flags codes={DEST_FLAGS[d.k]} size={12} />{d.c[lang]}</span>
            <div className="absolute inset-x-0 bottom-0 p-6 text-white lg:p-5">
              <h3 className="text-3xl font-extrabold leading-tight sm:text-4xl lg:text-[1.7rem]">{d.n[lang]}</h3>
              <div className="grid" style={{ gridTemplateRows: on ? "1fr" : "0fr", opacity: on ? 1 : 0, transition: `grid-template-rows 700ms ${EASE}, opacity 500ms ${EASE} ${on ? 300 : 0}ms` }}>
                <div className="overflow-hidden">
                  <p className="mt-2 line-clamp-2 max-w-md text-sm leading-relaxed text-white/85">{d.d[lang]}</p>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-gold px-3 py-1 text-xs font-bold text-ink">{t.bestTime[lang]}: {d.b[lang]}</span>
                    <span className="flex items-center gap-1.5 rounded-full bg-white py-1.5 pe-1.5 ps-3.5 text-[13px] font-bold text-ink transition group-hover:bg-gold">
                      {t.dmOpen[lang]}<span className="grid h-7 w-7 place-items-center rounded-full bg-ink/10 transition duration-300 group-hover:rotate-45"><Arr size={15} /></span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </>
        )} />

      {sel && (() => {
        const i = list.findIndex((x) => x.k === sel.k);
        return <DestModal d={sel} lang={lang} onClose={() => setSel(null)}
          onPrev={() => setSel(list[mod(i - 1, N)])} onNext={() => setSel(list[mod(i + 1, N)])} />;
      })()}
    </section>
  );
}

const ttIcons = { honeymoon: Heart, couples: HeartHandshake, friends: PartyPopper, groups: Users, solo: Backpack } as const;
// Big background photo for each trip type (destination photos already on the site).
const ttBg = { honeymoon: "maldives", couples: "eu/santorini", friends: "krabi", groups: "eu/venice", solo: "eu/swiss" } as const;

export function Services() {
  const { lang } = useLang();
  const [cur, setCur] = useState(0);
  const Arrow = lang === "en" ? ArrowRight : ArrowLeft;
  const x = t.tt[cur];
  const romantic = x.k === "honeymoon" || x.k === "couples";
  const accent = romantic ? "#E8799F" : "#C2935F";
  const plan = () => window.dispatchEvent(new CustomEvent("tv-prefill", { detail: { msg: `${x.h[lang]} · ${t.ttCta[lang]}`, dest: "" } }));

  return (
    <section id="services" className={`${wrap} pt-16 sm:pt-24`}>
      <Head tag={t.ttTag[lang]} h={t.ttH[lang]} l={t.ttL[lang]} className="mb-6 sm:mb-8 [&>p]:hidden sm:[&>p]:block" />

      {/* Trip-type picker: clean icon tabs, no photos */}
      <div data-reveal role="tablist" className="grid grid-cols-5 gap-1 rounded-2xl bg-white p-1.5 shadow-soft ring-1 ring-sand-300 sm:gap-1.5">
        {t.tt.map((o, i) => {
          const Icon = ttIcons[o.k as keyof typeof ttIcons];
          const on = i === cur;
          return (
            <button key={o.k} type="button" role="tab" aria-selected={on} onClick={() => setCur(i)}
              className={`flex flex-col items-center justify-center gap-1 rounded-xl px-1 py-2.5 text-[12px] font-bold transition duration-300 sm:flex-row sm:gap-2 sm:py-3 sm:text-[15px] ${on ? "bg-[#0B1A3D] text-white shadow-soft" : "text-ink-soft hover:bg-sand-50 hover:text-ink"}`}>
              <Icon size={18} style={{ color: on ? accent : undefined }} className={on ? "" : "text-gold-deep"} />{o.t[lang]}
            </button>
          );
        })}
      </div>

      {/* Selected trip */}
      <div key={x.k} data-reveal className="fade-up mt-4 grid overflow-hidden rounded-[1.75rem] bg-white shadow-card ring-1 ring-sand-300 sm:mt-5 lg:grid-cols-[1fr_1.15fr]">
        {/* Photo with the title + description on it (saves a whole block of height on phones) */}
        <div className="relative flex h-60 flex-col justify-end overflow-hidden sm:h-72 lg:h-auto lg:min-h-[440px]">
          <Image src={`/img/travel/${x.img}.jpg`} alt="" fill sizes="(max-width:1024px) 100vw, 520px" className="ken-burns object-cover" />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#061028] via-[#061028]/60 to-transparent" />
          <span className="absolute end-3 top-3 rounded-full bg-black/35 px-2.5 py-1 text-[11px] font-bold text-white/90 ring-1 ring-white/20 backdrop-blur-md" dir="ltr">
            {cur + 1} / {t.tt.length}
          </span>
          <div className="relative p-4 text-white sm:p-7">
            {(() => { const Icon = ttIcons[x.k as keyof typeof ttIcons]; return (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[12px] font-bold ring-1 ring-white/25 backdrop-blur-md">
                <Icon size={14} style={{ color: accent }} />{x.t[lang]}
              </span>
            ); })()}
            <h3 className="mt-2 text-[1.7rem] font-extrabold leading-tight drop-shadow-[0_2px_10px_rgba(0,0,0,.5)] sm:text-4xl">{x.h[lang]}</h3>
            <p className="mt-1.5 max-w-md text-[14px] leading-relaxed text-white/85 sm:text-base">{x.d[lang]}</p>
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-col p-4 sm:p-8">
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[.16em] text-ink-soft">
            <span aria-hidden className="h-3.5 w-1 rounded-full" style={{ background: accent }} />{t.ttWe[lang]}
          </p>
          {/* 2 columns even on phones: short chips, so all 6 fit without scrolling */}
          <ul className="mt-3 grid grid-cols-2 gap-2">
            {x.pts.map((pt, i) => (
              <li key={i} className="flex items-start gap-2 rounded-xl bg-sand-50 p-2.5 text-[13px] font-semibold leading-snug ring-1 ring-sand-200 sm:p-3 sm:text-sm">
                <span className="mt-px grid size-4 shrink-0 place-items-center rounded-full sm:size-5" style={{ background: `${accent}22` }}>
                  <Check size={11} strokeWidth={3.5} style={{ color: accent }} />
                </span>
                {pt[lang]}
              </li>
            ))}
          </ul>

          {/* the pitch: two sentences on what this trip type gets, in a soft accent-tinted card with vibe tags */}
          <div className="relative mt-4 overflow-hidden rounded-2xl p-4 ring-1 sm:mt-5 sm:p-5"
            style={{ background: `linear-gradient(135deg, ${accent}1f, ${accent}08 55%, transparent)`, ["--tw-ring-color" as string]: `${accent}40` }}>
            <Quote aria-hidden size={64} strokeWidth={1.2} className="pointer-events-none absolute -end-2 -top-2 rotate-180 opacity-[.12]" style={{ color: accent }} />
            <p className="flex items-center gap-1.5 text-[12px] font-extrabold" style={{ color: accent }}>
              <Sparkles size={14} />{t.ttPitch[lang]}
            </p>
            <p className="relative mt-2 text-[14.5px] font-medium leading-relaxed text-ink sm:text-[15.5px]">{x.pitch[lang]}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {x.tags.map((tg, i) => (
                <span key={i} className="rounded-full bg-white px-2.5 py-1 text-[12px] font-bold text-ink shadow-[0_4px_12px_-8px_rgba(5,17,39,.4)] ring-1 ring-sand-200">
                  <span style={{ color: accent }}>#</span>{tg[lang]}
                </span>
              ))}
            </div>
          </div>

          <a href="#plan-search" onClick={plan}
            className={`mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 font-extrabold shadow-soft transition hover:-translate-y-0.5 hover:brightness-105 sm:mt-6 lg:mt-auto ${romantic ? "bg-gradient-to-r from-[#F4A6C0] to-[#E8799F] text-[#3a0f22]" : "bg-gradient-to-r from-[#D7B576] to-[#C2935F] text-ink"}`}>
            {t.ttCta[lang]} · {x.t[lang]}<Arrow size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}

export function WhyUs() {
  const { lang } = useLang();
  const Arrow = lang === "en" ? ArrowRight : ArrowLeft;
  return (
    <section className={`${wrap} pt-16 sm:pt-24`}>
      {/* Why us */}
      <div data-reveal className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#16295A] via-[#0B1A3D] to-[#051127] p-6 text-white shadow-card sm:p-8">
        <div className="pointer-events-none absolute -start-20 -top-24 h-72 w-72 rounded-full bg-[#D7B576]/15 blur-3xl" />
        <div className="relative grid gap-6 lg:grid-cols-[1fr_2fr] lg:items-center">
          <div>
            <span className="text-xs font-bold uppercase tracking-[.2em] text-[#D7B576]">{t.whyTag[lang]}</span>
            <h3 className="mt-2 text-2xl font-extrabold leading-tight sm:text-3xl">{t.whyH[lang]}</h3>
            <a href="#plan-search" className="mt-5 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#D7B576] to-[#C2935F] px-5 py-3 text-sm font-extrabold text-ink shadow-soft transition hover:-translate-y-0.5 hover:brightness-105">
              {t.plan[lang]}<Arrow size={16} />
            </a>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {t.why.map((w, i) => (
              <div key={i} className="flex gap-3 rounded-2xl border border-white/10 bg-white/[.06] p-4 transition hover:bg-white/10 sm:block sm:p-5">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#D7B576]/15 text-[#D7B576]"><BadgeCheck size={20} /></span>
                <div>
                  <h4 className="font-bold sm:mt-3">{w.t[lang]}</h4>
                  <p className="mt-1 text-[13px] leading-relaxed text-white/70">{w.d[lang]}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

type Season = keyof typeof t.season;
const seasonStyle: Record<Season, { bar: string; chip: string; Icon: React.ElementType }> = {
  b: { bar: "h-full bg-gradient-to-t from-[#C2935F] to-[#D7B576]", chip: "bg-[#D7B576] text-ink", Icon: Sun },
  g: { bar: "h-2/3 bg-gradient-to-t from-[#3E9C8F] to-[#7CC4B6]", chip: "bg-[#7CC4B6] text-ink", Icon: CloudSun },
  l: { bar: "h-1/3 bg-sand-300", chip: "bg-sand-300 text-ink", Icon: CloudRain },
};

export function Info() {
  const { lang } = useLang();
  const [di, setDi] = useState(0);
  // null until mounted: the current month is only known in the browser.
  const [month, setMonth] = useState<number | null>(null);
  useEffect(() => setMonth(new Date().getMonth()), []);

  // Phones: months are one swipe row; keep the selected month centred in it.
  // Only the row scrolls (never the page), so this is a no-op on wider screens.
  const monthRow = useRef<HTMLDivElement>(null);
  const firstCentre = useRef(true);
  useEffect(() => {
    const row = monthRow.current;
    const btn = month === null ? null : row?.children[month];
    if (!row || !btn) return;
    const r = row.getBoundingClientRect(), b = btn.getBoundingClientRect();
    row.scrollBy({ left: b.left - r.left - (r.width - b.width) / 2, behavior: firstCentre.current ? "auto" : "smooth" });
    firstCentre.current = false;
  }, [month]);

  const d = t.planner[di];
  const m = month ?? 0;
  const season = d.seasons[m] as Season;
  const { Icon } = seasonStyle[season];
  const Arrow = lang === "en" ? ArrowRight : ArrowLeft;
  const facts = [
    { label: t.planBest[lang], value: d.best[lang] },
    { label: t.planCurrency[lang], value: d.cur[lang] },
    { label: t.planTz[lang], value: d.tz, ltr: true },
  ];

  function plan() {
    window.dispatchEvent(new CustomEvent("tv-prefill", { detail: { msg: `${d.n[lang]} · ${t.monthL[m][lang]}`, dest: d.form } }));
    planTrip(d.n[lang]); // up to the search form, destination filled in
  }

  return (
    <section id="info" className={`${wrap} pt-16 sm:pt-24`}>
      <Head tag={t.planTag[lang]} h={t.planH[lang]} l={t.planL[lang]} />
      <div data-reveal className="grid overflow-hidden rounded-[2rem] border border-sand-300 bg-white shadow-card lg:grid-cols-[1.05fr_1fr]">
        {/* Photo panel */}
        <div className="relative min-h-[340px] min-w-0 overflow-hidden lg:min-h-[560px]">
          {t.planner.map((x, i) => (
            <Image key={x.k} src={`/img/${x.img}.jpg`} alt={x.n[lang]} fill sizes="(max-width:1024px) 100vw, 50vw"
              className={`object-cover transition-[opacity,transform] duration-700 ${i === di ? "scale-100 opacity-100" : "scale-105 opacity-0"}`} />
          ))}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/10" />
          <div key={d.k} className="fade-up absolute inset-x-0 bottom-0 p-5 text-white sm:p-7">
            <div className="flex flex-wrap gap-1.5">
              {d.tags.map((tag, i) => <span key={i} className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold ring-1 ring-white/25 backdrop-blur">{tag[lang]}</span>)}
            </div>
            <h3 className="mt-3 text-4xl font-extrabold sm:text-5xl">{d.n[lang]}</h3>
            <dl className="mt-4 flex flex-wrap gap-2 text-[13px] sm:grid sm:grid-cols-3">
              {facts.map((f, i) => (
                <div key={i} className="rounded-2xl bg-white/10 px-3 py-2 ring-1 sm:p-3 ring-white/20 backdrop-blur-md">
                  <dt className="text-[11px] text-white/70">{f.label}</dt>
                  <dd className="mt-0.5 font-bold leading-snug" dir={f.ltr ? "ltr" : undefined}>{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Controls */}
        <div className="flex min-w-0 flex-col p-5 sm:p-7">
          <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0" role="tablist">
            {t.planner.map((x, i) => (
              <button key={x.k} type="button" role="tab" aria-selected={i === di} onClick={() => setDi(i)}
                className={`flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border py-1.5 pe-4 ps-1.5 text-sm font-bold transition ${i === di ? "border-gold bg-sand-100 text-ink shadow-soft" : "border-sand-300 text-ink-soft hover:border-gold/60 hover:text-ink"}`}>
                <span className="relative h-7 w-7 overflow-hidden rounded-full"><Image src={`/img/${x.img}.jpg`} alt="" fill sizes="28px" className="object-cover" /></span>
                {x.n[lang]}
              </button>
            ))}
          </div>

          <div ref={monthRow} className="no-scrollbar -mx-5 mt-6 flex snap-x gap-1.5 overflow-x-auto scroll-px-5 px-5 pb-1 sm:mx-0 sm:grid sm:grid-cols-6 sm:gap-2 sm:overflow-visible sm:px-0 sm:pb-0">
            {t.monthS.map((name, i) => {
              const s = d.seasons[i] as Season;
              const on = month === i;
              return (
                <button key={i} type="button" onClick={() => setMonth(i)} aria-pressed={on} aria-label={`${t.monthL[i][lang]}: ${t.season[s].t[lang]}`}
                  className={`flex w-[66px] shrink-0 snap-center flex-col items-center gap-1.5 rounded-2xl border p-2 transition sm:w-auto ${on ? "border-gold bg-sand-100 shadow-soft" : "border-transparent hover:bg-sand-50"}`}>
                  <span className="flex h-10 w-full items-end overflow-hidden rounded-lg bg-sand-50 sm:h-12">
                    <span className={`w-full rounded-lg transition-all duration-500 ${seasonStyle[s].bar}`} />
                  </span>
                  <span className={`whitespace-nowrap text-[12px] font-bold ${on ? "text-ink" : "text-ink-soft"}`}>{name[lang]}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[12px] text-ink-soft">
            {(Object.keys(seasonStyle) as Season[]).map((s) => (
              <span key={s} className="flex items-center gap-1.5"><span className={`h-2.5 w-2.5 rounded-full ${seasonStyle[s].chip}`} />{t.season[s].t[lang]}</span>
            ))}
          </div>

          <div key={`${d.k}-${m}`} className="fade-up mt-6 flex gap-4 rounded-2xl border border-sand-300 bg-sand-50 p-5">
            <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl ${seasonStyle[season].chip}`}><Icon size={24} /></span>
            <div>
              <p className="text-xs font-semibold text-ink-soft">{t.monthL[m][lang]} {t.planIn[lang]} {d.n[lang]}</p>
              <p className="text-lg font-extrabold">{t.season[season].t[lang]}</p>
              <p className="mt-0.5 text-sm leading-relaxed text-ink-soft">{t.season[season].d[lang]}</p>
            </div>
          </div>

          <button type="button" onClick={plan}
            className="mt-5 flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#D7B576] to-[#C2935F] px-6 py-3.5 font-extrabold text-ink shadow-soft transition hover:-translate-y-0.5 hover:shadow-card hover:brightness-105 active:translate-y-0 lg:mt-auto">
            {t.plan[lang]} · {d.n[lang]}{lang === "ar" ? "، " : ", "}{t.monthL[m][lang]}<Arrow size={18} />
          </button>
        </div>
      </div>

      <p className="mt-4 text-xs text-ink-soft">{t.infoNote[lang]}</p>
    </section>
  );
}

const howIcons = [MapPinned, Package, PlaneTakeoff];

export function How() {
  const { lang } = useLang();
  return (
    <section className={`${wrap} pt-16 sm:pt-24`}>
      <Head tag={t.howTag[lang]} h={t.howH[lang]} />
      <div className="relative">
        {/* dashed path linking the steps: vertical on phones, horizontal from md */}
        <div aria-hidden className="absolute bottom-8 start-8 top-8 border-s-2 border-dashed border-gold/40 md:hidden" />
        <div aria-hidden className="absolute inset-x-[17%] top-8 hidden border-t-2 border-dashed border-gold/40 md:block" />
        <ol className="relative grid gap-8 md:grid-cols-3 md:gap-6">
          {t.how.map((step, i) => {
            const Icon = howIcons[i];
            return (
              <li key={i} data-reveal style={{ "--d": `${i * 120}ms` } as React.CSSProperties} className="group flex gap-5 md:block md:px-4 md:text-center">
                <span className="relative grid h-16 w-16 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#D7B576] to-[#C2935F] text-ink shadow-card ring-8 ring-[#F8F6F1] transition duration-300 group-hover:scale-105 md:mx-auto">
                  <Icon size={26} />
                  <span className="absolute -end-1 -top-1 grid h-6 w-6 place-items-center rounded-full bg-ink text-[11px] font-bold text-sand-50">{i + 1}</span>
                </span>
                <div className="pt-2 md:mt-5 md:pt-0">
                  <h3 className="text-xl font-extrabold">{step.t[lang]}</h3>
                  <p className="mt-1 leading-relaxed text-ink-soft">{step.d[lang]}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

export function Faq() {
  const { lang } = useLang();
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className={`${wrap} pt-16 sm:pt-24`}>
      <div className="grid gap-5 sm:gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-12">
        <div className="flex flex-col items-center sm:items-start lg:sticky lg:top-28 lg:self-start">
          <Head tag={t.faqTag[lang]} h={t.faqH[lang]} l={t.faqL[lang]} className="sm:mb-10" />
          <a href="#contact" data-reveal className="-mt-2 hidden sm:inline-flex items-center gap-2 rounded-xl bg-ink px-5 py-3 text-sm font-bold text-sand-50 shadow-soft transition hover:-translate-y-0.5 hover:bg-gold hover:text-ink">
            <MessageCircle size={17} />{t.faqAsk[lang]}
          </a>
        </div>
        <div className="space-y-3">
          {t.faq.map((x, i) => {
            const on = open === i;
            return (
              <div key={i} data-reveal style={{ "--d": `${i * 60}ms` } as React.CSSProperties}
                className={`rounded-2xl border bg-white transition duration-300 ${on ? "border-gold/60 shadow-card" : "border-sand-300 shadow-soft hover:border-gold/40"}`}>
                <h3>
                  <button type="button" onClick={() => setOpen(on ? -1 : i)} aria-expanded={on} aria-controls={`faq-${i}`}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-start text-[17px] font-bold sm:px-6">
                    {x.q[lang]}
                    <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition duration-300 ${on ? "rotate-45 bg-gold text-ink" : "bg-sand-100 text-gold-deep"}`}><Plus size={18} /></span>
                  </button>
                </h3>
                <div id={`faq-${i}`} className={`grid transition-[grid-template-rows] duration-300 ease-out ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 leading-relaxed text-ink-soft sm:px-6">{x.a[lang]}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// Contact form: labels for the trip summary card.
const CT = {
  yours: p("Your trip", "رحلتك", "הטיול שלכם"),
  remove: p("Remove", "إزالة", "הסרה"),
  more: p("Anything else to add?", "هل تريد إضافة شيء؟", "רוצים להוסיף משהו?"),
  morePh: p("Special requests, children's ages, hotel wishes…", "طلبات خاصة، أعمار الأطفال، تفضيلات الفندق…", "בקשות מיוחדות, גילאי הילדים, העדפות למלון…"),
};
const TRIP_ROWS: { k: string; Icon: React.ElementType }[] = [
  { k: "dest", Icon: MapPin }, { k: "from", Icon: PlaneTakeoff }, { k: "pickup", Icon: MapPin }, { k: "drop", Icon: PlaneLanding },
  { k: "dates", Icon: CalendarDays }, { k: "time", Icon: Clock }, { k: "travellers", Icon: Users }, { k: "rooms", Icon: Hotel },
  { k: "bags", Icon: Backpack }, { k: "vehicle", Icon: Bus }, { k: "stay", Icon: Hotel }, { k: "length", Icon: Clock },
  { k: "interests", Icon: Heart }, { k: "region", Icon: MapPinned }, { k: "budget", Icon: Wallet }, { k: "passport", Icon: BadgeCheck },
];
// Summary of what the visitor chose in the search card or the trip quiz.
function TripCard({ trip, lang, onClear }: { trip: Record<string, string>; lang: Lang; onClear: () => void }) {
  const rows = TRIP_ROWS.filter((r) => trip[r.k]);
  const label = (k: string) => (LEAD_LABELS as unknown as Record<string, Record<Lang, string>>)[k]?.[lang] ?? k;
  return (
    <div className="pop-in overflow-hidden rounded-2xl border border-gold/50 bg-gradient-to-br from-sand-50 to-white">
      <div className="flex items-center justify-between gap-3 border-b border-sand-300 bg-sand-100/70 px-4 py-2.5">
        <p className="flex min-w-0 items-center gap-2 text-sm font-extrabold text-ink">
          <Check size={16} strokeWidth={3} className="shrink-0 text-gold-deep" />{CT.yours[lang]}
          {trip.type && <span className="truncate rounded-full bg-ink px-2.5 py-0.5 text-[11.5px] font-bold text-white">{trip.type}</span>}
        </p>
        <button type="button" onClick={onClear} className="flex shrink-0 items-center gap-1 text-xs font-bold text-ink-soft transition hover:text-ink"><X size={14} />{CT.remove[lang]}</button>
      </div>
      <dl className="grid gap-x-5 gap-y-3 p-4 sm:grid-cols-2">
        {rows.map(({ k, Icon }) => (
          <div key={k} className="flex min-w-0 items-start gap-2.5">
            <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-white text-gold-deep ring-1 ring-sand-300"><Icon size={15} /></span>
            <span className="min-w-0">
              <dt className="text-[11.5px] font-semibold text-ink-soft">{label(k)}</dt>
              <dd className="text-sm font-bold leading-snug text-ink" dir="auto">{trip[k]}</dd>
            </span>
          </div>
        ))}
      </dl>
    </div>
  );
}

// Destination field: type anything, or pick a suggestion. Sends the English name when it matches a list item
// (so the e-mail shows it in the right language), otherwise exactly what the visitor typed.
function DestCombo({ value, onChange, lang, inputClass }: { value: string; onChange: (v: string) => void; lang: Lang; inputClass: string }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const q = value.trim().toLowerCase();
  const opts = t.destOpts.filter((o) => !q || [o.en, o.he, o.ar].some((x) => x.toLowerCase().includes(q)));
  const match = t.destOpts.find((o) => [o.en, o.he, o.ar].includes(value.trim()));
  const pick = (i: number) => { onChange(opts[i][lang]); setOpen(false); };
  function onKey(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown") { e.preventDefault(); setOpen(true); setActive((a) => Math.min(a + 1, opts.length - 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
    else if (e.key === "Enter" && open && opts[active]) { e.preventDefault(); pick(active); }
    else if (e.key === "Escape") setOpen(false);
  }
  return (
    <div className="relative">
      <input type="hidden" name="destination" value={match ? match.en : value.trim()} />
      <input value={value} placeholder={t.fDestPh[lang]} autoComplete="off" maxLength={120} role="combobox" aria-expanded={open} aria-autocomplete="list" aria-label={t.fDestination[lang]}
        onChange={(e) => { onChange(e.target.value); setOpen(true); setActive(0); }}
        onFocus={() => setOpen(true)} onBlur={() => setOpen(false)} onKeyDown={onKey}
        className={`${inputClass} pe-10`} />
      <ChevronDown size={16} className={`pointer-events-none absolute end-4 top-[calc(50%+3px)] -translate-y-1/2 text-ink-soft transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      {open && opts.length > 0 && (
        <ul role="listbox" className="pop-in absolute inset-x-0 top-full z-40 mt-2 max-h-64 overflow-auto overscroll-contain rounded-2xl border border-sand-300 bg-white p-1.5 font-normal shadow-card">
          {opts.map((o, i) => (
            <li key={o.en} role="option" aria-selected={i === active} onMouseDown={(e) => e.preventDefault()} onMouseEnter={() => setActive(i)} onClick={() => pick(i)}
              className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-sm transition-colors ${i === active ? "bg-sand-100" : ""} ${match?.en === o.en ? "font-bold text-gold-deep" : "text-ink"}`}>
              {o[lang]}{match?.en === o.en && <Check size={15} className="shrink-0" />}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function Contact() {
  const { lang } = useLang();
  const [s, setS] = useState<"idle" | "busy" | "ok" | "err">("idle");
  const [msg, setMsg] = useState("");
  const [dest, setDest] = useState("");
  const [flash, setFlash] = useState(false);
  const [trip, setTrip] = useState<Record<string, string> | null>(null); // planner / quiz answers, shown as a summary card
  const [auto, setAuto] = useState(""); // text the trip planner pre-filled, so the e-mail can show only what the visitor added
  const formRef = useRef<HTMLFormElement>(null);
  useEffect(() => {
    const h = (e: Event) => {
      const d = (e as CustomEvent).detail as { msg: string; dest: string; trip?: object };
      // With trip answers: show them as a card and leave the message box free. Otherwise pre-fill the message.
      setTrip(d.trip ? (d.trip as Record<string, string>) : null);
      setMsg(d.trip ? "" : d.msg);
      setAuto("");
      const m = t.destOpts.find((o) => d.dest && [o.en, o.ar, o.he].includes(d.dest));
      setDest(m ? m[lang] : d.dest || "");
      // Once the smooth scroll lands, flash the form so it's obvious what to do next. The cursor goes into the first
      // field only with a mouse: on phones that would pop the keyboard open over the form before the visitor taps anything.
      setTimeout(() => {
        if (matchMedia("(hover: hover) and (pointer: fine)").matches)
          formRef.current?.querySelector<HTMLInputElement>('input[name="name"]')?.focus({ preventScroll: true });
        setFlash(true);
        setTimeout(() => setFlash(false), 1600);
      }, 700);
    };
    window.addEventListener("tv-prefill", h);
    return () => window.removeEventListener("tv-prefill", h);
  }, [lang]);
  async function go(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = Object.fromEntries(new FormData(form).entries());
    if (!FORM_ENDPOINT) return setS("err");
    setS("busy");
    try {
      const r = await fetch(FORM_ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ ...fd, kind: "trip", lang, _subject: "Masia: new trip request" }) });
      setS(r.ok ? "ok" : "err");
      if (r.ok) { form.reset(); setMsg(""); setTrip(null); setAuto(""); setDest(""); }
    } catch { setS("err"); }
  }
  const inp = "mt-1.5 w-full rounded-xl border border-sand-300 bg-sand-50 px-4 py-3 font-normal outline-none transition placeholder:text-ink-soft/50 focus:border-gold focus:bg-white focus:ring-4 focus:ring-gold/15";
  const Arrow = lang === "en" ? ArrowRight : ArrowLeft;
  return (
    <section id="contact" className={`${wrap} pb-16 pt-16 sm:pb-24 sm:pt-24 short:pt-14`}>
      <div data-reveal className="grid overflow-hidden rounded-[1.75rem] bg-white shadow-card ring-1 ring-sand-300/70 sm:rounded-[2.5rem] lg:grid-cols-[0.85fr_1.4fr]">
        {/* Side panel: what happens after you send the form */}
        <div className="relative flex flex-col overflow-hidden bg-gradient-to-br from-[#16295A] via-[#0B1A3D] to-[#051127] p-6 text-white sm:p-9 short:sm:p-7">
          <Mark className="pointer-events-none absolute -bottom-10 -end-10 h-56 w-56 text-white/[.05]" />
          <div className="pointer-events-none absolute -start-16 -top-16 h-56 w-56 rounded-full bg-[#D7B576]/15 blur-3xl" />
          {/* heading: here on desktop; on phones it sits on top of the form instead (the form comes first there) */}
          <span className="relative hidden w-fit items-center rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold text-[#E9D3A6] ring-1 ring-white/15 lg:inline-flex">{t.cTag[lang]}</span>
          <h2 className="relative mt-4 hidden text-[2.4rem] font-extrabold leading-[1.12] lg:block">{t.cH[lang]}</h2>
          <p className="relative mt-2 hidden text-[15px] leading-relaxed text-white/70 lg:block">{t.cL[lang]}</p>

          <p className="relative text-xs font-bold uppercase tracking-[.16em] text-[#D7B576] lg:mt-7 short:lg:mt-5">{t.cNextH[lang]}</p>
          <ol className="relative mt-4 grid gap-3">
            {t.cNext.map((x, i) => (
              <li key={i} className="flex items-center gap-3">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/10 text-sm font-extrabold text-[#D7B576] ring-1 ring-white/15" dir="ltr">{i + 1}</span>
                <span className="font-semibold leading-snug text-white/85">{x[lang]}</span>
              </li>
            ))}
          </ol>

          {/* Direct contact: for visitors who'd rather call or e-mail than fill in the form */}
          <div className="relative mt-7 lg:mt-auto lg:pt-8 short:mt-5 short:lg:pt-5">
            <p className="text-sm font-bold text-white/70">{t.cDirect[lang]}</p>
            <div className="mt-3 grid gap-2">
              {[
                { href: `tel:+${WHATSAPP}`, Icon: Phone, label: t.cCall[lang], value: PHONE },
                { href: `mailto:${EMAIL}`, Icon: MailIcon, label: t.cMail[lang], value: EMAIL },
              ].map(({ href, Icon, label, value }) => (
                <a key={href} href={href} className="group flex items-center gap-3 rounded-2xl bg-white/[.06] px-3.5 py-2.5 ring-1 ring-white/10 transition hover:bg-white/10 hover:ring-[#D7B576]/50">
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#F3E6C9] to-[#D7B576] text-ink"><Icon size={17} /></span>
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold text-white/60">{label}</span>
                    <span dir="ltr" className="block truncate text-[15px] font-extrabold text-white">{value}</span>
                  </span>
                </a>
              ))}
            </div>
            <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-white/70"><BadgeCheck size={17} className="text-[#D7B576]" />{t.certBadge[lang]}</span>
          </div>
        </div>

        {/* Form */}
        {/* phones/tablets: the form comes FIRST, so "plan my trip" lands right on the fields (not on the info panel, with the fields far below under the keyboard) */}
        <form ref={formRef} onSubmit={go} className={`grid content-center gap-4 p-5 transition-shadow duration-700 order-first lg:order-none sm:p-9 short:sm:p-7 short:gap-3 ${flash ? "shadow-[inset_0_0_0_3px_#D7B576]" : ""}`}>
          <div className="lg:hidden">
            <span className="inline-flex items-center rounded-full bg-ink px-3.5 py-1 text-xs font-bold text-[#E9D3A6]">{t.cTag[lang]}</span>
            <h2 className="mt-2.5 text-[1.6rem] font-extrabold leading-[1.15] sm:text-[2rem]">{t.cH[lang]}</h2>
            <p className="mt-1 text-[14px] leading-relaxed text-ink-soft">{t.cL[lang]}</p>
          </div>
          <input type="hidden" name="trip" value={trip ? JSON.stringify(trip) : ""} /><input type="hidden" name="auto" value={auto} />
          {/* honeypot for bots: hidden from people and screen readers */}
          <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -start-[9999px] h-0 w-0 opacity-0" />
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-semibold">{t.fName[lang]}<input name="name" required autoComplete="name" className={inp} /></label>
            <label className="text-sm font-semibold">{t.fEmail[lang]}<input name="email" type="email" required autoComplete="email" dir="ltr" className={inp} /></label>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-semibold">{t.fPhone[lang]}<input name="phone" type="tel" required autoComplete="tel" dir="ltr" placeholder="+972 50 000 0000" className={inp} /></label>
            <div className="text-sm font-semibold">{t.fDestination[lang]}
              <DestCombo value={dest} onChange={setDest} lang={lang} inputClass={inp} />
            </div>
          </div>
          {trip && <TripCard trip={trip} lang={lang} onClear={() => setTrip(null)} />}
          <label className="text-sm font-semibold">{trip ? CT.more[lang] : t.fMsg[lang]}<textarea name="message" rows={trip ? 2 : 4} value={msg} onChange={(e) => setMsg(e.target.value)}
            placeholder={trip ? CT.morePh[lang] : dest === t.destOpts.find((o) => o.en === "Other destination")?.[lang] ? t.fOtherPh[lang] : undefined} className={`${inp} resize-none`} /></label>
          <button disabled={s === "busy"}
            className="group flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#D7B576] to-[#C2935F] px-6 py-4 font-extrabold text-ink shadow-soft transition duration-300 hover:-translate-y-0.5 hover:shadow-card hover:brightness-105 active:translate-y-0 disabled:pointer-events-none disabled:opacity-60">
            {s === "busy" ? t.fSending[lang] : t.fSend[lang]}
            {s !== "busy" && <Arrow size={18} className="transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />}
          </button>
          <p className="-mt-1 text-center text-xs text-ink-soft">{legalUi.consent[lang]} <a href="/privacy" target="_blank" className="font-semibold text-gold-deep underline underline-offset-2">{legalUi.links.privacy[lang]}</a></p>
          {s === "ok" ? (
            <p role="status" className="pop-in flex items-center gap-2 rounded-xl bg-[#7CC4B6]/20 px-4 py-3 text-sm font-semibold text-[#1F6B60]"><Check size={18} />{t.sent[lang]}</p>
          ) : (
            <p role="status" className="min-h-6 text-sm font-semibold text-red-700">{s === "err" ? t.err[lang] : ""}</p>
          )}

        </form>
      </div>
    </section>
  );
}

export function Footer() {
  const { lang } = useLang();
  const Arrow = lang === "en" ? ArrowRight : ArrowLeft;
  const social = [
    { href: SOCIAL.instagram, label: "Instagram", Icon: Instagram, bg: "hover:bg-gradient-to-br hover:from-[#F58529] hover:via-[#DD2A7B] hover:to-[#8134AF]" },
    { href: SOCIAL.facebook, label: "Facebook", Icon: Facebook, bg: "hover:bg-[#1877F2]" },
    ...(WHATSAPP ? [{ href: `https://wa.me/${WHATSAPP}`, label: "WhatsApp", Icon: MessageCircle, bg: "hover:bg-[#25D366]" }] : []),
  ].filter((x) => x.href);
  return (
    <footer className="relative overflow-hidden bg-gradient-to-br from-[#16295A] via-[#0B1A3D] to-[#051127] text-white">
      <div className="pointer-events-none absolute -top-32 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-[#D7B576]/10 blur-3xl" />
      <div className={`${wrap} relative pb-10 pt-12 sm:pt-16`}>
        {/* CTA */}
        <div className="flex flex-col items-center gap-5 rounded-3xl border border-white/10 bg-white/[.05] p-6 text-center backdrop-blur sm:flex-row sm:justify-between sm:p-8 sm:text-start">
          <div>
            <h2 className="text-2xl font-extrabold sm:text-3xl">{t.footReady[lang]}</h2>
            <p className="mt-1.5 text-white/65">{t.footReadyL[lang]}</p>
          </div>
          <a href="#plan-search" className="flex w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#D7B576] to-[#C2935F] px-6 py-3.5 font-extrabold text-ink shadow-soft transition hover:-translate-y-0.5 hover:brightness-105 sm:w-auto">
            {t.plan[lang]}<Arrow size={18} />
          </a>
        </div>

        {/* Brand · links · social */}
        <div className="mt-12 grid gap-10 text-center md:grid-cols-[1.3fr_1fr_auto] md:items-start md:text-start">
          <div className="flex flex-col items-center md:items-start">
            <a href="#" className="inline-flex flex-col items-center pt-4 md:items-start" dir="ltr" aria-label="Masia global journey">
              <Wordmark className="text-[44px] font-light" sizes="140px" />
              <span className="mt-2 font-brand text-[13px] font-light tracking-[.42em] text-[#D7B576]">global journey</span>
            </a>
            <p className="mt-3 max-w-xs text-white/65">{t.heroSub[lang]}</p>
            <span className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#D7B576]/40 bg-[#D7B576]/10 px-3.5 py-1.5 text-xs font-bold text-[#D7B576]">
              <BadgeCheck size={15} />{t.certBadge[lang]}
            </span>
          </div>
          <nav>
            <h3 className="text-xs font-bold uppercase tracking-[.18em] text-[#D7B576]">{t.footExplore[lang]}</h3>
            <ul className="mx-auto mt-4 grid max-w-sm grid-cols-3 gap-x-4 gap-y-3 text-[15px] md:mx-0 md:max-w-none md:grid-cols-2 md:gap-x-8 md:gap-y-2.5">
              {NAV.map((n) => <li key={n.id}><a href={`#${n.id}`} className="inline-block py-1 text-white/75 transition hover:text-[#D7B576]">{n.l[lang]}</a></li>)}
            </ul>
          </nav>
          {social.length > 0 && <div>
            <h3 className="text-xs font-bold uppercase tracking-[.18em] text-[#D7B576]">{t.footFollow[lang]}</h3>
            <div className="mt-4 flex justify-center gap-3 md:justify-start">
              {social.map(({ href, label, Icon, bg }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                  className={`grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/[.06] transition duration-300 hover:-translate-y-0.5 hover:border-transparent ${bg}`}>
                  <Icon size={19} />
                </a>
              ))}
            </div>
          </div>}
        </div>
      </div>
      <div className="relative border-t border-white/10">
        <p className={`${wrap} flex flex-col items-center gap-1 py-5 text-center text-[13px] text-white/60 sm:flex-row sm:justify-between`}>
          <span>{t.footer[lang]}</span>
          <span className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
            {(["accessibility", "privacy", "terms"] as const).map((k) => (
              <a key={k} href={`/${k}`} className="text-white/60 underline-offset-2 transition hover:text-[#D7B576] hover:underline">{legalUi.links[k][lang]}</a>
            ))}
          </span>
          <span dir="ltr">© {new Date().getFullYear()} Masia · Global Journey</span>
        </p>
        <details className={`${wrap} pb-5 text-[11px] text-white/55`} dir="ltr">
          <summary className="cursor-pointer text-center hover:text-white/70 sm:text-start">Photo credits</summary>
          <ul className="mt-2 space-y-0.5">
            {credits.map((c, i) => <li key={c.file + i}><a href={c.page} target="_blank" rel="noopener noreferrer" className="underline-offset-2 hover:underline">{c.file.replace(/_/g, " ")}</a> · {c.artist} · {c.license} · Wikimedia Commons</li>)}
          </ul>
        </details>
      </div>
    </footer>
  );
}
