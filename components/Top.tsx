"use client";
import Image from "next/image";
import { useState, useRef, useEffect, Fragment } from "react";
import { Flame, ChevronDown, ArrowRight, ArrowLeft, Palmtree, BedDouble, CarFront, Heart, MapPin, PlaneTakeoff, CalendarDays, Users, Wallet, MessageCircle, Tag, ShieldCheck, CalendarCheck2, Percent, Mail, Star, Plane, Menu, X, BadgeCheck, LockKeyhole, ReceiptText, Moon, Globe, Check, Sparkles, HelpCircle, Compass, ChevronLeft, ChevronRight, Instagram, Facebook, Landmark, MessageSquareQuote, Clock, Luggage, Flag, Hotel, Accessibility } from "lucide-react";
import { t, LANGS, type Lang } from "@/lib/i18n";
import { NAV } from "@/lib/reviews";
import { useLang } from "@/lib/lang";
import { useHeroSlides, HeroBackdrop, HeroDots } from "@/components/HeroSlides";
import { PackageModal } from "@/components/PackageModal";
import { Carousel, EASE, GLIDE_MS } from "@/components/Carousel";
import { DealTag } from "@/components/DealTag";
import { Sheet, useIsPhone } from "@/components/Sheet";
import { Dropdown, type Opt } from "@/components/Dropdown";
import { Calendar, fmtRange } from "@/components/Calendar";
import { PlaceInput } from "@/components/PlaceInput";
import { POPULAR_FROM, POPULAR_PICKUP, POPULAR_DEST } from "@/lib/places";
import { WHATSAPP, PACKAGES, SHOW_DEALS, PARTNERS, SHOW_PARTNERS, FORM_ENDPOINT, SOCIAL } from "@/lib/config";
import { PKG_COUNTRY } from "@/lib/flags";
import { Flags } from "@/components/visa-shared";
import { PLAN_EVENT, goToContact } from "@/lib/plan";

const gold = "bg-gradient-to-r from-[#D7B576] to-[#C2935F]";
const navIcons = { flights: PlaneTakeoff, about: Users, packages: Palmtree, destinations: MapPin, services: Sparkles, info: CalendarDays, jewish: Landmark, reviews: MessageSquareQuote, faq: HelpCircle, contact: Mail, "whatsapp-deals": Flame, quiz: Compass, "book-yourself": BedDouble } as const;
// Brand mark from the Masia logo: a jet climbing out of a swoosh.
export function Mark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <path d="M4 62C14 44 28 31 44 23C31 33 19 46 11 62Z" fill="currentColor" opacity=".85" />
      <g transform="translate(37 1) scale(1.12)" fill="currentColor" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round">
        <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
      </g>
    </svg>
  );
}

// The real Masia wordmark (from public/brand/masia-logo.jpg, background removed).
// light = white letters for dark/photo backgrounds, dark = navy letters for the light header.
// Sized by font-size like text: height is 1.05em, so `text-[30px]` etc. keep working.
// Served through next/image (WebP/AVIF at the size shown) instead of the full 916px PNGs.
// `sizes` = rendered width; `priority` for the big hero logo (first thing people see).
// `withDark` = also load the navy version (only the header switches colours).
export function Wordmark({ dark = false, className = "", sizes = "160px", priority = false, withDark = false }: { dark?: boolean; className?: string; sizes?: string; priority?: boolean; withDark?: boolean }) {
  return (
    <span aria-hidden dir="ltr" className={`relative inline-block leading-none ${className}`}>
      <Image src="/brand/masia-mark-light.png" alt="" width={916} height={291} draggable={false} sizes={sizes} priority={priority}
        className={`block h-[1.05em] w-auto transition-opacity duration-300 ${dark ? "opacity-0" : "opacity-100"}`} />
      {withDark && (
        <Image src="/brand/masia-mark-dark.png" alt="" width={916} height={291} draggable={false} sizes={sizes}
          className={`absolute inset-0 h-[1.05em] w-auto transition-opacity duration-300 ${dark ? "opacity-100" : "opacity-0"}`} />
      )}
    </span>
  );
}

function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <a href="#" className="flex items-center" dir="ltr" aria-label="Masia">
      <Wordmark dark={dark} withDark className="text-[30px]" sizes="100px" />
    </a>
  );
}

function PartnerLogo({ pk, hidden = false }: { pk: (typeof PARTNERS)[number]; hidden?: boolean }) {
  return (
    <li aria-hidden={hidden || undefined} className={`${hidden ? "marquee-dup " : ""}shrink-0 pe-3 sm:pe-4`}>
      {/* each airline on a clean white tile, in its own brand colours */}
      <span className="flex h-12 w-[128px] items-center justify-center rounded-2xl bg-white px-3 shadow-[0_10px_24px_-14px_rgba(0,0,0,.6)] sm:h-14 sm:w-[168px] sm:px-4">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/partners/${pk.logo}.svg`} alt={hidden ? "" : pk.name} loading="lazy" style={{ height: Math.min(pk.h, 34) }}
          className="block max-h-[24px] w-auto max-w-[100px] object-contain sm:max-h-[30px] sm:max-w-[128px]" />
      </span>
    </li>
  );
}

// Airline partners: a navy "departures board" strip. Gold dashed flight path with a plane,
// title on the start side (on top on phones), logos gliding endlessly on white tiles.
function Partners() {
  const { lang } = useLang();
  return (
    <section data-reveal aria-label={t.partnersH[lang]} className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 sm:pt-14">
      <div className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-[#16295A] via-[#0B1A3D] to-[#051127] text-white shadow-card md:flex md:items-center md:rounded-[2rem]">
        {/* soft gold glow + dashed flight path */}
        <div aria-hidden className="pointer-events-none absolute -end-16 -top-20 -z-10 size-56 rounded-full bg-[#D7B576]/20 blur-3xl" />
        <svg aria-hidden viewBox="0 0 400 40" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 top-2 -z-10 h-8 w-full text-[#D7B576]/35 rtl:-scale-x-100">
          <path d="M0 30 C 120 4, 280 4, 400 26" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="4 6" vectorEffect="non-scaling-stroke" />
        </svg>

        {/* title: centred row on phones, a label panel on the start side from md */}
        <div className="flex shrink-0 items-center justify-center gap-3 px-5 pt-6 text-center md:w-[280px] md:justify-start md:self-stretch md:border-e md:border-white/10 md:px-7 md:py-7 md:text-start">
          <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-[#F3E6C9] to-[#D7B576] text-ink shadow-[0_0_24px_-6px_rgba(215,181,118,.8)]">
            <Plane size={18} className="rtl:-scale-x-100" />
          </span>
          <span className="min-w-0">
            <span className="block text-[15px] font-extrabold leading-tight">{t.partnersH[lang]}</span>
            <span className="mt-0.5 block text-[12.5px] leading-snug text-white/60">{t.partnersL[lang]}</span>
          </span>
        </div>

        {/* never pauses on hover: inline play-state beats the shared .marquee:hover rule */}
        <div className="marquee relative min-w-0 flex-1 overflow-hidden pb-6 pt-5 md:py-7" dir="ltr">
          <ul className="marquee-track mq-0 flex w-max" style={{ animationDuration: "45s", animationPlayState: "running" }}>
            {PARTNERS.map((pk) => <PartnerLogo key={pk.logo} pk={pk} />)}
            {PARTNERS.map((pk) => <PartnerLogo key={pk.logo + "-dup"} pk={pk} hidden />)}
          </ul>
        </div>
      </div>
    </section>
  );
}

const a11yL = { he: "נגישות", en: "Accessibility", ar: "إمكانية الوصول" } as const;

function Nav() {
  const { lang, setLang } = useLang();
  const Arrow = lang === "en" ? ArrowRight : ArrowLeft;
  const [solid, setSolid] = useState(false);
  const [menu, setMenu] = useState(false);
  const Chevron = lang === "en" ? ChevronRight : ChevronLeft;
  const [langDd, setLangDd] = useState(false);
  const langDdRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!langDd) return;
    const away = (e: Event) => { if (!langDdRef.current?.contains(e.target as Node)) setLangDd(false); };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setLangDd(false);
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("pointerdown", away); document.removeEventListener("keydown", esc); };
  }, [langDd]);
  const [active, setActive] = useState("");
  const progress = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Highlight the nav link for the section currently under the header.
    // Reads first, writes last, at most once per frame: keeps scrolling smooth on phones.
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const y = window.scrollY, vh = window.innerHeight, full = document.documentElement.scrollHeight;
        let cur = "";
        for (const n of NAV) {
          const el = document.getElementById(n.id);
          if (el && el.getBoundingClientRect().top <= 140) cur = n.id;
        }
        const max = full - vh;
        if (progress.current) progress.current.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
        setSolid(y > 40);
        setActive(y + vh >= full - 4 ? NAV[NAV.length - 1].id : cur);
      });
    };
    // At the very top there's nothing to highlight yet: skip the initial measuring, which would force a full-page
    // style + layout pass in the middle of page start-up (~0.7 s on a slow phone). The first scroll does it.
    if (window.scrollY > 0) onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(frame); };
  }, []);
  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden"; // full-screen menu: freeze the page behind it
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [menu]);

  const dark = solid || menu;
  return (
    <header className={`fixed inset-x-0 top-0 ${menu ? "z-50" : "z-40"} transition-[background-color,box-shadow,padding] duration-300 ${dark ? `${menu ? "bg-[#F8F6F1]" : "bg-[#F8F6F1]/90"} py-2.5 shadow-[0_1px_0_rgba(11,23,51,.08),0_8px_24px_-16px_rgba(5,17,39,.35)] backdrop-blur-md` : "py-4"}`}>
      <div ref={progress} aria-hidden className={`absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-[#16295A] via-[#0B1A3D] to-[#16295A] transition-opacity duration-300 ltr:origin-left rtl:origin-right ${solid ? "opacity-100" : "opacity-0"}`} style={{ transform: "scaleX(0)" }} />
      {/* Same arrangement in every language: logo left, controls right */}
      {/* 3 columns (1fr | auto | 1fr) keep the nav truly centred whatever the logo/controls widths */}
      <div dir="ltr" className="mx-auto grid max-w-7xl grid-cols-[1fr_auto] items-center gap-3 px-4 sm:px-8 relative">
        <div className="justify-self-start"><Logo dark={dark} /></div>
        <nav dir={lang === "en" ? "ltr" : "rtl"} className={`absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-0.5 rounded-full p-1 text-[14px] font-semibold ring-1 transition-colors duration-300 xl:flex ${dark ? "bg-white/70 text-ink ring-ink/[.06] shadow-[0_2px_10px_-6px_rgba(5,17,39,.25)]" : "bg-black/20 text-white ring-white/20 backdrop-blur-md"}`}>
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} aria-current={active === n.id ? "location" : undefined} className={`${"wide" in n && n.wide ? "hidden " : ""}whitespace-nowrap rounded-full px-2.5 py-1.5 transition-colors duration-200 ${dark ? (active === n.id ? "bg-[#0B1A3D] text-white" : "hover:bg-sand-100 hover:text-gold-deep") : (active === n.id ? "bg-white text-ink" : "hover:bg-white/15")}`}>
              {n.l[lang]}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2 justify-self-end sm:gap-3">
          {/* Language dropdown */}
          <div ref={langDdRef} className="relative" dir="ltr">
            <button type="button" onClick={() => setLangDd(!langDd)} aria-haspopup="listbox" aria-expanded={langDd} aria-label={`${LANGS.find((l) => l.k === lang)?.l} · Language`}
              className={`flex items-center gap-1.5 rounded-full border py-1.5 pe-2.5 ps-3 text-xs font-bold transition-colors ${dark ? "border-sand-300 bg-white text-ink hover:border-gold" : "border-white/40 bg-black/25 text-white hover:bg-black/25"}`}>
              <Globe size={15} />{LANGS.find((l) => l.k === lang)?.l}
              <ChevronDown size={14} className={`transition-transform duration-200 ${langDd ? "rotate-180" : ""}`} />
            </button>
            {langDd && (
              <ul role="listbox" className="pop-in absolute end-0 top-full z-50 mt-2 w-40 rounded-2xl border border-sand-300 bg-white p-1.5 text-ink shadow-card">
                {LANGS.map((l) => {
                  const on = l.k === lang;
                  return (
                    <li key={l.k} role="option" aria-selected={on}>
                      <button type="button" onClick={() => { setLang(l.k as Lang); setLangDd(false); }}
                        className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-sm transition hover:bg-sand-100 ${on ? "font-bold text-gold-deep" : "font-semibold"}`}>
                        <span dir={l.k === "en" ? "ltr" : "rtl"}>{({ ar: "العربية", he: "עברית", en: "English" } as Record<string, string>)[l.k]}</span>
                        <span className="flex items-center gap-1.5 text-[11px] text-ink-soft">{l.l}{on && <Check size={14} className="text-gold-deep" />}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
          <a href="#plan-search" dir={lang === "en" ? "ltr" : "rtl"} className={`${gold} hidden items-center gap-2 whitespace-nowrap rounded-xl px-4 py-2.5 text-sm font-bold text-ink shadow-soft transition hover:-translate-y-0.5 hover:brightness-105 active:translate-y-0 sm:flex`}>
            {t.plan[lang]}<Arrow size={16} />
          </a>
          <button type="button" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-label="Menu"
            className={`grid h-10 w-10 place-items-center rounded-full transition focus-visible:outline-none xl:hidden ${dark ? "text-ink hover:bg-sand-100" : "bg-black/25 text-white hover:bg-black/25"}`}>
            {menu ? <X key="x" size={20} className="pop-in" /> : <Menu key="m" size={20} className="pop-in" />}
          </button>
        </div>
      </div>
      {menu && (
        <>
          {/* Full-screen sheet that continues the header surface. Links stacked in page order, slim rows so everything fits one screen. */}
          <nav dir={lang === "en" ? "ltr" : "rtl"} className="fade-in flex h-[calc(100dvh-60px)] flex-col overflow-y-auto overscroll-contain border-t border-ink/5 xl:hidden">
            <ul className="mx-auto grid w-full max-w-xl grid-cols-1 gap-1.5 px-4 pt-3">
              {NAV.map((n, i) => {
                const Icon = navIcons[n.id as keyof typeof navIcons] ?? Compass;
                const on = active === n.id;
                return (
                  <li key={n.id} className="fade-up" style={{ "--d": `${i * 30}ms` } as React.CSSProperties}>
                    <a href={`#${n.id}`} onClick={() => setMenu(false)} aria-current={on ? "location" : undefined}
                      className={`flex h-full items-center gap-3 rounded-2xl px-3 py-1.5 ring-1 transition active:scale-[.98] ${on ? "bg-ink text-white ring-ink" : "bg-white text-ink ring-sand-300/80 hover:ring-gold"}`}>
                      <span className={`grid size-8 shrink-0 place-items-center rounded-xl ${on ? "bg-white/10 text-[#D7B576]" : "bg-sand-100 text-gold-deep"}`}>
                        <Icon size={17} strokeWidth={1.9} />
                      </span>
                      <span className="min-w-0 flex-1 text-[15px] font-bold leading-tight">{n.l[lang]}</span>
                      <Arrow size={15} className={`shrink-0 ${on ? "text-[#D7B576]" : "text-ink-soft/40"}`} />
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="mx-auto mt-auto w-full max-w-xl px-4 pb-[max(env(safe-area-inset-bottom),16px)] pt-5">
              <a href="#plan-search" onClick={() => setMenu(false)} className={`${gold} flex items-center justify-center gap-2 rounded-2xl px-5 py-4 text-base font-extrabold text-ink shadow-soft transition active:scale-[.98]`}>
                {t.plan[lang]}<Arrow size={18} />
              </a>
              <div className="mt-3 flex items-center justify-between gap-2">
                {/* accessibility menu (opens the panel from components/A11yMenu.tsx) */}
                <button type="button" onClick={() => { setMenu(false); window.dispatchEvent(new Event("a11y-open")); }}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-2 text-[13.5px] font-bold text-ink ring-1 ring-sand-300 transition hover:ring-[#1B5FD9]">
                  <Accessibility size={17} className="text-[#1B5FD9]" />{a11yL[lang]}
                </button>
                <span className="flex items-center gap-1">
                  <span className="me-1 hidden items-center gap-1.5 text-xs font-semibold text-ink-soft xs:flex"><BadgeCheck size={15} className="text-gold-deep" />{t.certBadge[lang]}</span>
                  {SOCIAL.instagram && <a href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="grid h-9 w-9 place-items-center rounded-full text-ink-soft transition hover:bg-sand-100 hover:text-[#DD2A7B]"><Instagram size={18} /></a>}
                  {SOCIAL.facebook && <a href={SOCIAL.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="grid h-9 w-9 place-items-center rounded-full text-ink-soft transition hover:bg-sand-100 hover:text-[#1877F2]"><Facebook size={18} /></a>}
                </span>
              </div>
            </div>
          </nav>
        </>
      )}
    </header>
  );
}

const tabs = [
  { k: "packages", Icon: Palmtree },
  { k: "hotels", Icon: BedDouble },
  { k: "transfers", Icon: CarFront },
  { k: "honeymoon", Icon: Heart },
] as const;

// One field of the search bar. Desktop: segments of a single connected bar with hairline dividers.
// Phones: separate white tiles in a 2-column grid.
const seg = "group relative flex h-full w-full min-w-0 items-center gap-2.5 rounded-2xl border border-sand-300 bg-white px-3 py-2.5 text-start sm:gap-3 sm:px-3.5 sm:py-3 transition lg:gap-2.5 lg:border-transparent lg:bg-transparent lg:px-3 hover:bg-sand-50 aria-expanded:z-10 data-[open=true]:z-10 data-[open=true]:border-gold/50 data-[open=true]:bg-white data-[open=true]:shadow-[0_14px_40px_-16px_rgba(11,23,51,.35)] aria-expanded:border-gold/50 aria-expanded:bg-white aria-expanded:shadow-[0_14px_40px_-16px_rgba(11,23,51,.35)]";

function FieldBody({ icon: Icon, label, opt, value, placeholder, open }: { icon: React.ElementType; label: string; opt?: string; value?: string; placeholder?: string; open: boolean }) {
  return (
    <>
      <span className={`grid size-9 shrink-0 place-items-center rounded-xl transition-colors sm:size-10 lg:size-8 lg:rounded-lg lg:group-data-[compact=true]/bar:hidden ${open || value ? "bg-gradient-to-br from-[#F3E6C9] to-[#E8D2A4] text-gold-deep" : "bg-sand-100 text-ink-soft group-hover:text-gold-deep"}`}>
        <Icon size={18} strokeWidth={1.9} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[11.5px] font-semibold tracking-wide text-ink-soft">{label}{opt && <span className="font-normal lg:hidden"> {opt}</span>}</span>
        <span className={`mt-0.5 block truncate text-[14.5px] ${value ? "font-bold text-ink" : "text-ink-soft"}`}>{value || placeholder}</span>
      </span>
      <ChevronDown size={15} className={`hidden shrink-0 text-ink-soft/60 transition-transform sm:block lg:hidden duration-200 ${open ? "rotate-180 text-gold-deep" : ""}`} />
    </>
  );
}

function Select({ icon, label, opt, value, onChange, options, placeholder, wrap = "", align }: { icon: React.ElementType; label: string; opt?: string; value: string; onChange: (v: string) => void; options: Opt[]; placeholder?: string; wrap?: string; align?: "start" | "end" }) {
  return (
    <Dropdown value={value} onChange={onChange} options={options} title={label} rootClassName={`min-w-0 ${wrap}`} align={align} className={seg}>
      {(s, open) => <FieldBody icon={icon} label={label} opt={opt} value={s?.label} placeholder={placeholder} open={open} />}
    </Dropdown>
  );
}

// Open/close state for a custom popover: closes on outside click and Escape.
function usePopover() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const h = (e: MouseEvent) => { const n = e.target as Node; if (ref.current && !ref.current.contains(n) && !sheet.current?.contains(n)) setOpen(false); };
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", h);
    document.addEventListener("keydown", k);
    return () => { document.removeEventListener("mousedown", h); document.removeEventListener("keydown", k); };
  }, [open]);
  return { open, setOpen, ref, sheet };
}

function Stepper({ label, sub, value, min, max, onChange }: { label: string; sub: string; value: number; min: number; max: number; onChange: (n: number) => void }) {
  const btn = "grid size-9 place-items-center rounded-full border border-sand-300 text-lg font-bold text-ink transition hover:border-gold hover:text-gold-deep disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-sand-300 disabled:hover:text-ink";
  return (
    <div className="flex items-center justify-between gap-6 py-3">
      <div><div className="text-[15px] font-bold text-ink">{label}</div><div className="text-xs text-ink-soft">{sub}</div></div>
      <div className="flex items-center gap-3">
        <button type="button" className={btn} disabled={value <= min} onClick={() => onChange(value - 1)} aria-label={`${label} −`}>−</button>
        <span className="w-5 text-center text-[15px] font-bold tabular-nums" aria-live="polite">{value}</span>
        <button type="button" className={btn} disabled={value >= max} onClick={() => onChange(value + 1)} aria-label={`${label} +`}>+</button>
      </div>
    </div>
  );
}

// Airport / city autocomplete (transfer pick-up / drop-off, departure city), styled like the other segments.
const tile = "grid size-9 sm:size-10 shrink-0 place-items-center rounded-xl transition-colors lg:size-8 lg:rounded-lg lg:group-data-[compact=true]/bar:hidden";
function PlaceField({ wrap = "", ...props }: Omit<React.ComponentProps<typeof PlaceInput>, "className" | "tileClass"> & { wrap?: string }) {
  return (
    <div className={`min-w-0 ${wrap}`}>
      <PlaceInput {...props} tileClass={tile} className={`${seg} focus-within:z-10 focus-within:border-gold/50 focus-within:bg-white focus-within:shadow-[0_14px_40px_-16px_rgba(11,23,51,.35)]`} />
    </div>
  );
}

// Field that opens a custom panel (calendar, guest counters).
function PopField({ icon, label, value, placeholder, wrap = "", align = "start", children }: { icon: React.ElementType; label: string; value: string; placeholder?: string; wrap?: string; align?: "start" | "end"; children: (close: () => void) => React.ReactNode }) {
  const p = usePopover();
  const phone = useIsPhone();
  return (
    <div ref={p.ref} className={`relative min-w-0 ${wrap}`}>
      <button type="button" onClick={() => p.setOpen(!p.open)} aria-expanded={p.open} className={seg}>
        <FieldBody icon={icon} label={label} value={value} placeholder={placeholder} open={p.open} />
      </button>
      {p.open && phone && (
        <Sheet ref={p.sheet} title={label} onClose={() => p.setOpen(false)}>
          <div className="[&>*]:mx-auto">{children(() => p.setOpen(false))}</div>
        </Sheet>
      )}
      {p.open && !phone && (
        <div className={`pop-in absolute top-full z-30 mt-2 rounded-3xl border border-sand-300 bg-white p-4 shadow-card ${align === "end" ? "end-0" : "end-0 lg:start-0 lg:end-auto"}`}>
          {children(() => p.setOpen(false))}
        </div>
      )}
    </div>
  );
}

const TIMES = Array.from({ length: 48 }, (_, i) => `${String(Math.floor(i / 2)).padStart(2, "0")}:${i % 2 ? "30" : "00"}`);
type Tab = (typeof tabs)[number]["k"];
const EMPTY = { dest: "", from: "", start: "", end: "", n: 2, kids: 0, rooms: 1, bags: 2, budget: "", stay: "", night: "", pickup: "", drop: "", time: "", vehicle: "", round: false };

function SearchCard() {
  const { lang } = useLang();
  const [tab, setTab] = useState<Tab>("packages");
  const [kind, setKind] = useState("0");
  const [f, setF] = useState(EMPTY);
  const set = (patch: Partial<typeof EMPTY>) => setF((x) => ({ ...x, ...patch }));

  // "Plan my trip" buttons elsewhere (lib/plan.ts): scroll up here, fill the destination if given, and glow briefly
  // so the visitor sees where to start. Plain links to #plan-search (scrolled by AnchorScroll) just trigger the glow.
  const [glow, setGlow] = useState(false);
  useEffect(() => {
    let t1 = 0;
    const flash = () => { setGlow(true); clearTimeout(t1); t1 = window.setTimeout(() => setGlow(false), 2200); };
    const onPlan = (e: Event) => {
      const dest = (e as CustomEvent<{ dest?: string }>).detail?.dest;
      if (dest) { setTab((k) => (k === "transfers" ? "packages" : k)); setF((x) => ({ ...x, dest })); }
      const el = document.getElementById("plan-search");
      if (el) scrollTo({ top: Math.max(0, el.getBoundingClientRect().top + scrollY - 84), behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      flash();
    };
    const onLink = (e: MouseEvent) => { if ((e.target as HTMLElement).closest('a[href="#plan-search"]')) flash(); };
    window.addEventListener(PLAN_EVENT, onPlan);
    document.addEventListener("click", onLink);
    return () => { window.removeEventListener(PLAN_EVENT, onPlan); document.removeEventListener("click", onLink); clearTimeout(t1); };
  }, []);

  const opt =(list: readonly Record<Lang, string>[], i: string) => (i === "" ? "" : list[Number(i)][lang]);
  const dates = f.start ? fmtRange(f.start, tab === "transfers" && !f.round ? "" : f.end, lang) : "";
  const count = (n: number, one: string, many: string) => (n === 1 ? one : `${n} ${many}`);
  const people = f.kids ? `${count(f.n, t.fAdult1[lang], t.fAdults[lang])} · ${count(f.kids, t.fKid1[lang], t.fKids[lang])}` : `${f.n} ${t.fTravN[lang]}`;
  const guests = `${f.n + f.kids} ${t.fTravN[lang]} · ${count(f.rooms, t.hRoom1[lang], t.hRooms[lang])}`;
  const pax = `${f.n + f.kids} ${t.fTravN[lang]} · ${f.bags} ${t.tBags[lang]}`;

  const switchTab = (k: Tab) => { setTab(k); set({ start: "", end: "" }); };

  // Panels with +/- counters (travellers, guests & rooms, passengers & suitcases).
  const counters = (rows: [string, string, number, number, number, (n: number) => void][], close: () => void) => (
    <div className="w-full lg:w-[300px]">
      <div className="divide-y divide-sand-300">
        {rows.map(([label, sub, value, min, max, onChange]) => <Stepper key={label} label={label} sub={sub} value={value} min={min} max={max} onChange={onChange} />)}
      </div>
      <button type="button" onClick={close} className="mt-2 w-full rounded-xl bg-ink py-2.5 text-sm font-bold text-white transition hover:bg-ink/90">{t.fDone[lang]}</button>
    </div>
  );
  const adultsRow: [string, string, number, number, number, (n: number) => void] = [t.fAdults[lang], t.fAdultsD[lang], f.n, 1, 16, (n) => set({ n })];
  const kidsRow: [string, string, number, number, number, (n: number) => void] = [t.fKids[lang], t.fKidsD[lang], f.kids, 0, 8, (kids) => set({ kids })];

  const calendar = (labels: [string, string] | undefined, single = false) => (close: () => void) => (
    <Calendar start={f.start} end={f.end} lang={lang} single={single} labels={labels} onChange={(start, end) => set({ start, end })} onDone={close} />
  );

  const destField = (label = t.fDestination[lang], ph = t.fDestPh[lang]) => (
    <PlaceField icon={MapPin} label={label} value={f.dest} onChange={(v) => set({ dest: v })} placeholder={ph} popular={POPULAR_DEST} mode="dest" lang={lang} wrap="col-span-2 lg:col-span-1 lg:flex-[1.35]" />
  );
  const fromField = <PlaceField icon={PlaneTakeoff} label={t.fFrom[lang]} value={f.from} onChange={(v) => set({ from: v })} placeholder={t.plFromPh[lang]} popular={POPULAR_FROM} mode="airports" lang={lang} wrap="lg:flex-1" />;
  const stayField = (label: string) => (
    <Select icon={Hotel} label={label} value={f.stay} onChange={(v) => set({ stay: v })} placeholder={t.hStayPh[lang]}
      options={t.quizStay.map((s, i) => ({ value: String(i), label: s.l[lang] }))} wrap="lg:flex-1" />
  );
  const budgetField = <Select icon={Wallet} label={t.fBudget[lang]} opt={t.optional[lang]} value={f.budget} onChange={(v) => set({ budget: v })} placeholder={t.fBudgetPh[lang]} options={t.budgets.map((b, i) => ({ value: String(i), label: b[lang] }))} align="end" wrap="lg:flex-1" />;

  const fields: Record<Tab, React.ReactNode[]> = {
    packages: [
      destField(),
      <Select key="kind" icon={Sparkles} label={t.fKind[lang]} value={kind} onChange={setKind} align="end" options={t.tailor.map((x, i) => ({ value: String(i), label: x[lang] }))} wrap="col-span-2 sm:hidden" />,
      fromField,
      <PopField key="d" icon={CalendarDays} label={t.fDates[lang]} value={dates} placeholder={t.fDatesPh[lang]} wrap="lg:flex-[1.2]">{calendar(undefined)}</PopField>,
      <PopField key="p" icon={Users} label={t.fTrav[lang]} value={people} wrap="lg:flex-1">{(c) => counters([adultsRow, kidsRow], c)}</PopField>,
      budgetField,
    ],
    hotels: [
      destField(t.hCity[lang], t.hCityPh[lang]),
      <PopField key="d" icon={CalendarDays} label={t.hDates[lang]} value={dates} placeholder={t.fDatesPh[lang]} wrap="lg:flex-[1.2]">{calendar([t.hIn[lang], t.hOut[lang]])}</PopField>,
      <PopField key="g" icon={Users} label={t.hGuests[lang]} value={guests} wrap="lg:flex-[1.15]">{(c) => counters([adultsRow, kidsRow, [t.hRooms[lang], t.hRoomsD[lang], f.rooms, 1, 8, (rooms) => set({ rooms })]], c)}</PopField>,
      stayField(t.hStay[lang]),
      <Select key="night" icon={Wallet} label={t.hNight[lang]} opt={t.optional[lang]} value={f.night} onChange={(v) => set({ night: v })} placeholder={t.fBudgetPh[lang]} options={t.hNightOpts.map((b, i) => ({ value: String(i), label: b[lang] }))} align="end" wrap="lg:flex-1" />,
    ],
    transfers: [
      <PlaceField key="pu" icon={MapPin} label={t.tPickup[lang]} value={f.pickup} placeholder={t.tPlacePh[lang]} onChange={(v) => set({ pickup: v })} popular={POPULAR_PICKUP} lang={lang} wrap="col-span-2 lg:col-span-1 lg:flex-[1.3]" />,
      <PlaceField key="do" icon={Flag} label={t.tDrop[lang]} value={f.drop} placeholder={t.tPlacePh[lang]} onChange={(v) => set({ drop: v })} popular={POPULAR_PICKUP} lang={lang} wrap="col-span-2 lg:col-span-1 lg:flex-[1.3]" />,
      <PopField key="d" icon={CalendarDays} label={f.round ? t.tDates[lang] : t.tDate[lang]} value={dates} placeholder={f.round ? t.fDatesPh[lang] : t.tDatePh[lang]} wrap="lg:flex-1">{calendar([t.tOut[lang], t.tBack[lang]], !f.round)}</PopField>,
      <Select key="tm" icon={Clock} label={t.tTime[lang]} value={f.time} onChange={(v) => set({ time: v })} placeholder={t.tTimePh[lang]} options={TIMES.map((x) => ({ value: x, label: x }))} wrap="lg:flex-[.8]" />,
      <PopField key="px" icon={Luggage} label={t.tPax[lang]} value={pax} wrap="lg:flex-[1.35]">{(c) => counters([adultsRow, kidsRow, [t.tBags[lang], t.tBagsD[lang], f.bags, 0, 20, (bags) => set({ bags })]], c)}</PopField>,
      <Select key="vh" icon={CarFront} label={t.tVehicle[lang]} value={f.vehicle} onChange={(v) => set({ vehicle: v })} placeholder={t.tVehiclePh[lang]} options={t.tVehicles.map((v, i) => ({ value: String(i), label: v[lang] }))} align="end" wrap="lg:flex-1" />,
    ],
    honeymoon: [
      destField(),
      fromField,
      <PopField key="d" icon={CalendarDays} label={t.fDates[lang]} value={dates} placeholder={t.fDatesPh[lang]} wrap="lg:flex-[1.2]">{calendar(undefined)}</PopField>,
      stayField(t.mStay[lang]),
      budgetField,
    ],
  };

  function inquire() {
    const tabName = t.tabs[tab][lang];
    const type = tab === "packages" ? `${tabName} · ${t.tailor[Number(kind)][lang]}` : tab === "transfers" ? `${tabName} · ${f.round ? t.tRound[lang] : t.tOneWay[lang]}` : tabName;
    const trip: Record<string, string> = { src: "planner", type, dates };
    if (tab === "transfers") Object.assign(trip, { pickup: f.pickup, drop: f.drop, time: f.time, travellers: String(f.n + f.kids), bags: String(f.bags), vehicle: opt(t.tVehicles, f.vehicle) });
    else Object.assign(trip, { dest: f.dest });
    if (tab === "packages") Object.assign(trip, { from: f.from, travellers: f.kids ? people : String(f.n), budget: opt(t.budgets, f.budget) });
    if (tab === "hotels") Object.assign(trip, { travellers: f.kids ? people : String(f.n), rooms: String(f.rooms), stay: f.stay === "" ? "" : t.quizStay[Number(f.stay)].l[lang], budget: opt(t.hNightOpts, f.night) && `${opt(t.hNightOpts, f.night)} / ${t.hNight[lang]}` });
    if (tab === "honeymoon") Object.assign(trip, { from: f.from, travellers: "2", stay: f.stay === "" ? "" : t.quizStay[Number(f.stay)].l[lang], budget: opt(t.budgets, f.budget) });
    for (const k of Object.keys(trip)) if (!trip[k]) delete trip[k];

    // Readable summary in the visitor's language, pre-filled into the contact form's message box.
    const msg = [`Masia · ${type}`, ...Object.entries(trip).filter(([k]) => !["src", "type"].includes(k)).map(([, v]) => v)].join("\n");
    // The contact form has its own destination list: pre-select it when the typed place matches one ("פוקט, תאילנד" → Phuket).
    const head = f.dest.split(/[,–]/)[0].trim();
    const formDest = tab === "transfers" || !head ? "" : t.destOpts.find((o) => [o.en, o.he, o.ar].some((x) => x.startsWith(head)))?.en ?? "";
    window.dispatchEvent(new CustomEvent("tv-prefill", { detail: { msg, dest: formDest, trip } }));
    goToContact();
  }

  const row = fields[tab];
  return (
    // id="plan-search": "Plan my trip" buttons elsewhere on the page scroll back up to this form (scroll-mt leaves room for the header)
    <div id="plan-search" className="fade-up relative z-20 mx-auto -mt-[270px] max-w-[1320px] scroll-mt-24 px-3 sm:-mt-[270px] sm:px-6 lg:-mt-[286px]" style={{ "--d": "250ms" } as React.CSSProperties}>
      <div className={`rounded-[28px] border border-white/70 bg-white/[.97] p-3.5 shadow-[0_30px_80px_-30px_rgba(11,23,51,.45)] backdrop-blur-xl transition-shadow duration-700 sm:p-5 ${glow ? "ring-4 ring-[#D7B576]/70 shadow-[0_0_0_10px_rgba(215,181,118,.18),0_30px_80px_-30px_rgba(11,23,51,.45)]" : "ring-1 ring-ink/[.04]"}`}>
        {/* Tabs: segmented control + an option that depends on the tab */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div role="tablist" className="no-scrollbar flex w-full gap-1 overflow-x-auto rounded-2xl bg-sand-100 p-1 sm:w-auto">
            {tabs.map(({ k, Icon }) => (
              <button type="button" role="tab" aria-selected={tab === k} key={k} onClick={() => switchTab(k)}
                className={`flex flex-1 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl px-3.5 py-2 text-[14px] font-bold transition-all sm:flex-none sm:px-4 ${tab === k ? "bg-white text-ink shadow-[0_2px_10px_-2px_rgba(11,23,51,.18)]" : "text-ink-soft hover:text-ink"}`}>
                <Icon size={17} className={tab === k ? "text-gold-deep" : ""} />{t.tabs[k][lang]}
              </button>
            ))}
          </div>
          {tab === "packages" && (
            <Dropdown value={kind} onChange={setKind} align="end" options={t.tailor.map((x, i) => ({ value: String(i), label: x[lang] }))}
              rootClassName="hidden sm:block"
              className="flex items-center gap-2 rounded-full border border-sand-300 bg-white py-2 pe-3 ps-3.5 text-[13.5px] font-bold text-ink transition hover:border-gold/60 aria-expanded:border-gold aria-expanded:ring-4 aria-expanded:ring-gold/15">
              {(s, open) => <><Sparkles size={15} className="text-gold-deep" />{s?.label}<ChevronDown size={15} className={`shrink-0 text-ink-soft transition-transform duration-200 ${open ? "rotate-180" : ""}`} /></>}
            </Dropdown>
          )}
          {tab === "transfers" && (
            <div role="radiogroup" className="flex w-full rounded-full border border-sand-300 bg-white p-1 sm:w-auto">
              {([false, true] as const).map((r) => (
                <button type="button" role="radio" aria-checked={f.round === r} key={String(r)} onClick={() => set({ round: r, end: "" })}
                  className={`flex-1 rounded-full px-4 py-1.5 text-[13.5px] font-bold transition sm:flex-none ${f.round === r ? "bg-ink text-white" : "text-ink-soft hover:text-ink"}`}>
                  {r ? t.tRound[lang] : t.tOneWay[lang]}
                </button>
              ))}
            </div>
          )}
          {tab === "honeymoon" && (
            <span className="hidden items-center gap-2 rounded-full bg-gold/15 px-3.5 py-2 text-[13.5px] font-bold text-gold-deep sm:flex"><Heart size={15} className="fill-gold-deep/20" />2 {t.fTravN[lang]}</span>
          )}
        </div>

        {/* Search bar */}
        <div key={tab} data-compact={tab === "transfers"} className="group/bar fade-in mt-3.5 grid grid-cols-2 gap-2 sm:mt-4 lg:flex lg:items-stretch lg:gap-0 lg:rounded-[22px] lg:border lg:border-sand-300 lg:bg-white lg:p-1.5 lg:shadow-[inset_0_1px_0_rgba(255,255,255,.8)]">
          {row.map((el, i) => (
            <Fragment key={i}>
              {i > 0 && !(tab === "packages" && i === 1) && <span aria-hidden className="my-3 hidden w-px shrink-0 bg-sand-300 lg:block" />}
              {el}
            </Fragment>
          ))}
          <button type="button" onClick={inquire}
            className="group/cta relative col-span-2 flex min-w-0 items-center justify-center gap-2.5 overflow-hidden rounded-2xl bg-ink px-6 py-3.5 text-[15px] font-bold text-white shadow-[0_12px_30px_-12px_rgba(11,23,51,.7)] transition hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-14px_rgba(11,23,51,.8)] active:translate-y-0 lg:ms-1.5 lg:shrink-0 lg:rounded-[18px] lg:px-5">
            <span aria-hidden className="absolute inset-0 bg-gradient-to-r from-[#16295A] to-ink opacity-0 transition-opacity group-hover/cta:opacity-100" />
            <Mail size={18} className="relative shrink-0 text-gold" />
            <span className="relative whitespace-nowrap">{t.wa[lang]}</span>
            {lang === "en" ? <ArrowRight size={17} className="relative shrink-0 text-gold transition-transform group-hover/cta:translate-x-0.5" /> : <ArrowLeft size={17} className="relative shrink-0 text-gold transition-transform group-hover/cta:-translate-x-0.5" />}
          </button>
        </div>

      </div>
    </div>
  );
}

const featIcons = { tag: Tag, wa: MessageCircle, shield: ShieldCheck, cal: CalendarCheck2 } as const;
function Features() {
  const { lang } = useLang();
  return (
    // relative z-10: on desktop the search card is pulled up into the hero, so this row overlaps the photo's bottom edge
    <div className="relative z-10 mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:pt-[150px]">
      {/* Soft white cards: 2 per row on phones, 4 in a row on desktop (icon beside the text there) */}
      <ul data-reveal className="grid grid-cols-2 gap-2.5 lg:grid-cols-4 lg:gap-4">
        {t.features.map((x) => {
          const Icon = featIcons[x.k as keyof typeof featIcons];
          return (
            <li key={x.k} className="flex flex-col items-center gap-2 rounded-2xl bg-gradient-to-b from-white to-white/40 px-3 py-4 text-center lg:flex-row lg:items-center lg:gap-3.5 lg:bg-white lg:bg-none lg:p-5 lg:text-start lg:shadow-soft lg:ring-1 lg:ring-sand-300/70">
              <Icon size={22} strokeWidth={1.5} className="shrink-0 text-gold-deep" />
              <div className="min-w-0">
                <p className="text-[14px] font-bold leading-tight sm:text-[15px]">{x.t[lang]}</p>
                <p className="mt-1 text-[12.5px] leading-snug text-ink-soft sm:text-[13px]">{x.d[lang]}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

// Ready-made packages: same infinite carousel as Destinations; the centred card opens the package pop-up.
type Pk = (typeof PACKAGES)[number];
function PackagesRow() {
  const { lang } = useLang();
  const [sel, setSel] = useState<Pk | null>(null);
  const Arrow = lang === "en" ? ArrowRight : ArrowLeft;
  return (
    <div className="mt-7 sm:mt-9 short:mt-4">
      <Carousel items={PACKAGES} keyOf={(pk) => pk.id} nameOf={(pk) => t.pk[pk.id as keyof typeof t.pk].n[lang]} label={t.pkTag[lang]}
        paused={!!sel} onOpen={setSel}
        render={(pk, on) => {
          const d = t.pk[pk.id as keyof typeof t.pk];
          return (
            <>
              <Image src={`/img/${pk.img}.jpg`} alt="" fill draggable={false} sizes="(max-width:640px) 80vw, (max-width:1024px) 42vw, 400px"
                className="pointer-events-none object-cover"
                style={{ transform: `scale(${on ? 1.02 : 1.15})`, transition: `transform 1400ms ${EASE}` }} />
              <div className="absolute inset-0 bg-gradient-to-t from-[#051127]/90 via-[#051127]/20 to-transparent" />
              <div className="absolute inset-0 bg-[#051127]" style={{ opacity: on ? 0 : 0.35, transition: `opacity ${GLIDE_MS}ms ${EASE}` }} />
              {/* top: special-deal label (who it's for), or the theme badge for packages without a deal */}
              {/* country chip (same style as the destination cards) above the offer pill */}
              <div className="absolute start-5 top-5 z-10 flex flex-col items-start gap-2">
                {PKG_COUNTRY[pk.id] && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink backdrop-blur"
                    style={{ opacity: on ? 1 : 0, transform: `translateY(${on ? 0 : -8}px)`, transition: `all 600ms ${EASE} ${on ? 250 : 0}ms` }}>
                    <Flags codes={PKG_COUNTRY[pk.id].flags} size={12} />{PKG_COUNTRY[pk.id].c[lang]}
                  </span>
                )}
                {pk.deal ? <DealTag deal={pk.deal} on={on} className="relative" /> : (
                  <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink backdrop-blur"
                    style={{ opacity: on ? 1 : 0, transform: `translateY(${on ? 0 : -8}px)`, transition: `all 600ms ${EASE} ${on ? 250 : 0}ms` }}>{d.badge[lang]}</span>
                )}
              </div>
              <div className="absolute inset-x-0 bottom-0 p-6 text-white lg:p-5">
                {pk.deal && <p className="mb-1.5 flex items-center gap-1.5 text-[13px] font-bold text-[#E9CF98]"><Sparkles size={13} />{d.badge[lang]}</p>}
                <h3 className="text-3xl font-extrabold leading-tight sm:text-4xl lg:text-[1.7rem]">{d.n[lang]}</h3>
                <div className="grid" style={{ gridTemplateRows: on ? "1fr" : "0fr", opacity: on ? 1 : 0, transition: `grid-template-rows 700ms ${EASE}, opacity 500ms ${EASE} ${on ? 300 : 0}ms` }}>
                  <div className="overflow-hidden">
                    <p className="mt-2 line-clamp-2 max-w-md text-sm leading-relaxed text-white/85">{d.s[lang]}</p>
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full bg-gold px-3 py-1 text-xs font-bold text-ink"><Moon size={12} />{pk.nights} {t.pkNights[lang]}</span>
                      <span className="flex items-center gap-1.5 rounded-full bg-white py-1.5 pe-1.5 ps-3.5 text-[13px] font-bold text-ink transition group-hover:bg-gold">
                        {t.view[lang]}<span className="grid h-7 w-7 place-items-center rounded-full bg-ink/10 transition duration-300 group-hover:-rotate-45 rtl:group-hover:rotate-45"><Arrow size={15} /></span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </>
          );
        }} />
      {sel &&<PackageModal pk={sel} onClose={() => setSel(null)} />}
    </div>
  );
}

// Exclusive offers sign-up: a slim banner under the packages carousel.
function Exclusive() {
  const { lang } = useLang();
  const [s, setS] = useState<"idle" | "busy" | "ok" | "err">("idle");
  const Arrow = lang === "en" ? ArrowRight : ArrowLeft;
  async function go(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = new FormData(e.currentTarget).get("email");
    if (!FORM_ENDPOINT) return setS("err");
    setS("busy");
    try {
      const r = await fetch(FORM_ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ kind: "newsletter", email, lang, _subject: "Masia: exclusive offers signup" }) });
      setS(r.ok ? "ok" : "err");
    } catch { setS("err"); }
  }
  const icons = [Percent, Mail, Star];
  return (
    <div data-reveal className="relative grid gap-5 overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-[#16295A] via-[#0B1A3D] to-[#051127] p-5 text-start text-white shadow-soft sm:p-7 lg:grid-cols-[1fr_1fr_minmax(0,360px)] lg:items-center lg:gap-8">
      <Mark className="pointer-events-none absolute -bottom-6 -end-6 h-40 w-40 text-white/10" />
      <div className="relative">
        <h3 className="text-2xl font-extrabold">{t.exH[lang]}</h3>
        <p className="mt-1 text-sm text-white/80">{t.exD[lang]}</p>
      </div>
      <ul className="relative flex flex-wrap gap-x-5 gap-y-2 text-[13px] lg:flex-col">
        {t.exList.map((x, i) => { const I = icons[i]; return <li key={i} className="flex items-center gap-2"><I size={14} className="text-[#D7B576]" />{x[lang]}</li>; })}
      </ul>
      <form onSubmit={go} className="relative">
        <div className="flex items-center gap-2 rounded-full bg-white/10 p-1 ring-1 ring-white/25 transition focus-within:ring-[#D7B576]">
          <input name="email" type="email" required dir="ltr" placeholder={t.email[lang]} className="min-w-0 flex-1 bg-transparent px-4 py-2 text-sm outline-none placeholder:text-white/55" />
          <button disabled={s === "busy"} aria-label="Subscribe" className={`${gold} grid h-10 w-10 shrink-0 place-items-center rounded-full text-ink transition hover:scale-105 disabled:opacity-60`}><Arrow size={16} /></button>
        </div>
        <p role="status" className="mt-1 h-4 text-xs text-[#D7B576]">{s === "ok" ? t.sent[lang] : s === "err" ? t.err[lang] : ""}</p>
      </form>
    </div>
  );
}

const trustIcons = { cert: BadgeCheck, secure: LockKeyhole, price: ReceiptText } as const;

// Rotating "certified" seal with the Masia jet in the middle.
function Seal() {
  return (
    <div className="relative mx-auto hidden h-36 w-36 shrink-0 place-items-center sm:grid sm:h-44 sm:w-44">
      <div className="absolute inset-0 rounded-full bg-[#D7B576]/10 ring-1 ring-[#D7B576]/30" />
      <svg viewBox="0 0 200 200" style={{ direction: "ltr" }} className="seal-spin absolute inset-0 h-full w-full text-[#D7B576]" aria-hidden>
        <defs><path id="seal-ring" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" /></defs>
        <text className="fill-current font-brand text-[13px] font-semibold" textLength="488" lengthAdjust="spacing">
          <textPath href="#seal-ring">CERTIFIED TRAVEL AGENCY · MASIA · GLOBAL JOURNEY ·</textPath>
        </text>
      </svg>
      <div className="grid h-20 w-20 place-items-center rounded-full bg-gradient-to-br from-[#D7B576] to-[#9C7442] shadow-[0_10px_40px_-8px_rgba(215,181,118,.6)] sm:h-24 sm:w-24">
        <Mark className="h-11 w-11 text-[#0B1A3D] sm:h-12 sm:w-12" />
      </div>
    </div>
  );
}

export function Trust() {
  const { lang } = useLang();
  return (
    <section id="trust" className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 sm:pt-24">
      <div className="grid gap-4 lg:grid-cols-[1.35fr_1fr]">
        {/* Feature tile */}
        <div data-reveal className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#16295A] via-[#0B1A3D] to-[#051127] p-6 text-white shadow-card sm:p-10">
          <div className="pointer-events-none absolute -end-24 -top-24 h-80 w-80 rounded-full bg-[#D7B576]/15 blur-3xl" />
          <div className="pointer-events-none absolute inset-0 opacity-[.06] [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:22px_22px]" />

          <div className="relative flex flex-col gap-8 sm:flex-row sm:items-center">
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#D7B576]/50 bg-[#D7B576]/10 px-3.5 py-1.5 text-xs font-bold text-[#D7B576]">
                  <ShieldCheck size={15} />{t.certBadge[lang]}
                </span>
                <span className="flex gap-0.5 text-[#D7B576]" aria-label="5 stars">
                  {[0, 1, 2, 3, 4].map((n) => <Star key={n} size={17} fill="currentColor" strokeWidth={0} />)}
                </span>
              </div>
              <h2 className="mt-4 font-brand text-[1.75rem] font-semibold leading-[1.15] sm:mt-5 sm:text-[2.6rem]">{t.trustH[lang]}</h2>
              <p className="mt-3 max-w-lg text-white/70">{t.trustL[lang]}</p>
              <p className="mt-5 inline-flex items-center gap-2 rounded-2xl bg-white/[.07] px-4 py-2.5 text-sm font-semibold ring-1 ring-white/10 sm:mt-6">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-gradient-to-br from-[#D7B576] to-[#C2935F] text-ink"><Star size={14} fill="currentColor" strokeWidth={0} /></span>
                {t.trustStars[lang]}
              </p>
            </div>
            <Seal />
          </div>
        </div>

        {/* Promise tiles */}
        <div className="grid gap-2.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-1">
          {t.trust.map((x, i) => {
            const Icon = trustIcons[x.k as keyof typeof trustIcons];
            return (
              <div key={x.k} data-reveal style={{ "--d": `${i * 90}ms` } as React.CSSProperties}
                className="group flex items-center gap-4 rounded-2xl border border-sand-300 bg-white p-4 shadow-soft transition duration-300 sm:items-start sm:rounded-3xl sm:p-5 hover:-translate-y-0.5 hover:border-gold/50 hover:shadow-card sm:flex-col lg:flex-row lg:items-center">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-[#D7B576] to-[#C2935F] text-ink shadow-soft transition duration-300 group-hover:-rotate-6 sm:h-12 sm:w-12">
                  <Icon size={22} />
                </span>
                <div>
                  <h3 className="font-extrabold">{x.t[lang]}</h3>
                  <p className="mt-0.5 text-[13px] leading-relaxed text-ink-soft">{x.d[lang]}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Top() {
  const { lang } = useLang();
  const slides = useHeroSlides();
  return (
    <>
      <section className="relative h-[720px] overflow-hidden sm:h-[780px] wide:h-[max(780px,86svh)]">
        <HeroBackdrop cur={slides.cur} prev={slides.prev} />
        {/* Overlays: dark top for the menu, soft focus behind the title, vivid middle. The photo ends on a clean rounded edge (no milky fade). */}
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#051127]/70 to-transparent" />
                <div className="absolute inset-0 bg-[radial-gradient(60%_42%_at_50%_42%,rgba(5,17,39,.4),transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_40%,transparent_60%,rgba(5,17,39,.2))]" />
        {/* slightly deeper photo behind the search card */}
        <div className="absolute inset-x-0 bottom-0 h-[38%] bg-gradient-to-b from-transparent to-[#051127]/30" />
        {/* short, eased fade into the page at the very bottom (short enough that it never turns milky) */}
        <div className="absolute inset-x-0 bottom-0 h-8 bg-[linear-gradient(to_bottom,transparent,rgba(248,246,241,.2)_60%,#F8F6F1)] sm:h-10" />
        <Nav />
        <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 pb-[236px] pt-14 text-center">
          
          <h1 style={{ "--d": "80ms" } as React.CSSProperties} className="fade-up text-[22vw] leading-none drop-shadow-[0_6px_28px_rgba(0,0,0,.45)] sm:text-[150px] wide:text-[160px]">
            <Wordmark className="font-light" sizes="(max-width:640px) 70vw, 480px" priority /><span className="sr-only">Masia</span>
          </h1>
          <p style={{ "--d": "120ms" } as React.CSSProperties} className="fade-up mt-3 font-brand text-sm font-light tracking-[.5em] text-[#D7B576] drop-shadow-[0_1px_6px_rgba(0,0,0,.5)] sm:text-lg" dir="ltr">global journey</p>
          <p style={{ "--d": "160ms" } as React.CSSProperties} className="fade-up mt-2 max-w-xl text-base font-medium sm:max-w-none sm:whitespace-nowrap text-white drop-shadow-[0_2px_10px_rgba(0,0,0,.55)] sm:text-xl">{t.heroSub[lang]}</p>
          <HeroDots cur={slides.cur} go={slides.go} />
        </div>
      </section>
      <SearchCard />
      <Features />
    </>
  );
}

// Airline partners strip (home page, above Destinations).
export function PartnersStrip() {
  return SHOW_PARTNERS ? <Partners /> : null;
}

// Ready-made packages: heading + swipe row.
export function Packages() {
  const { lang } = useLang();
  return (
    <>
      <div id="packages" className="mx-auto max-w-7xl px-4 pt-10 text-center sm:px-6 sm:pt-12 sm:text-start">
        <div data-reveal className="mx-auto max-w-2xl sm:mx-0">
          <span className="inline-block rounded-full bg-ink px-4 py-1.5 text-xs font-semibold text-sand-50">{SHOW_DEALS && <Tag size={13} className="-mt-0.5 me-1.5 inline text-[#D7B576]" />}{(SHOW_DEALS ? t.pkDealsTag : t.pkTag)[lang]}</span>
          <h2 className="mt-4 text-3xl font-extrabold leading-tight sm:text-5xl short:mt-3 short:text-4xl">{(SHOW_DEALS ? t.pkDealsHead : t.pkHead)[lang]}</h2>
          <p className="mt-3 text-ink-soft sm:text-lg short:mt-2 short:text-base">{(SHOW_DEALS ? t.pkDealsSub : t.pkSub)[lang]}</p>
        </div>
      </div>
      <PackagesRow />
    </>
  );
}
