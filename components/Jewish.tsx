"use client";
import Image from "next/image";
import { useState } from "react";
import { Dropdown } from "@/components/Dropdown";
import { ArrowLeft, ArrowRight, UtensilsCrossed, Flame, Hotel, Users, BookOpen, Wine, MapPin, TrainFront, ExternalLink, BadgeCheck, Clock, Lightbulb, Landmark, ChevronDown, Search, X } from "lucide-react";
import { t, p } from "@/lib/i18n";
import { jw } from "@/lib/jewish";
import { PLACES, jwp } from "@/lib/jewish-places";
import { useLang } from "@/lib/lang";
import { planTrip } from "@/lib/plan";

const svcIcons = { kosher: UtensilsCrossed, shabbat: Flame, hotel: Hotel, chabad: Users, guide: BookOpen, holiday: Wine } as const;
const gmaps = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
// OpenStreetMap embed (no API key): a small box around the pin.
const osm = (lat: number, lon: number) =>
  `https://www.openstreetmap.org/export/embed.html?bbox=${lon - 0.009},${lat - 0.0045},${lon + 0.009},${lat + 0.0045}&layer=mapnik&marker=${lat},${lon}`;

// Magen David drawn as two interlocking triangles.
function Star({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden fill="none" stroke="currentColor" strokeWidth="6" strokeLinejoin="round">
      <path d="M50 8 L88 74 H12 Z" />
      <path d="M50 92 L12 26 H88 Z" />
    </svg>
  );
}

type Tab = "sites" | "food" | "map";
// Labels used only by this section.
const L = {
  city: p("Which city?", "أي مدينة؟", "לאיזו עיר?"),
  cityPh: p("Choose a city", "اختر مدينة", "בחרו עיר"),
  hint: p("Choose a city to see kosher food, the Jewish quarter and synagogues.", "اختر مدينة لترى الطعام الكوشير والحي اليهودي والكُنُس.", "בחרו עיר כדי לראות אוכל כשר, את הרובע היהודי ובתי כנסת."),
  close: p("Close", "إغلاق", "סגירה"),
  all: p("All", "الكل", "הכל"),
  cities: p("cities", "مدن", "ערים"),
  showAll: p("Show all {n} cities", "عرض جميع المدن ({n})", "הצגת כל {n} הערים"),
  less: p("Show fewer", "عرض أقل", "הצגת פחות"),
};
// Tab order: Jewish quarter, kosher food, synagogues
const tabIcons = { map: MapPin, food: UtensilsCrossed, sites: Landmark } as const;

export function Jewish() {
  const { lang } = useLang();
  const Arrow = lang === "en" ? ArrowRight : ArrowLeft;
  const [k, setK] = useState<string>(""); // nothing open until a city is picked
  const [tab, setTab] = useState<Tab>("map");
  const [region, setRegion] = useState<"all" | "europe" | "asia">("europe"); // opens on Europe
  const shown = jw.cities.filter((c) => region === "all" || c.r === region);
  const [all, setAll] = useState(false); // phones: first 4 cities, then "show all"
  const PHONE_MAX = 4;
  const open = (key: string) => { setK(key); setTab("map"); };
  const city = jw.cities.find((c) => c.k === k) ?? null;
  const pl = city ? PLACES[city.k] : null;
  // up to the search form with this city filled in (the contact form still gets the note too)
  const plan = (e: React.MouseEvent) => { if (!city) return; e.preventDefault(); window.dispatchEvent(new CustomEvent("tv-prefill", { detail: { msg: `${jw.cta[lang]} · ${city.n[lang]} (${city.c[lang]})`, dest: city.form } })); planTrip(`${city.n[lang]}, ${city.c[lang]}`); };

  return (
    <section id="jewish" className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 sm:pt-24">
      {/* Heading on the page, like the other sections */}
      <div data-reveal className="mb-6 grid gap-5 sm:mb-10 sm:gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-end lg:gap-12">
        <div className="min-w-0 text-center sm:text-start">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-1.5 text-xs font-semibold text-sand-50"><Star className="h-3.5 w-3.5 text-[#D7B576]" />{jw.tag[lang]}</span>
          <h2 className="mt-4 text-[2.15rem] font-extrabold leading-[1.1] sm:text-5xl sm:leading-[1.08]">
            <span className="block text-ink">{jw.h1[lang]}</span>
            <span className="block bg-gradient-to-r from-[#C2935F] via-[#B8894F] to-[#8C6A33] bg-clip-text pb-1 text-transparent">{jw.h2[lang]}</span>
          </h2>
          <p className="mx-auto mt-3 max-w-[22rem] text-[15px] leading-[1.7] text-ink-soft sm:mx-0 sm:max-w-xl sm:text-lg sm:leading-relaxed">{jw.l[lang]}</p>
        </div>
        {/* What we arrange. Phones: a slow, endless sliding row of pills (list rendered twice so the loop is seamless). */}
        <div className="marquee -mx-4 overflow-hidden py-1 sm:hidden" dir="ltr">
          <div className="marquee-track mq-0 flex w-max" style={{ animationDuration: `${jw.services.length * 6}s` }}>
            {[0, 1].map((dup) => jw.services.map((x) => {
              const Icon = svcIcons[x.k as keyof typeof svcIcons];
              return (
                <span key={`${dup}-${x.k}`} aria-hidden={dup ? true : undefined} className={`${dup ? "marquee-dup " : ""}pe-2`}>
                  <span dir={lang === "en" ? "ltr" : "rtl"} className="flex items-center gap-2 whitespace-nowrap rounded-full bg-white py-1.5 pe-3.5 ps-1.5 text-[13px] font-bold leading-tight text-ink shadow-soft ring-1 ring-sand-300/70">
                    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-sand-100 text-gold-deep"><Icon size={15} /></span>{x.t[lang]}
                  </span>
                </span>
              );
            }))}
          </div>
        </div>
        {/* Tablets & desktop: a tidy grid of chips */}
        <ul className="hidden min-w-0 gap-2 sm:grid sm:grid-cols-3">
          {jw.services.map((x) => {
            const Icon = svcIcons[x.k as keyof typeof svcIcons];
            return (
              <li key={x.k} title={x.d[lang]}
                className="flex shrink-0 snap-start items-center gap-2 whitespace-nowrap rounded-full bg-white py-1.5 pe-3.5 ps-1.5 text-[13px] font-bold leading-tight text-ink shadow-soft ring-1 ring-sand-300/70 transition hover:-translate-y-0.5 hover:ring-gold/50 sm:gap-2.5 sm:whitespace-normal sm:rounded-2xl sm:px-3 sm:py-2.5">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-sand-100 text-gold-deep sm:size-8 sm:rounded-xl"><Icon size={15} /></span>
                <span className="min-w-0">{x.t[lang]}</span>
              </li>
            );
          })}
        </ul>
      </div>
      <div data-reveal className="overflow-hidden rounded-[1.75rem] bg-white p-2 shadow-card ring-1 ring-sand-300 sm:rounded-[2rem] sm:p-4">
        {/* Toolbar: city search + region filter (or close, once a city is open) */}
        <div className="flex flex-col gap-2 rounded-[1.4rem] bg-sand-50 p-1.5 ring-1 ring-sand-300/70 sm:flex-row sm:items-center sm:rounded-[1.5rem] sm:p-2">
          <Dropdown value={k} onChange={open} label={L.city[lang]} title={L.city[lang]} rootClassName="min-w-0 flex-1"
            options={jw.cities.map((c) => ({ value: c.k, label: `${c.n[lang]} · ${c.c[lang]}`, icon: <span className="relative shrink-0 overflow-hidden rounded-lg ring-1 ring-black/5" style={{ width: 24, height: 24 }}><Image src={`/img/${PLACES[c.k].img}.jpg`} alt="" fill sizes="24px" className="object-cover" /></span> }))}
            className="relative flex w-full items-center gap-3 rounded-2xl border border-sand-300 bg-white px-4 py-3 text-start font-bold text-ink transition hover:border-gold/60 aria-expanded:border-gold aria-expanded:ring-4 aria-expanded:ring-gold/15">
            {(sel, isOpen) => (<>
              {city && pl ? <span className="relative shrink-0 overflow-hidden rounded-lg ring-1 ring-black/5" style={{ width: 26, height: 26 }}><Image src={`/img/${pl.img}.jpg`} alt="" fill sizes="26px" className="object-cover" /></span> : <Search size={18} className="shrink-0 text-gold-deep" />}
              <span className={`flex-1 truncate ${sel ? "" : "font-semibold text-ink-soft/70"}`}>{sel?.label ?? L.cityPh[lang]}</span>
              <ChevronDown size={18} className={`shrink-0 text-ink-soft transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
            </>)}
          </Dropdown>
          {city ? (
            <button type="button" onClick={() => setK("")} aria-label={L.close[lang]}
              className="flex items-center justify-center gap-2 rounded-2xl border border-sand-300 bg-white px-5 py-3 text-sm font-bold text-ink-soft transition hover:border-gold hover:text-ink"><X size={17} />{L.close[lang]}</button>
          ) : (
            <div role="tablist" className="flex shrink-0 rounded-2xl bg-white p-1 ring-1 ring-sand-300">
              {(["all", "europe", "asia"] as const).map((r) => (
                <button key={r} type="button" role="tab" aria-selected={region === r} onClick={() => { setRegion(r); setAll(false); }}
                  className={`flex-1 rounded-xl px-4 py-2 text-sm font-bold transition sm:flex-none ${region === r ? "bg-ink text-white shadow-soft" : "text-ink-soft hover:text-ink"}`}>
                  {r === "all" ? L.all[lang] : t.regions[r][lang]}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* City grid until a city is chosen */}
        {!city && (
          <div className="px-1 pb-1 pt-2 sm:px-2 sm:pt-4">
            {/* the hint repeats the search placeholder, so phones skip it and go straight to the cities */}
            <p className="hidden items-center justify-between gap-3 text-sm text-ink-soft sm:flex">
              <span>{L.hint[lang]}</span>
              <span className="hidden shrink-0 rounded-full bg-sand-100 px-2.5 py-0.5 text-xs font-bold text-ink-soft sm:inline">{shown.length} {L.cities[lang]}</span>
            </p>
            {/* phones: 2-column grid showing the first 4 cities + a "show all" button; tablets & desktop: every city */}
            <ul key={region} className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-[repeat(auto-fill,minmax(150px,1fr))]">
              {shown.map((c, i) => (
                <li key={c.k} className={!all && i >= PHONE_MAX ? "hidden sm:block" : ""}>
                  <button type="button" onClick={() => open(c.k)} style={{ animationDelay: `${i * 35}ms` }}
                    className="fade-up group relative block aspect-[4/3] w-full overflow-hidden rounded-2xl text-start ring-1 ring-black/5 transition duration-500 hover:-translate-y-1 hover:shadow-card focus-visible:ring-2 focus-visible:ring-gold">
                    <Image src={`/img/${PLACES[c.k].img}.jpg`} alt="" fill sizes="(max-width:640px) 50vw, 200px"
                      className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110" />
                    <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#051127]/90 via-[#051127]/20 to-transparent" />
                    <span aria-hidden className="absolute inset-0 rounded-2xl ring-2 ring-inset ring-[#D7B576] opacity-0 transition duration-300 group-hover:opacity-100" />
                    <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-1 p-3">
                      <span className="min-w-0">
                        <span className="block truncate text-[15px] font-extrabold leading-tight text-white">{c.n[lang]}</span>
                        <span className="block truncate text-[11.5px] font-semibold text-[#D7B576]">{c.c[lang]}</span>
                      </span>
                      <span className="grid size-7 shrink-0 translate-y-1 place-items-center rounded-full bg-[#D7B576] text-ink opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                        <Arrow size={14} />
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
            {shown.length > PHONE_MAX && (
              <button type="button" onClick={() => setAll((v) => !v)} aria-expanded={all}
                className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-2xl bg-sand-50 py-3 text-[14px] font-bold text-ink ring-1 ring-sand-300 transition hover:ring-gold sm:hidden">
                {all ? L.less[lang] : L.showAll[lang].replace("{n}", String(shown.length))}
                <ChevronDown size={17} className={`text-gold-deep transition-transform duration-300 ${all ? "rotate-180" : ""}`} />
              </button>
            )}
          </div>
        )}

        {/* City (opens on tap) */}
        {city && pl && (
        <div key={city.k} className="fade-up mt-3 grid overflow-hidden rounded-[1.5rem] ring-1 ring-sand-300 md:grid-cols-[0.85fr_1.15fr]">
          {/* Photo + essentials */}
          <div className="relative min-h-[220px] md:min-h-[400px]">
            <Image src={`/img/${pl.img}.jpg`} alt={pl.cap} fill sizes="(max-width:768px) 100vw, 45vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#051127]/95 via-[#051127]/45 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-6">
              <p className="text-xs font-semibold text-[#D7B576]">{city.c[lang]}</p>
              <h3 className="text-3xl font-extrabold sm:text-4xl">{city.n[lang]}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-white/80">{city.q[lang]}</p>
              <p className="mt-3 flex items-start gap-2 rounded-xl bg-white/10 p-2.5 text-[13px] leading-relaxed ring-1 ring-white/15 backdrop-blur">
                <Lightbulb size={15} className="mt-0.5 shrink-0 text-[#D7B576]" />{city.tip[lang]}
              </p>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex min-w-0 flex-col p-5 sm:p-6">
            <div role="tablist" className="grid grid-cols-3 gap-1 rounded-xl bg-sand-100 p-1">
              {(Object.keys(tabIcons) as Tab[]).map((x) => {
                const Icon = tabIcons[x];
                const on = tab === x;
                return (
                  <button key={x} type="button" role="tab" aria-selected={on} onClick={() => setTab(x)}
                    className={`flex flex-col items-center justify-center gap-1 rounded-lg px-1.5 py-2 text-center text-[12.5px] font-bold leading-tight transition sm:flex-row sm:gap-1.5 sm:px-2 sm:text-[13px] ${on ? "bg-white text-ink shadow-soft" : "text-ink-soft hover:text-ink"}`}>
                    <Icon size={15} className={`shrink-0 ${on ? "text-gold-deep" : ""}`} /><span>{jwp.tabs[x][lang]}</span>
                  </button>
                );
              })}
            </div>

            <div key={tab} className="fade-up mt-4 flex-1">
              {tab === "sites" && (
                <>
                <ul className="divide-y divide-sand-200">
                  {city.sites.map((x, i) => (
                    <li key={i}>
                      <a href={gmaps(`${x.n.en}, ${city.n.en}`)} target="_blank" rel="noopener noreferrer"
                        className="group flex items-start gap-3 py-3 transition hover:text-gold-deep">
                        <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-sand-100 text-xs font-bold text-gold-deep">{i + 1}</span>
                        <span className="min-w-0 flex-1">
                          <span className="block font-bold leading-snug">{x.n[lang]}</span>
                          <span className="mt-0.5 block text-[13px] leading-relaxed text-ink-soft">{x.d[lang]}</span>
                        </span>
                        <ExternalLink size={14} className="mt-1 shrink-0 text-ink-soft opacity-0 transition group-hover:opacity-100" />
                      </a>
                    </li>
                  ))}
                </ul>
                <p className="mt-2 text-[11px] leading-relaxed text-ink-soft">{jw.note[lang]}</p>
                </>
              )}

              {tab === "food" && (
                <>
                  <ul className="divide-y divide-sand-200">
                    {pl.food.map((f) => (
                      <li key={f.n}>
                        <a href={gmaps(`${f.n}, ${f.area}, ${city.n.en}`)} target="_blank" rel="noopener noreferrer"
                          className="group flex items-start gap-3 py-3">
                          <span className="min-w-0 flex-1">
                            <span className="flex flex-wrap items-center gap-2">
                              <bdi className="font-bold transition group-hover:text-gold-deep">{f.n}</bdi>
                              <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${f.tag === "k" ? "bg-[#E3F4EC] text-[#11663F]" : "bg-[#FDF3DC] text-[#8A5A06]"}`}>
                                {f.tag === "k" ? <BadgeCheck size={11} /> : <Clock size={11} />}{jwp.tags[f.tag][lang]}
                              </span>
                            </span>
                            <span className="mt-0.5 block text-[13px] leading-relaxed text-ink-soft">{f.d[lang]}</span>
                          </span>
                          <span className="mt-0.5 flex shrink-0 items-center gap-1 text-xs text-ink-soft" dir="ltr"><MapPin size={12} className="text-gold-deep" />{f.area}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-2 text-[11px] leading-relaxed text-ink-soft">{jwp.foodNote[lang]}</p>
                </>
              )}

              {tab === "map" && (
                <div className="flex flex-col gap-3">
                  <div className="relative h-44 overflow-hidden rounded-xl bg-sand-200 ring-1 ring-sand-300">
                    <iframe title={`${jwp.where.en} ${city.n.en}`} src={osm(pl.lat, pl.lon)} loading="lazy" className="absolute inset-0 h-full w-full border-0" />
                  </div>
                  <p className="text-sm leading-relaxed text-ink-soft">{pl.where[lang]}</p>
                  <p className="flex items-start gap-2 text-sm leading-relaxed">
                    <TrainFront size={16} className="mt-0.5 shrink-0 text-gold-deep" /><span><b>{jwp.go[lang]}: </b>{pl.go[lang]}</span>
                  </p>
                  <a href={gmaps(`${pl.lat},${pl.lon}`)} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 self-start text-sm font-bold text-gold-deep hover:underline">
                    <ExternalLink size={14} />{jwp.maps[lang]}
                  </a>
                </div>
              )}
            </div>

            <a href="#plan-search" onClick={plan}
              className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#D7B576] to-[#C2935F] px-5 py-3 text-center text-sm font-extrabold text-ink shadow-soft transition hover:-translate-y-0.5 hover:brightness-105">
              {jw.cta[lang]} · {city.n[lang]}<Arrow size={17} className="shrink-0" />
            </a>
          </div>
        </div>
        )}
      </div>
    </section>
  );
}
