"use client";
import { useEffect, useId, useRef, useState } from "react";
import { Plane, MapPin, CornerDownLeft, Flag, X } from "lucide-react";
import { t, type Lang } from "@/lib/i18n";
import { searchPlaces, placesById, placeLabel, placeTitle, placeSub, type Place } from "@/lib/places";

// Bold the part of the text that matches what was typed ("bang" → **Bang**kok).
function highlight(text: string, q: string, on: unknown) {
  const n = q.trim().toLowerCase();
  const i = on && n ? text.toLowerCase().indexOf(n) : -1;
  if (i < 0) return text;
  return <>{text.slice(0, i)}<b className="font-extrabold">{text.slice(i, i + n.length)}</b>{text.slice(i + n.length)}</>;
}

// Skyscanner-style airport / city field: type in any language or an airport code and pick from the list.
// Free text is still allowed (e.g. a hotel address) via the "Use '…'" row.
export function PlaceInput({ icon: Icon, label, value, onChange, placeholder, popular, mode = "all", lang, className, tileClass, align = "start" }: {
  icon: React.ElementType;
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  popular: string[];
  mode?: "all" | "airports" | "dest"; // transfers / departure city / destination
  lang: Lang;
  className: string;   // segment styling from the search bar
  tileClass: string;   // icon tile styling (filled / empty handled here)
  align?: "start" | "end";
}) {
  const [q, setQ] = useState(value);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const id = useId();

  useEffect(() => setQ(value), [value]);
  useEffect(() => {
    if (!open) return;
    const h = (e: MouseEvent) => { if (!root.current?.contains(e.target as Node)) close(); };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  });

  const typed = q.trim() && q !== value;
  const results: Place[] = typed ? searchPlaces(q, { mode }) : placesById(popular);
  // Last row: keep exactly what was typed (hotel name, street address…).
  const rows = typed && mode !== "airports" ? results.length + 1 : results.length;

  function close() { setOpen(false); if (q !== value) setQ(value); }
  function choose(i: number) {
    const v = i < results.length ? placeLabel(results[i], lang) : q.trim();
    onChange(v); setQ(v); setOpen(false); input.current?.blur();
  }
  function onKey(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") { e.preventDefault(); setOpen(true); setActive((a) => Math.min(a + 1, rows - 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
    else if (e.key === "Enter" && open && rows) { e.preventDefault(); choose(active); }
    else if (e.key === "Escape") { close(); input.current?.blur(); }
    else if (e.key === "Tab") close();
  }

  const filled = !!value;
  return (
    <div ref={root} className="relative h-full min-w-0">
      <label data-open={open} className={`${className} cursor-text`}>
        <span className={`${tileClass} ${filled || open ? "bg-gradient-to-br from-[#F3E6C9] to-[#E8D2A4] text-gold-deep" : "bg-sand-100 text-ink-soft group-hover:text-gold-deep"}`}>
          <Icon size={18} strokeWidth={1.9} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[11.5px] font-semibold tracking-wide text-ink-soft">{label}</span>
          <input ref={input} role="combobox" aria-expanded={open} aria-controls={id} aria-autocomplete="list" autoComplete="off" spellCheck={false}
            value={q} placeholder={placeholder} maxLength={120} title={value || undefined}
            onFocus={(e) => { setOpen(true); setActive(0); e.target.select(); }}
            onChange={(e) => { setQ(e.target.value); setOpen(true); setActive(0); if (!e.target.value) onChange(""); }}
            onKeyDown={onKey}
            className="mt-0.5 block w-full truncate border-0 bg-transparent p-0 text-[14.5px] font-bold text-ink shadow-none outline-none ring-0 placeholder:font-normal placeholder:text-ink-soft/70 focus:border-0 focus:outline-none focus:ring-0" />
        </span>
        {q && (
          <button type="button" aria-label={t.clear[lang]} onMouseDown={(e) => e.preventDefault()}
            onClick={(e) => { e.preventDefault(); setQ(""); onChange(""); setOpen(true); setActive(0); input.current?.focus(); }}
            className="grid size-5 shrink-0 place-items-center rounded-full bg-ink-soft/60 text-white transition hover:bg-ink-soft">
            <X size={12} strokeWidth={3} />
          </button>
        )}
      </label>

      {open && rows > 0 && (
        <div className={`pop-in absolute top-full z-40 mt-2 w-[min(420px,calc(100vw-2rem))] overflow-hidden rounded-2xl bg-white shadow-[0_18px_50px_-12px_rgba(11,23,51,.35)] ring-1 ring-ink/[.06] ${align === "end" ? "end-0" : "start-0"}`}>
          {!typed && <p className="px-5 pb-1.5 pt-4 text-[12px] font-bold text-ink-soft">{t.plPopular[lang]}</p>}
          <ul id={id} role="listbox" className={`max-h-[22rem] overflow-auto overscroll-contain ${typed ? "py-2" : "pb-2"}`}>
            {results.map((pl, i) => {
              const Ico = pl.kind === "airport" ? Plane : pl.kind === "country" ? Flag : MapPin;
              const title = pl.kind === "airport" ? `${placeTitle(pl, lang)} (${pl.code})` : placeTitle(pl, lang);
              return (
                <li key={pl.id} role="option" aria-selected={i === active} onMouseEnter={() => setActive(i)} onMouseDown={(e) => e.preventDefault()} onClick={() => choose(i)}
                  className={`flex cursor-pointer items-center gap-4 px-5 py-3 transition-colors ${i === active ? "bg-sand-100" : ""}`}>
                  <Ico size={20} className={`shrink-0 text-ink-soft ${pl.kind === "airport" ? (lang === "en" ? "" : "-scale-x-100") : ""}`} fill={pl.kind === "city" ? "currentColor" : pl.kind === "country" ? "currentColor" : "none"} strokeWidth={pl.kind === "airport" ? 1.8 : 1.5} />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[15px] text-ink">{highlight(title, q, typed)}</span>
                    <span className="mt-0.5 block truncate text-[13px] text-ink-soft">{highlight(placeSub(pl, lang, t.plCountry[lang]), q, typed && pl.kind !== "country")}</span>
                  </span>
                </li>
              );
            })}
            {typed && mode !== "airports" && (
              <li role="option" aria-selected={active === results.length} onMouseEnter={() => setActive(results.length)} onMouseDown={(e) => e.preventDefault()} onClick={() => choose(results.length)}
                className={`flex cursor-pointer items-center gap-4 px-5 py-3 text-[14px] transition-colors ${active === results.length ? "bg-sand-100" : ""} ${results.length ? "border-t border-sand-300" : ""}`}>
                <CornerDownLeft size={20} strokeWidth={1.6} className="shrink-0 text-ink-soft" />
                <span className="min-w-0 truncate text-ink-soft">{t.plUse[lang]}{lang === "he" ? "" : " "}<b className="font-bold text-ink">“{q.trim()}”</b></span>
              </li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
