"use client";
import { useEffect, useRef, useState } from "react";
import {
  Palmtree, Compass, MapPin, Sparkles, ShieldCheck, Landmark, Users, Stamp, Instagram, MessageCircle,
  HelpCircle, MessageSquareQuote, Search, Mail, ChevronDown, Check,
} from "lucide-react";
import { SECTIONS, here } from "@/lib/sections";
import { useLang } from "@/lib/lang";

const icons: Record<string, typeof Palmtree> = {
  packages: Palmtree, quiz: Compass, destinations: MapPin, services: Sparkles, trust: ShieldCheck, jewish: Landmark,
  about: Users, visa: Stamp, instagram: Instagram, "whatsapp-deals": MessageCircle, faq: HelpCircle,
  reviews: MessageSquareQuote, "book-yourself": Search, contact: Mail,
};

// "You are here" pill under the header: names the section on screen in large, clear text,
// and opens a list of every section to jump to. Built for visitors who find long pages confusing.
export function SectionIndicator() {
  const { lang } = useLang();
  const [cur, setCur] = useState(-1);
  const [top, setTop] = useState(64);
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const header = document.querySelector("header");
      const hb = header ? header.getBoundingClientRect().bottom : 64;
      const line = hb + 90; // a section counts as "current" once its top passes just under the header
      const vh = window.innerHeight, atEnd = window.scrollY + vh >= document.documentElement.scrollHeight - 4;
      let idx = -1;
      SECTIONS.forEach((s, i) => {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= line) idx = i;
      });
      if (atEnd) idx = SECTIONS.length - 1;
      setTop(Math.round(hb));
      setCur(idx);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(frame); };
  }, []);

  useEffect(() => {
    if (!open) return;
    const away = (e: Event) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("pointerdown", away); document.removeEventListener("keydown", esc); };
  }, [open]);

  const show = cur >= 0;
  const s = show ? SECTIONS[cur] : null;
  const Icon = s ? icons[s.id] ?? Compass : Compass;

  return (
    <div ref={box} dir={lang === "en" ? "ltr" : "rtl"} style={{ top: top + 8 }}
      className={`fixed inset-x-0 z-30 flex justify-center px-3 transition duration-300 ${show ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-3 opacity-0"}`}>
      <div className="relative">
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-haspopup="true" aria-label={`${here.label[lang]}: ${s?.l[lang] ?? ""}. ${here.open[lang]}`}
          tabIndex={show ? 0 : -1}
          className="flex items-center gap-2.5 rounded-full bg-white/95 py-1.5 pe-3 ps-1.5 text-ink shadow-card ring-1 ring-sand-300 backdrop-blur transition hover:ring-gold">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#D7B576] to-[#C2935F] text-ink">
            <Icon key={s?.id} size={18} strokeWidth={2.2} className="pop-in" />
          </span>
          <span className="min-w-0 text-start leading-tight">
            <span className="block text-[11px] font-bold text-ink-soft">{here.label[lang]}</span>
            <span key={s?.id} className="pop-in block truncate text-[16px] font-extrabold">{s?.l[lang]}</span>
          </span>
          <span className="ms-1 hidden whitespace-nowrap rounded-full bg-sand-100 px-2 py-0.5 text-[11.5px] font-bold text-ink-soft sm:inline">
            <bdi>{cur + 1}</bdi> {here.of[lang]} <bdi>{SECTIONS.length}</bdi>
          </span>
          <ChevronDown size={18} className={`shrink-0 text-ink-soft transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
        </button>

        {open && (
          <nav aria-label={here.all[lang]} className="pop-in absolute start-1/2 top-full mt-2 w-[min(20rem,calc(100vw-1.5rem))] -translate-x-1/2 overflow-hidden rounded-2xl bg-white text-ink shadow-card ring-1 ring-sand-300 rtl:translate-x-1/2">
            <p className="border-b border-sand-300 px-4 py-3 text-[13px] font-extrabold text-ink-soft">{here.all[lang]}</p>
            <ul className="max-h-[60vh] overflow-y-auto overscroll-contain py-1">
              {SECTIONS.map((x, i) => {
                const I = icons[x.id] ?? Compass;
                const on = i === cur;
                return (
                  <li key={x.id}>
                    <a href={`#${x.id}`} onClick={() => setOpen(false)} aria-current={on ? "location" : undefined}
                      className={`flex items-center gap-3 px-4 py-3 text-[16px] transition ${on ? "bg-sand-100 font-extrabold text-gold-deep" : "font-semibold hover:bg-sand-50"}`}>
                      <I size={19} className="shrink-0 text-gold-deep" />
                      <span className="flex-1">{x.l[lang]}</span>
                      {on && <Check size={18} className="shrink-0" />}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}
      </div>
    </div>
  );
}
