"use client";
import { Photo, cardImg } from "@/components/Photo";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  ArrowUpLeft, ArrowUpRight, ArrowLeft, ArrowRight, X, MapPin, Info as InfoIcon, CalendarDays, Wallet, Clock, PlaneLanding,
  PlaneTakeoff, Bus, Lightbulb, ChevronLeft, ChevronRight, Plug, Languages, HandCoins, Star, Landmark,
  Building2, BadgeCheck, Stamp, MessageCircle,
} from "lucide-react";
import { t, type Lang } from "@/lib/i18n";
import { useLang } from "@/lib/lang";
import { useDragToClose } from "@/lib/useDragToClose";
import { useFocusTrap } from "@/lib/useFocusTrap";
import { planTrip, goToContact, openVisa, openJewish, GUIDE_EVENT } from "@/lib/plan";
import { tr as trT, goodUi } from "@/lib/travel";
import {
  DESTINATIONS, REGIONS, STATS, JEWISH_CITIES, countryOf, visaFor, type Destination, type Region,
} from "@/lib/destinations";
import { dui, fmtDate, tzLabel } from "@/lib/destinations/ui";
import { Flags, STYLE } from "@/components/visa-shared";
import { AdvisoryBox, AdvisoryPill } from "@/components/Advisory";
import { Head } from "@/components/Sections";
import { LocalTimes, useNow, timeIn, offsetH } from "@/components/LocalTime";
import { Carousel, EASE, GLIDE_MS, mod } from "@/components/Carousel";

const wrap = "mx-auto max-w-7xl px-4 sm:px-6";
const CUR_SYM: Record<string, string> = {
  EUR: "€", THB: "฿", JPY: "¥", VND: "₫", CZK: "Kč", CHF: "₣", MVR: "Rf", LKR: "Rs", HUF: "Ft",
  USD: "$", GBP: "£", UAH: "₴", RUB: "₽", GEL: "₾", AZN: "₼", RON: "lei", UZS: "so'm", MAD: "DH",
};
const curSymbol = (en: string) => CUR_SYM[en.match(/\(([A-Z]{3})\)/)?.[1] ?? ""] ?? "";

/** "City, Country" in the visitor's language, for the hero search form. */
const searchLabel = (d: Destination, lang: Lang) =>
  d.cities?.length ? `${d.cities[0][lang]}, ${countryOf(d)[lang]}` : `${d.n[lang]}, ${d.c[lang]}`;

// ---- Guide pop-up -------------------------------------------------------------------------------
// Full screen on phones (X always visible, CTA pinned above the home indicator), centred window from 640px up.
function DestModal({ d, lang, onClose, onPrev, onNext }: { d: Destination; lang: Lang; onClose: () => void; onPrev?: () => void; onNext?: () => void }) {
  const dialog = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const bodyScroll = useRef<HTMLDivElement>(null);
  useDragToClose(panel, onClose, { scroller: bodyScroll, media: "(max-width: 639px)" });
  useFocusTrap(dialog); // focus in, Tab stays inside, focus back to the card on close
  const now = useNow();
  const Arrow = lang === "en" ? ArrowRight : ArrowLeft;

  useEffect(() => {
    const html = document.documentElement;
    const prev = [document.body.style.overflow, html.style.overflow];
    document.body.style.overflow = "hidden";
    html.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      const fwd = lang === "en" ? "ArrowRight" : "ArrowLeft", back = lang === "en" ? "ArrowLeft" : "ArrowRight";
      if (e.key === fwd) onNext?.();
      if (e.key === back) onPrev?.();
    };
    document.addEventListener("keydown", onKey);
    return () => { [document.body.style.overflow, html.style.overflow] = prev; document.removeEventListener("keydown", onKey); };
  }, [onClose, onNext, onPrev, lang]);
  useEffect(() => { bodyScroll.current?.scrollTo({ top: 0 }); }, [d.k]);

  const blocked = d.recommend === false;
  function plan() {
    onClose();
    window.dispatchEvent(new CustomEvent("tv-prefill", { detail: { from: "destinations", msg: d.n[lang], dest: d.form } }));
    if (blocked) setTimeout(goToContact, 50);
    else setTimeout(() => planTrip(searchLabel(d, lang)), 50);
  }

  const tr = d.travel;
  const diff = now ? offsetH(now, d.zone) : null;
  const facts: { Icon: React.ElementType; label: string; value: React.ReactNode; sym?: string; live?: boolean }[] = [
    { Icon: CalendarDays, label: t.bestTime[lang], value: d.b[lang] },
    {
      Icon: Clock, label: t.ltLocal[lang], live: true,
      value: <span><bdi dir="ltr">{now ? timeIn(now, d.zone).text : "--:--"}</bdi>
        <span className="block text-[12px] font-semibold text-gold-deep">{diff == null ? tzLabel(d.zone, d.tz, lang) : diff === 0 ? dui.sameAsIsrael[lang] : <><bdi dir="ltr">{diff > 0 ? "+" : "−"}{Math.abs(diff)}</bdi> {dui.vsIsrael[lang]}</>}</span></span>,
    },
    { Icon: Wallet, label: t.planCurrency[lang], value: d.cur[lang], sym: curSymbol(d.cur.en) },
    ...(tr ? [{
      Icon: PlaneTakeoff, label: trT.flightTitle[lang],
      value: tr.direct === "none" ? trT.direct.none[lang]
        : <span>{trT.direct[tr.direct][lang]} · ~<bdi dir="ltr">{tr.hours}</bdi> {trT.hours[lang]}{tr.via && <span className="block text-[12px] font-semibold text-ink-soft">{trT.via[lang]} <bdi dir="ltr">{tr.via}</bdi></span>}</span>,
    }] : []),
  ];
  const costs = tr ? [
    { l: trT.meal[lang], v: tr.meal }, { l: trT.taxi[lang], v: tr.taxi },
    ...(tr.transit ? [{ l: dui.transit[lang], v: tr.transit }] : []), { l: trT.hotel[lang], v: tr.hotel },
  ] : [];
  const good = d.good;
  const visa = visaFor(d);
  const rule = visa ? (visa.rules.il ?? { s: "check" as const }) : null;
  const jcities = JEWISH_CITIES.filter((c) => d.jewish?.includes(c.k));
  const navBtns = [
    { go: onPrev, I: lang === "en" ? ChevronLeft : ChevronRight, l: dui.prev[lang] },
    { go: onNext, I: lang === "en" ? ChevronRight : ChevronLeft, l: dui.next[lang] },
  ];

  // Rendered on <body>: a modal inside a section would be positioned relative to that section if it is ever
  // contained (content-visibility, transform, filter), instead of covering the screen.
  return createPortal(
    <div className="fixed inset-0 z-50 flex items-stretch justify-center sm:items-center sm:p-6 short:p-3" role="dialog" aria-modal="true" ref={dialog} tabIndex={-1} style={{ outline: "none" }} aria-labelledby="dest-title">
      <div className="fade-in absolute inset-0 bg-[#051127]/75 backdrop-blur-sm" onClick={onClose} />
      {navBtns.map(({ go, I, l }, i) => go && (
        <button key={l} type="button" onClick={go} aria-label={l}
          className={`absolute top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/95 text-ink shadow-card transition hover:scale-105 hover:bg-gold lg:grid xl:h-14 xl:w-14 ${i ? "end-4 xl:end-6" : "start-4 xl:start-6"}`}>
          <I size={24} />
        </button>
      ))}
      <div ref={panel} className="sheet-in relative flex h-full w-full flex-col overflow-hidden bg-white shadow-card [will-change:transform] sm:h-auto sm:max-h-[92dvh] sm:max-w-3xl sm:rounded-[1.75rem] lg:mx-20 lg:max-w-5xl">
        {/* Banner */}
        <div className="relative h-[clamp(8rem,30dvh,16rem)] shrink-0 sm:h-[clamp(11rem,34dvh,20rem)]">
          <Photo key={d.k} img={d.img} alt={d.n[lang]} fill sizes="(max-width:640px) 100vw, 1024px" className="fade-in object-cover" priority />
          <div className="absolute inset-0 bg-gradient-to-t from-[#051127]/90 via-[#051127]/30 to-[#051127]/10" />
          <span aria-hidden className="absolute left-1/2 top-2.5 h-1.5 w-12 -translate-x-1/2 rounded-full bg-white/70 sm:hidden" />
          <button type="button" onClick={onClose} aria-label={dui.close[lang]}
            className="absolute end-3 top-[max(env(safe-area-inset-top),0.75rem)] z-20 grid h-11 w-11 place-items-center rounded-full bg-white/95 text-ink shadow-soft transition hover:rotate-90 hover:bg-white sm:end-4 sm:top-4 sm:h-10 sm:w-10">
            <X size={20} />
          </button>
          <div className="absolute inset-x-0 bottom-0 p-4 text-white sm:p-7">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex max-w-full items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink"><Flags codes={d.flags} size={12} /><span className="truncate">{d.c[lang]}</span></span>
              {d.advisory && <AdvisoryPill a={d.advisory} lang={lang} />}
            </div>
            <h3 id="dest-title" className="mt-2 text-[clamp(1.75rem,6vw,3rem)] font-extrabold leading-tight">{d.n[lang]}</h3>
            <p className="mt-1 line-clamp-2 max-w-2xl text-sm text-white/85 sm:text-base">{d.d[lang]}</p>
          </div>
        </div>

        {/* Body: the only scrolling part */}
        <div ref={bodyScroll} className="min-h-0 flex-1 overflow-y-auto overscroll-contain [scrollbar-width:thin]">
          {d.advisory && <div className="p-4 pb-0 sm:px-8 sm:pt-6"><AdvisoryBox a={d.advisory} lang={lang} /></div>}

          <dl className={`grid grid-cols-2 border-b border-sand-300 md:grid-cols-4 ${d.advisory ? "mt-4 border-t sm:mt-6" : ""}`}>
            {facts.map(({ Icon, label, value, sym, live }, i) => (
              <div key={i} className={`min-w-0 p-4 sm:p-5 ${i % 2 ? "border-s border-sand-300" : ""} ${i > 1 ? "border-t border-sand-300 md:border-t-0" : ""} ${i === 2 ? "md:border-s" : ""}`}>
                <dt className="flex items-center gap-1.5 text-[12px] font-semibold text-ink-soft">
                  <Icon size={15} className="shrink-0 text-gold-deep" />{label}
                  {live && <span className="ms-auto inline-flex items-center gap-1 text-[10px] font-bold text-[#11663F]"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#22A06B]" />{dui.live[lang]}</span>}
                </dt>
                <dd className="mt-1 flex items-center gap-2 text-sm font-extrabold leading-snug sm:text-[15px]">
                  {sym && <span className="grid h-7 min-w-7 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#D7B576] to-[#C2935F] px-1.5 text-[12px] font-extrabold text-ink">{sym}</span>}
                  <span className="min-w-0">{value}</span>
                </dd>
              </div>
            ))}
          </dl>
          {tr?.note && <p className="mx-4 mt-4 rounded-xl bg-sand-50 p-3 text-sm text-ink-soft ring-1 ring-sand-200 sm:mx-8">{tr.note[lang]}</p>}

          <div key={d.k} className="fade-in grid gap-7 p-4 sm:p-8 lg:grid-cols-[1.25fr_1fr] lg:gap-10">
            <div className="min-w-0 space-y-7">
              {d.intro && <p className="text-[15px] leading-relaxed text-ink">{d.intro[lang]}</p>}

              <div>
                <h4 className="flex items-center gap-2 text-lg font-extrabold"><MapPin size={19} className="text-gold-deep" />{t.dmSights[lang]}</h4>
                <ol className="mt-3 grid gap-x-6 sm:grid-cols-2">
                  {d.sights.slice(0, 6).map((x, i) => (
                    <li key={i} className="flex items-center gap-3 border-b border-sand-200 py-3">
                      <span className="font-brand text-2xl font-light tabular-nums text-gold-deep" dir="ltr">0{i + 1}</span>
                      <span className="text-[15px] font-bold leading-snug">{x[lang]}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {d.cities && d.cities.length > 0 && (
                <div>
                  <h4 className="flex items-center gap-2 text-lg font-extrabold"><Building2 size={19} className="text-gold-deep" />{dui.cities[lang]}</h4>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {d.cities.map((c) => <li key={c.en} className="rounded-full bg-sand-50 px-3.5 py-1.5 text-sm font-bold ring-1 ring-sand-200">{c[lang]}</li>)}
                  </ul>
                </div>
              )}

              {good && (
                <div>
                  <h4 className="flex items-center gap-2 text-lg font-extrabold"><Lightbulb size={19} className="text-gold-deep" />{goodUi.title[lang]}</h4>
                  <dl className="mt-4 grid gap-2.5 sm:grid-cols-3">
                    <div className="rounded-2xl bg-sand-50 p-3.5 ring-1 ring-sand-200">
                      <dt className="flex items-center gap-1.5 text-xs font-bold text-ink-soft"><Plug size={14} className="text-gold-deep" />{goodUi.plug[lang]}</dt>
                      <dd className="mt-1 text-sm font-extrabold"><bdi dir="ltr">{good.plug}</bdi></dd>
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

              {d.tips && d.tips.length > 0 && (
                <div>
                  <h4 className="flex items-center gap-2 text-lg font-extrabold"><BadgeCheck size={19} className="text-gold-deep" />{dui.tips[lang]}</h4>
                  <ul className="mt-3 space-y-2">
                    {d.tips.map((x, i) => (
                      <li key={i} className="flex gap-2.5 text-[15px] leading-relaxed"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />{x[lang]}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="min-w-0 space-y-4">
              {/* Israeli passport: summary + link to the full visa entry */}
              {visa && rule && (() => {
                const st = STYLE[rule.s];
                return (
                  <div className="rounded-2xl p-4 ring-1 ring-sand-300">
                    <p className="flex items-center gap-2 text-xs font-bold text-ink-soft"><Stamp size={15} className="text-gold-deep" />{dui.visa[lang]}</p>
                    <p className={`mt-2 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-extrabold ring-1 ${st.chip}`}><st.Icon size={15} />{t.visaStatus[rule.s][lang]}</p>
                    {rule.stay && <p className="mt-2 text-sm font-semibold leading-snug">{rule.stay[lang]}</p>}
                    {visa.il?.auth && <p className="mt-1 text-sm leading-snug text-ink-soft">{visa.il.auth[lang]}</p>}
                    <button type="button" onClick={() => { onClose(); openVisa(visa.k); }}
                      className="mt-3 inline-flex items-center gap-1.5 text-sm font-extrabold text-gold-deep underline-offset-4 hover:underline">
                      {dui.visaMore[lang]}<Arrow size={15} />
                    </button>
                  </div>
                );
              })()}

              {jcities.length > 0 && (
                <div className="rounded-2xl bg-[#0B1A3D] p-4 text-white">
                  <p className="flex items-center gap-2 text-xs font-bold text-white/70"><Landmark size={15} className="text-gold" />{dui.jewish[lang]}</p>
                  <p className="mt-1.5 text-sm font-bold leading-snug">{jcities.map((c) => c.n[lang]).join(" · ")}</p>
                  <button type="button" onClick={() => { onClose(); openJewish(jcities[0].k); }}
                    className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-gold px-3.5 py-1.5 text-sm font-extrabold text-ink transition hover:brightness-105">
                    {dui.jewishMore[lang]}<Arrow size={15} />
                  </button>
                </div>
              )}

              <div>
                <h4 className="flex items-center gap-2 text-lg font-extrabold"><InfoIcon size={19} className="text-gold-deep" />{t.dmInfo[lang]}</h4>
                <dl className="mt-3 divide-y divide-sand-200 rounded-2xl ring-1 ring-sand-300">
                  <div className="relative min-w-0 p-3.5 ps-11">
                      <dt className="text-xs font-bold text-ink-soft"><PlaneLanding size={18} className="absolute start-3.5 top-4 text-gold-deep" />{d.airports?.length ? dui.airports[lang] : t.dmAirport[lang]}</dt>
                      {d.airports?.length ? (
                        <dd className="mt-1 flex flex-wrap gap-1.5">
                          {d.airports.map((a) => (
                            <span key={a.code} className="inline-flex items-center gap-1.5 rounded-lg bg-sand-50 px-2 py-1 text-[13px] font-semibold ring-1 ring-sand-200">
                              <b className="font-mono text-[12px] tracking-wider text-gold-deep" dir="ltr">{a.code}</b>{a.city[lang]}
                            </span>
                          ))}
                        </dd>
                      ) : <dd className="mt-0.5 text-sm font-semibold" dir="ltr">{d.airport}</dd>}
                  </div>
                  <div className="relative p-3.5 ps-11">
                    <dt className="text-xs font-bold text-ink-soft"><Bus size={18} className="absolute start-3.5 top-4 text-gold-deep" />{t.dmAround[lang]}</dt><dd className="mt-0.5 text-sm font-semibold leading-relaxed">{d.around[lang]}</dd>
                  </div>
                </dl>
              </div>

              {costs.length > 0 && (
                <div className="rounded-2xl bg-sand-50 p-4 ring-1 ring-sand-200">
                  <p className="flex items-center justify-between gap-2 text-xs font-bold text-ink-soft">{trT.costTitle[lang]}
                    <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-gold-deep ring-1 ring-sand-300">{dui.estimate[lang]}</span>
                  </p>
                  <ul className="mt-2 grid grid-cols-2 gap-2 text-center">
                    {costs.map((c) => (
                      <li key={c.l} className="min-w-0 rounded-xl bg-white px-1.5 py-2.5 ring-1 ring-sand-200">
                        <p className="truncate text-[11px] text-ink-soft">{c.l}</p>
                        <p className="text-[15px] font-extrabold" dir="ltr">{c.v === "—" ? "—" : `₪${c.v}`}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <p className="flex gap-2.5 rounded-2xl bg-[#FDF3DC] p-3.5 text-sm leading-relaxed text-[#6B4708]">
                <Lightbulb size={17} className="mt-0.5 shrink-0" /><span><b>{t.dmTip[lang]}: </b>{d.tip[lang]}</span>
              </p>
              <p className="text-[12px] leading-relaxed text-ink-soft">
                {dui.estimateNote[lang]}
                {d.checked && <> · {dui.checked[lang]} <bdi dir="ltr">{fmtDate(d.checked)}</bdi></>}
              </p>
            </div>
          </div>
        </div>

        {/* CTA: always reachable */}
        <div className="flex shrink-0 gap-2 border-t border-sand-300 bg-white p-3 pb-[max(env(safe-area-inset-bottom),12px)] sm:justify-end sm:px-8 sm:py-4">
          {navBtns.map(({ go, I, l }) => (
            <button key={l} type="button" onClick={go} disabled={!go} aria-label={l} className="grid h-12 w-12 shrink-0 place-items-center rounded-xl ring-1 ring-sand-300 disabled:opacity-30 lg:hidden"><I size={20} /></button>
          ))}
          <button type="button" onClick={plan}
            className={`order-first flex min-w-0 flex-1 items-center justify-center gap-2 rounded-xl px-5 py-3.5 font-extrabold shadow-soft transition hover:brightness-105 lg:order-none lg:flex-none lg:px-8 ${blocked ? "bg-[#0B1A3D] text-white" : "bg-gradient-to-r from-[#D7B576] to-[#C2935F] text-ink"}`}>
            {blocked && <MessageCircle size={18} />}
            <span className="truncate">{blocked ? dui.talkFirst[lang] : t.plan[lang]}<span className="hidden sm:inline"> · {d.n[lang]}</span></span>{!blocked && <Arrow size={18} className="shrink-0" />}
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}

// ---- Cards --------------------------------------------------------------------------------------
function Badges({ d, lang, on = true }: { d: Destination; lang: Lang; on?: boolean }) {
  if (!d.advisory && !d.isNew) return null;
  return (
    <span className="absolute end-4 top-4 flex flex-col items-end gap-1.5" style={{ opacity: on ? 1 : 0.85, transition: `opacity 600ms ${EASE}` }}>
      {d.advisory && <AdvisoryPill a={d.advisory} lang={lang} />}
      {d.isNew && !d.advisory && <span className="rounded-full bg-gold px-2.5 py-1 text-[11px] font-extrabold text-ink shadow-sm">{dui.isNew[lang]}</span>}
    </span>
  );
}

/** Card photo: shows its blurred preview at once (navy behind it), then sharpens in place once loaded. */
function CardImage({ d, sizes, style, className = "" }: { d: Destination; sizes: string; style?: React.CSSProperties; className?: string }) {
  return (
    <>
      <span aria-hidden className="absolute inset-0 bg-[#16295A]" />
      <Photo img={cardImg(d)} alt="" fill draggable={false} sizes={sizes}
        className={`pointer-events-none object-cover ${className}`} style={style} />
    </>
  );
}


// ---- Section ------------------------------------------------------------------------------------

// Carousel order: the registry order, but places under a "do not travel" warning sit mid-list rather than at the end,
// where the endless loop would show them right beside the opening card.
const ORDERED = (() => {
  const warn = DESTINATIONS.filter((d) => d.advisory?.level === "high");
  const rest = DESTINATIONS.filter((d) => d.advisory?.level !== "high");
  const mid = Math.ceil(rest.length / 2);
  return [...rest.slice(0, mid), ...warn, ...rest.slice(mid)];
})();
// Region filter chips: only regions that have destinations, with how many each has.
const REGION_CHIPS = REGIONS.map((r) => ({ ...r, n: ORDERED.filter((d) => d.r === r.k).length })).filter((r) => r.n > 0);

export function Destinations() {
  const { lang } = useLang();
  const rtl = lang !== "en";
  const Arr = rtl ? ArrowUpLeft : ArrowUpRight;
  const [reg, setReg] = useState<Region | "">("");
  const list = reg ? ORDERED.filter((d) => d.r === reg) : ORDERED;
  const [sel, setSel] = useState<Destination | null>(null);

  // Guide deep links: /#guide-<key> (destination pages) or a "tv-guide-open" event (visa / Jewish sections).
  useEffect(() => {
    const fromHash = () => {
      const k = location.hash.match(/^#guide-([\w-]+)$/)?.[1];
      const d = k && DESTINATIONS.find((x) => x.k === k);
      if (d) { setReg(""); setSel(d); }
    };
    const onEv = (e: Event) => {
      const d = DESTINATIONS.find((x) => x.k === (e as CustomEvent<{ k: string }>).detail?.k);
      if (d) { setReg(""); setSel(d); }
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    window.addEventListener(GUIDE_EVENT, onEv);
    return () => { window.removeEventListener("hashchange", fromHash); window.removeEventListener(GUIDE_EVENT, onEv); };
  }, []);

  const close = useCallback(() => {
    setSel(null);
    if (location.hash.startsWith("#guide-")) history.replaceState(null, "", location.pathname + location.search);
  }, []);
  const N = list.length;
  const i = sel ? list.findIndex((x) => x.k === sel.k) : -1;

  return (
    <section id="destinations" className="pt-16 sm:pt-24 short:pt-14">
      <div className={`${wrap} mb-8 flex flex-col gap-5 lg:mb-10 short:mb-4 lg:flex-row lg:items-end lg:justify-between lg:gap-10`}>
        <div className="min-w-0">
          <Head tag={t.destTag[lang]} h={t.destH[lang]} l={t.destBest[lang]} className="" />
          <p data-reveal className="mt-3 flex justify-center sm:justify-start">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sand-100 px-3 py-1 text-[13px] font-bold text-ink-soft ring-1 ring-sand-300">
              <Star size={13} className="text-gold-deep" />{dui.count(STATS.destinations, STATS.countries, lang)}
            </span>
          </p>
          <div data-reveal role="group" aria-label={dui.regions[lang]}
            className="no-scrollbar -mx-4 mt-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0">
            {[{ k: "" as const, l: dui.all, n: ORDERED.length }, ...REGION_CHIPS].map((r) => {
              const on = reg === r.k;
              return (
                <button key={r.k || "all"} type="button" aria-pressed={on} onClick={() => setReg(r.k)}
                  className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2 text-[13px] font-bold transition duration-300 ${on ? "bg-[#0B1A3D] text-white shadow-soft" : "bg-white text-ink-soft ring-1 ring-sand-300 hover:text-ink hover:ring-gold"}`}>
                  {r.l[lang]}<span className={`text-[11px] tabular-nums ${on ? "text-[#D7B576]" : "text-ink-soft"}`}>{r.n}</span>
                </button>
              );
            })}
          </div>
        </div>
        <div className="flex justify-center sm:justify-start lg:justify-end"><LocalTimes region="all" /></div>
      </div>

        <Carousel items={list} keyOf={(d) => d.k} nameOf={(d) => d.n[lang]} label={t.destTag[lang]} resetKey={reg} paused={!!sel} onOpen={setSel}
          render={(d, on) => (
            <>
              <CardImage d={d} sizes="(max-width:640px) 80vw, (max-width:1024px) 42vw, 400px"
                style={{ transform: `scale(${on ? 1.02 : 1.15})`, transition: `transform 1400ms ${EASE}, opacity 500ms` }} />
              <div className="absolute inset-0 bg-gradient-to-t from-[#051127]/90 via-[#051127]/20 to-transparent" />
              <div className="absolute inset-0 bg-[#051127]" style={{ opacity: on ? 0 : 0.35, transition: `opacity ${GLIDE_MS}ms ${EASE}` }} />
              <span className="absolute start-5 top-5 inline-flex max-w-[55%] items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink backdrop-blur"
                style={{ opacity: on ? 1 : 0, transform: `translateY(${on ? 0 : -8}px)`, transition: `all 600ms ${EASE} ${on ? 250 : 0}ms` }}><Flags codes={d.flags} size={12} /><span className="truncate">{countryOf(d)[lang]}</span></span>
              <Badges d={d} lang={lang} on={on} />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white lg:p-5">
                <h3 className="text-3xl font-extrabold leading-tight sm:text-4xl lg:text-[1.7rem]">{d.n[lang]}</h3>
                <div className="grid" style={{ gridTemplateRows: on ? "1fr" : "0fr", opacity: on ? 1 : 0, transition: `grid-template-rows 700ms ${EASE}, opacity 500ms ${EASE} ${on ? 300 : 0}ms` }}>
                  <div className="overflow-hidden">
                    <p className="mt-2 line-clamp-2 max-w-md text-sm leading-relaxed text-white/85">{d.d[lang]}</p>
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                      <span className="max-w-full truncate rounded-full bg-gold px-3 py-1 text-xs font-bold text-ink">{t.bestTime[lang]}: {d.b[lang]}</span>
                      <span className="flex items-center gap-1.5 rounded-full bg-white py-1.5 pe-1.5 ps-3.5 text-[13px] font-bold text-ink transition group-hover:bg-gold">
                        {t.dmOpen[lang]}<span className="grid h-7 w-7 place-items-center rounded-full bg-ink/10 transition duration-300 group-hover:rotate-45"><Arr size={15} /></span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )} />

      {sel && <DestModal d={sel} lang={lang} onClose={close}
        onPrev={() => setSel(list[mod(i - 1, N)])} onNext={() => setSel(list[mod(i + 1, N)])} />}
    </section>
  );
}
