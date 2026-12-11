"use client";
import { Photo } from "@/components/Photo";
import { useEffect, useState } from "react";
import { Info, MessageCircle, FileCheck2, Hourglass, ListChecks, BookOpen, BadgeAlert, MapPinned, Search, Plane, CalendarClock, ChevronDown, ExternalLink, BadgeCheck, CreditCard, ShieldCheck, ArrowLeft, ArrowRight, Repeat2 } from "lucide-react";
import { t, p, type Lang } from "@/lib/i18n";
import { goToContact, openGuide, VISA_EVENT } from "@/lib/plan";
import { VISA_DESTS, REGIONS, DESTINATIONS, type Region, type Level } from "@/lib/destinations";
import { fmtDate } from "@/lib/destinations/ui";
import { AdvisoryBox } from "@/components/Advisory";
import { useLang } from "@/lib/lang";
import { signal } from "@/lib/crm";
import { Head } from "@/components/Sections";
import { Dropdown } from "@/components/Dropdown";
import { STYLE, Flag, ruleFor, savePassport, PASSPORT_KEY, type Rule, type VisaDest, type Status } from "@/components/visa-shared";


// Labels used only by this section.
const L = {
  entry: p("Entry", "الدخول", "כניסה"),
  stay: p("Allowed stay", "مدة الإقامة", "משך שהייה"),
  fee: p("Fee", "الرسوم", "עלות"),
  noFee: p("No fee", "بدون رسوم", "ללא תשלום"),
  na: p("Ask us", "اسألنا", "שאלו אותנו"),
  good: p("Good to know", "معلومات مهمة", "חשוב לדעת"),
  plan: p("Plan a trip here", "خطط لرحلة إلى هنا", "תכננו טיול לכאן"),
  dest: p("Where are you going?", "إلى أين تسافر؟", "לאן אתם טסים?"),
  destPh: p("Choose a destination", "اختر وجهة", "בחרו יעד"),
  hint: p("Choose a destination to see the entry rules, allowed stay and fees.", "اختر وجهة لترى شروط الدخول ومدة الإقامة والرسوم.", "בחרו יעד כדי לראות את תנאי הכניסה, משך השהייה והעלויות."),
  all: p("Show all", "عرض الكل", "הצגת הכול"),
  none: p("No destinations here with this status.", "لا توجد وجهات هنا بهذه الحالة.", "אין כאן יעדים בסטטוס הזה."),
  via: p("Easiest with your other passport:", "الأسهل بجوازك الآخر:", "הכי קל עם הדרכון השני:"),
  back: p("All destinations", "كل الوجهات", "כל היעדים"),
  il: p("Israeli passport: what you need", "جواز السفر الإسرائيلي: ما تحتاجه", "דרכון ישראלי: מה צריך"),
  auth: p("Before you fly", "قبل السفر", "לפני הטיסה"),
  passport: p("Passport validity", "صلاحية الجواز", "תוקף הדרכון"),
  docs: p("Documents to carry", "وثائق يجب حملها", "מסמכים שכדאי להחזיק"),
  processing: p("Processing time", "مدة المعالجة", "זמן טיפול"),
  restrictions: p("Entry restrictions", "قيود الدخول", "הגבלות כניסה"),
  sources: p("Official sources", "المصادر الرسمية", "מקורות רשמיים"),
  checked: p("Last checked", "آخر تحقق", "נבדק לאחרונה"),
  guide: p("Destination guide", "دليل الوجهة", "מדריך היעד"),
  level: {
    official: p("Checked on the official website", "تم التحقق في الموقع الرسمي", "נבדק באתר הרשמי"),
    secondary: p("From reliable reports: confirm on the official site before you fly", "من مصادر موثوقة: تأكد في الموقع الرسمي قبل السفر", "ממקורות מהימנים: ודאו באתר הרשמי לפני הטיסה"),
    estimate: p("Estimate", "تقدير", "הערכה"),
  } as Record<Level, ReturnType<typeof p>>,
  unverified: {
    t: p("Summary, not yet verified for this passport", "ملخص لم يتم التحقق منه بعد لهذا الجواز", "סיכום שעדיין לא אומת עבור דרכון זה"),
    d: p("Entry rules change often. Confirm on the official website below (or with the embassy / your airline) before you book.",
      "قواعد الدخول تتغير كثيراً. تأكدوا في الموقع الرسمي أدناه (أو لدى السفارة / شركة الطيران) قبل الحجز.",
      "כללי הכניסה משתנים לעיתים קרובות. בדקו באתר הרשמי שלמטה (או מול השגרירות / חברת התעופה) לפני ההזמנה."),
  },
};

// Quick-pick groups: the regions of the shared destination registry, in its order.
const regionOf = (x: VisaDest): Region => x.r ?? "europe";
// Desktop region grid (written out in full so Tailwind generates them): region spans n columns with n inner columns.
const SPAN = ["lg:col-span-1", "lg:col-span-2", "lg:col-span-3", "lg:col-span-4", "lg:col-span-5", "lg:col-span-6"];
const COLS = ["lg:grid-cols-1", "lg:grid-cols-2", "lg:grid-cols-3", "lg:grid-cols-4", "lg:grid-cols-5", "lg:grid-cols-6"];
const GROUPS = REGIONS.filter((g) => VISA_DESTS.some((x) => regionOf(x) === g.k));

// Pulls a price out of the rule text (e.g. "Standard fee $50", "Fee £16", "≈ $30"); "free" means no fee.
function feeOf(r: { note?: { en: string }; stay?: { en: string } }, d?: VisaDest, pp?: string) {
  if (pp === "il" && d?.il?.fee) return d.il.fee;
  const txt = `${r.note?.en ?? ""} ${r.stay?.en ?? ""}`;
  if (/it's free/i.test(txt)) return null;
  return txt.match(/[$£€]\s?\d[\d,.]*/)?.[0].replace(/\s/g, "") ?? null;
}

// Easiest entry first: used to pick the better of two passports and to order the summary chips.
const RANK: Status[] = ["free", "arrival", "voa", "evisa", "visa", "check", "no"];

// Small square picture for a destination: its photo, or its flag when the site has no photo for it yet.
function Thumb({ x, size = 28 }: { x: VisaDest; size?: number }) {
  const flag = (x as { flag?: string }).flag;
  return (
    <span className="relative grid shrink-0 place-items-center overflow-hidden rounded-lg bg-sand-100 ring-1 ring-black/5" style={{ width: size, height: size }}>
      {x.img ? <Photo img={x.img} alt="" fill sizes={`${size}px`} className="object-cover" /> : flag && <Flag k={flag} size={Math.round(size * 0.5)} />}
    </span>
  );
}

export function VisaCheck() {
  const { lang } = useLang();
  const [pp, setPp] = useState("il");
  const [sel, setSel] = useState<number | null>(null);
  const [grp, setGrp] = useState<Region>("asia"); // phones: which quick-pick group is shown
  const [only, setOnly] = useState<Status | null>(null); // summary filter
  useEffect(() => {
    try { const v = localStorage.getItem(PASSPORT_KEY); if (v && t.passports.some((x) => x.k === v)) setPp(v); } catch {}
    // the trip quiz can set the passport too
    const h = (e: Event) => setPp((e as CustomEvent<string>).detail);
    window.addEventListener("tv-passport", h);
    // "Full entry requirements" in a destination guide opens this section on that country
    const o = (e: Event) => {
      const i = VISA_DESTS.findIndex((x) => x.k === (e as CustomEvent<{ k: string }>).detail?.k);
      if (i >= 0) { setSel(i); setGrp(regionOf(VISA_DESTS[i])); }
    };
    window.addEventListener(VISA_EVENT, o);
    return () => { window.removeEventListener("tv-passport", h); window.removeEventListener(VISA_EVENT, o); };
  }, []);
  // CRM: a destination was checked (a buying signal; lib/crm.ts)
  useEffect(() => { if (sel !== null) signal("visa_check", VISA_DESTS[sel]?.k); }, [sel]);
  const choose = (k: string) => { savePassport(k); setOnly(null); };
  const name = (k: string) => t.passports.find((x) => x.k === k)?.n[lang] ?? "";

  // For each destination: the entry rule for the chosen passport.
  const res = VISA_DESTS.map((d) => ({ r: ruleFor(d, pp), via: pp }));
  const counts = RANK.map((s) => ({ s, n: res.filter((x) => x.r.s === s).length })).filter((c) => c.n);
  const d = sel === null ? null : VISA_DESTS[sel];
  const shown = (i: number) => !only || res[i].r.s === only;

  function ask() {
    const pass = name(pp);
    const msg = d ? `${t.visaTag[lang]} · ${pass} → ${d.n[lang]}` : `${t.visaTag[lang]} · ${pass}`;
    window.dispatchEvent(new CustomEvent("tv-prefill", { detail: { from: "visa", msg, dest: d?.form ?? "" } }));
    goToContact();
  }
  function plan(x: VisaDest) {
    window.dispatchEvent(new CustomEvent("tv-prefill", { detail: { from: "visa", msg: x.n[lang], dest: x.form } }));
    goToContact();
  }

  const field = "relative flex w-full items-center gap-2 rounded-2xl border border-sand-300 bg-white px-3 py-3 text-start text-[14px] font-bold text-ink sm:gap-3 sm:px-4 sm:py-3.5 sm:text-base transition hover:border-gold/60 aria-expanded:border-gold aria-expanded:ring-4 aria-expanded:ring-gold/15";
  const chev = (open: boolean) => <ChevronDown size={18} className={`shrink-0 text-ink-soft transition-transform duration-200 ${open ? "rotate-180" : ""}`} />;
  // big: the phone grid (2 columns, roomier); otherwise the compact desktop chip
  const chip = (x: VisaDest, i: number, extra: string, big = false) => (
    <button key={x.k} type="button" onClick={() => setSel(i)} title={x.n[lang]}
      className={`flex w-full min-w-0 items-center rounded-full bg-white text-start font-bold text-ink ring-1 ring-sand-300 transition ${big ? "gap-2 py-1 pe-3 ps-1 text-[13.5px]" : "gap-1.5 py-0.5 pe-2.5 ps-0.5 text-[12.5px]"} ${extra}`}>
      <Thumb x={x} size={big ? 30 : 22} /><span className="min-w-0 truncate">{x.n[lang]}</span>
      {/* status at the far end, so the dots line up in a column in the desktop grid */}
      <span className="ms-auto flex shrink-0 items-center gap-1.5 ps-1">
        {x.advisory?.level === "high" && <BadgeAlert size={14} aria-label="!" className="text-[#B42318]" />}
        <span className={`size-2 rounded-full ${STYLE[res[i].r.s].dot}`} />
      </span>
    </button>
  );

  return (
    <section id="visa" className="mx-auto max-w-7xl px-2.5 pt-16 sm:px-6 sm:pt-24">
      <Head tag={t.visaTag[lang]} h={t.visaH[lang]} l={t.visaL[lang]} className="mb-6 sm:mb-8" />

      <div data-reveal className="rounded-[2rem] bg-white p-3 shadow-card ring-1 ring-sand-300 sm:p-4">
        {/* Pickers: passport → destination. Phones: side by side (compact); sm+: with the arrow between them */}
        <div className="rounded-[1.5rem] bg-sand-50 p-2 ring-1 ring-sand-300/70 sm:p-3">
          <div className="grid grid-cols-2 items-end gap-2 sm:grid-cols-[1fr_auto_1fr] sm:gap-3">
            <div className="min-w-0">
              <p className="mb-1.5 px-1 text-xs font-bold text-ink-soft">{t.visaPick[lang]}</p>
              <Dropdown value={pp} onChange={choose} label={t.visaPick[lang]}
                options={t.passports.map((x) => ({ value: x.k, label: x.n[lang], icon: <Flag k={x.k} size={16} /> }))} className={field}>
                {(s, open) => (<><Flag k={s?.value ?? "il"} /><span className="flex-1 truncate">{s?.label}</span>{chev(open)}</>)}
              </Dropdown>
            </div>
            <span aria-hidden className="mx-auto hidden size-10 place-items-center rounded-full bg-ink text-[#D7B576] sm:mb-2 sm:grid rtl:-scale-x-100"><Plane size={18} /></span>
            <div className="min-w-0">
              <p className="mb-1.5 px-1 text-xs font-bold text-ink-soft">{L.dest[lang]}</p>
              <Dropdown value={sel === null ? "" : String(sel)} onChange={(v) => setSel(Number(v))} label={L.dest[lang]}
                options={VISA_DESTS.map((x, i) => ({ value: String(i), label: x.n[lang], icon: <Thumb x={x} size={24} /> }))} className={field}>
                {(s, open) => (<>
                  {sel !== null ? <Thumb x={VISA_DESTS[sel]} /> : <Search size={18} className="shrink-0 text-gold-deep" />}
                  <span className={`flex-1 truncate ${s ? "" : "font-semibold text-ink-soft/70"}`}>{s?.label ?? L.destPh[lang]}</span>
                  {chev(open)}
                </>)}
              </Dropdown>
            </div>
          </div>

        </div>
        {pp === "other" && <p className="mt-3 px-2 text-sm font-semibold text-gold-deep">{t.visaOther[lang]}</p>}

        {/* Summary for this passport; each status is also a filter for the destination chips */}
        {pp !== "other" && !d && (
          <div className="mt-3 flex items-center gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none] sm:flex-wrap sm:justify-center sm:overflow-visible [&::-webkit-scrollbar]:hidden">
            <span className="shrink-0 text-xs font-bold text-ink-soft">{t.visaWith[lang]}:</span>
            {counts.map(({ s, n }) => {
              const on = only === s;
              return (
                <button key={s} type="button" onClick={() => setOnly(on ? null : s)} aria-pressed={on}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-[12.5px] font-extrabold ring-1 transition ${on ? "bg-ink text-white ring-ink" : `${STYLE[s].chip} hover:brightness-95`}`}>
                  <span className={`size-2 rounded-full ${STYLE[s].dot}`} />{t.visaStatus[s][lang]}
                  <span className={`rounded-full px-1.5 text-[11px] tabular-nums ${on ? "bg-white/20" : "bg-white/70"}`}>{n}</span>
                </button>
              );
            })}
            {only && <button type="button" onClick={() => setOnly(null)} className="shrink-0 text-[12.5px] font-bold text-ink-soft underline underline-offset-2">{L.all[lang]}</button>}
          </div>
        )}

        {/* Result, or quick picks until a destination is chosen */}
        {d && sel !== null ? (
          <Detail key={`${d.k}-${pp}`} d={d} r={res[sel].r} lang={lang} pp={res[sel].via} via={res[sel].via !== pp ? name(res[sel].via) : ""}
            onAsk={ask} onPlan={() => plan(d)} onBack={() => setSel(null)} />
        ) : (
          <div className="px-1 py-4 text-center sm:px-4 sm:py-6">
            <p className="hidden text-sm text-ink-soft sm:block">{L.hint[lang]}</p>

            {/* phones: region tabs + every destination of that region in a 2-column grid */}
            <div className="sm:hidden">
              <div role="tablist" className="mx-auto flex w-fit max-w-full flex-wrap justify-center gap-1 rounded-[1.25rem] bg-sand-100 p-1 ring-1 ring-sand-300">
                {GROUPS.map(({ k: g, l }) => (
                  <button key={g} type="button" role="tab" aria-selected={grp === g} onClick={() => setGrp(g)}
                    className={`rounded-full px-4 py-1.5 text-[13px] font-extrabold transition ${grp === g ? "bg-ink text-white shadow-soft" : "text-ink-soft"}`}>
                    {l[lang]}
                  </button>
                ))}
              </div>
              <div key={grp + only} className="fade-in mt-3 grid grid-cols-2 gap-2 text-start">
                {VISA_DESTS.map((x, i) => regionOf(x) === grp && shown(i) && chip(x, i, "active:scale-[.97]", true))}
              </div>
              {!VISA_DESTS.some((x, i) => regionOf(x) === grp && shown(i)) && <p className="mt-3 text-[13px] text-ink-soft">{L.none[lang]}</p>}
            </div>

            {/* tablets / desktop: one block per region (title, count, hairline) over an even grid of equal-width chips */}
            {/* Large screens: a shared 6-column grid; each region spans as many columns as it has chips (max 6),
                so small regions (e.g. Caucasus 3 + North America 1 + Africa 1) sit side by side on one row. */}
            <div className="mx-auto mt-5 hidden w-full max-w-6xl gap-5 text-start sm:grid lg:grid-cols-6 lg:gap-x-1.5">
              {GROUPS.map(({ k: g, l: gl }) => {
                const idx = VISA_DESTS.flatMap((x, i) => (regionOf(x) === g && shown(i) ? [i] : []));
                if (!idx.length) return null;
                const n = Math.min(idx.length, 6) - 1;
                return (
                  <div key={g + only} className={`fade-in min-w-0 ${SPAN[n]}`}>
                    <div className="mb-2.5 flex items-center gap-2.5">
                      <span className="text-[13px] font-extrabold text-ink">{gl[lang]}</span>
                      <span className="rounded-full bg-sand-100 px-2 py-0.5 text-[11px] font-bold tabular-nums text-ink-soft ring-1 ring-sand-300">{idx.length}</span>
                      <span aria-hidden className="h-px flex-1 bg-sand-300" />
                    </div>
                    <div className={`grid grid-cols-[repeat(auto-fill,minmax(10rem,1fr))] gap-1.5 ${COLS[n]}`}>
                      {idx.map((i) => chip(VISA_DESTS[i], i, "hover:-translate-y-0.5 hover:shadow-soft hover:ring-gold/60"))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Footer: tip + last checked */}
        <div className="mt-1 flex flex-col gap-1.5 border-t border-sand-300 px-2 pt-3 text-[12px] leading-relaxed text-ink-soft sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-3">
          <p className="flex items-center gap-2 font-semibold text-ink"><BadgeCheck size={15} className="shrink-0 text-gold-deep" />{t.visaTip[lang]}</p>
          <p className="sm:text-end"><b className="text-ink">{t.visaUpdated[lang]}</b> · {t.visaNote[lang]}</p>
        </div>
      </div>
      <p className="sr-only" aria-live="polite">{d && sel !== null ? `${d.n[lang]}: ${t.visaStatus[res[sel].r.s][lang]}` : ""}</p>
    </section>
  );
}

// Details for one destination with the chosen passport.
function Detail({ d, r, lang, pp, via, onAsk, onPlan, onBack }: { d: VisaDest; r: Rule; lang: Lang; pp: string; via: string; onAsk: () => void; onPlan: () => void; onBack: () => void }) {
  const flag = (d as { flag?: string }).flag;
  const { chip, Icon } = STYLE[r.s];
  const fee = feeOf(r, d, pp);
  const Arrow = lang === "en" ? ArrowRight : ArrowLeft;
  const il = pp === "il" ? d.il : undefined;
  const guide = DESTINATIONS.find((x) => x.visa === d.k);
  const high = d.advisory?.level === "high";
  const tiles = [
    { I: ShieldCheck, l: L.entry[lang], v: t.visaStatus[r.s][lang] },
    { I: CalendarClock, l: L.stay[lang], v: r.stay?.[lang] ?? (r.s === "no" ? "—" : L.na[lang]) },
    { I: CreditCard, l: L.fee[lang], v: fee ?? (r.s === "free" || r.s === "arrival" ? L.noFee[lang] : r.s === "no" ? "—" : L.na[lang]), ltr: !!fee },
  ];
  return (
    // desktop: tall photo on one side, facts on the other (a full-width strip only showed a thin slice of the photo)
    <div className="fade-in grid gap-4 px-1 py-4 sm:p-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-6">
      {/* Photo */}
      <div className="relative h-52 overflow-hidden rounded-2xl sm:h-64 lg:h-auto lg:min-h-[380px]">
        {d.img ? <Photo img={d.img} alt="" fill sizes="(max-width:1024px) 100vw, 520px" className="object-cover" /> : (
          // no photo on the site yet: navy card with the country's flag
          <div className="absolute inset-0 grid place-items-center bg-gradient-to-br from-[#16295A] via-[#0B1A3D] to-[#051127] pb-16">
            {flag && <span className="scale-[2.2] drop-shadow-[0_10px_30px_rgba(0,0,0,.5)]"><Flag k={flag} size={34} /></span>}
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#051127]/90 via-[#051127]/20 to-transparent" />
        <button type="button" onClick={onBack}
          className="absolute start-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-black/40 px-3 py-1.5 text-[12.5px] font-bold text-white ring-1 ring-white/25 backdrop-blur-md transition hover:bg-black/60">
          {lang === "en" ? <ArrowLeft size={14} /> : <ArrowRight size={14} />}{L.back[lang]}
        </button>
        <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
          <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-extrabold shadow-soft ring-1 ${chip}`}><Icon size={15} />{t.visaStatus[r.s][lang]}</span>
          <h3 className="mt-2 text-3xl font-extrabold text-white drop-shadow-[0_2px_10px_rgba(0,0,0,.5)] sm:text-4xl">{d.n[lang]}</h3>
        </div>
      </div>

      <div className="flex min-w-0 flex-col">
      {d.advisory && <div className="mb-3"><AdvisoryBox a={d.advisory} lang={lang} /></div>}
      {/* Dual nationals: tell them which passport to travel on */}
      {via && (
        <p className="mb-3 flex items-center gap-2 rounded-2xl bg-[#E3F4EC] px-3.5 py-2.5 text-sm font-bold text-[#11663F] ring-1 ring-[#11663F]/15">
          <Repeat2 size={16} className="shrink-0" />{L.via[lang]} <Flag k={pp} size={14} />{via}
        </p>
      )}
      {/* Key facts */}
      <dl className="grid grid-cols-3 gap-2 sm:gap-3">
        {tiles.map(({ I, l, v, ltr }) => (
          <div key={l} className="rounded-2xl bg-sand-50 px-3 py-2.5 ring-1 ring-sand-300 sm:px-4 sm:py-3">
            <dt className="flex items-center gap-1.5 text-[11.5px] font-semibold text-ink-soft"><I size={13} className="shrink-0 text-gold-deep" />{l}</dt>
            <dd className="mt-1 text-sm font-extrabold leading-snug text-ink sm:text-[15px]" dir={ltr ? "ltr" : undefined}>{v}</dd>
          </div>
        ))}
      </dl>

      {/* Notes */}
      <div className="mt-4 space-y-2.5 text-sm leading-relaxed text-ink-soft">
        {r.note && <p className="flex gap-2"><Info size={16} className="mt-0.5 shrink-0 text-gold-deep" />{r.note[lang]}</p>}
        {!il && (
          // No checked detail for this passport: say so plainly instead of presenting the summary as verified fact
          <p className="flex gap-2 rounded-2xl bg-[#FFF7E6] p-3.5 text-[13px] text-[#7A4B00] ring-1 ring-[#E8B04A]/40">
            <BadgeAlert size={16} className="mt-0.5 shrink-0" />
            <span><b>{L.unverified.t[lang]}.</b> {L.unverified.d[lang]}</span>
          </p>
        )}
        {il && (
          // Israeli passport: the full checklist, with where each fact came from and when it was checked
          <div className="rounded-2xl bg-white p-4 text-ink ring-1 ring-sand-300">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="flex items-center gap-2 text-[15px] font-extrabold"><Flag k="il" size={14} />{L.il[lang]}</p>
              <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold ring-1 ${il.level === "official" ? "bg-[#E3F4EC] text-[#11663F] ring-[#11663F]/15" : "bg-[#FDF3DC] text-[#8A5A06] ring-[#8A5A06]/15"}`}>
                {il.level === "official" ? <BadgeCheck size={12} /> : <BadgeAlert size={12} />}{L.level[il.level][lang]}
              </span>
            </div>
            <dl className="mt-3 grid gap-3 sm:grid-cols-2">
              {[
                il.auth && { I: FileCheck2, l: L.auth[lang], v: il.auth[lang] },
                { I: CalendarClock, l: L.stay[lang], v: il.stay[lang] },
                { I: BookOpen, l: L.passport[lang], v: il.passport[lang] },
                { I: Hourglass, l: L.processing[lang], v: il.processing[lang] },
              ].filter(Boolean).map((x) => { const { I, l, v } = x as { I: React.ElementType; l: string; v: string }; return (
                <div key={l} className="min-w-0">
                  <dt className="flex items-center gap-1.5 text-[12px] font-bold text-ink-soft"><I size={13} className="shrink-0 text-gold-deep" />{l}</dt>
                  <dd className="mt-0.5 text-[13.5px] font-semibold leading-snug">{v}</dd>
                </div>
              ); })}
            </dl>
            <div className="mt-3 border-t border-sand-200 pt-3">
              <p className="flex items-center gap-1.5 text-[12px] font-bold text-ink-soft"><ListChecks size={13} className="text-gold-deep" />{L.docs[lang]}</p>
              <ul className="mt-1.5 grid gap-1 sm:grid-cols-2">
                {il.docs.map((x) => <li key={x.en} className="flex gap-2 text-[13.5px] leading-snug"><span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-gold" />{x[lang]}</li>)}
              </ul>
            </div>
            {il.restrictions && il.restrictions.length > 0 && (
              <div className="mt-3 border-t border-sand-200 pt-3">
                <p className="flex items-center gap-1.5 text-[12px] font-bold text-ink-soft"><MapPinned size={13} className="text-gold-deep" />{L.restrictions[lang]}</p>
                <ul className="mt-1.5 space-y-1">
                  {il.restrictions.map((x) => <li key={x.en} className="flex gap-2 text-[13.5px] leading-snug"><span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[#D92D20]" />{x[lang]}</li>)}
                </ul>
              </div>
            )}
            <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-sand-200 pt-3 text-[12px] text-ink-soft">
              <b>{L.sources[lang]}:</b>
              {il.sources.map((l) => <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" dir="ltr" className="font-semibold text-gold-deep underline-offset-2 hover:underline">{l.l}</a>)}
              <span>· {L.checked[lang]} <bdi dir="ltr">{fmtDate(il.checked)}</bdi></span>
            </p>
          </div>
        )}
        {r.s !== "no" && (
          <div className="rounded-2xl border border-dashed border-sand-400 p-3.5">
            <p className="text-[12px] font-bold text-gold-deep ltr:text-[11.5px] ltr:uppercase ltr:tracking-[.14em]">{L.good[lang]}</p>
            <p className="mt-1">{d.extra[lang]}</p>
          </div>
        )}
      </div>

      {/* Links + actions (pinned to the bottom of the column on desktop) */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 lg:mt-auto lg:pt-5">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="me-1 text-xs font-semibold text-ink-soft">{t.visaLinks[lang]}:</span>
          {d.links.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" dir="ltr"
              className="inline-flex items-center gap-1 rounded-full border border-sand-300 bg-white px-3 py-1 text-xs font-semibold text-ink transition hover:border-gold hover:text-gold-deep">
              {l.l}<ExternalLink size={11} />
            </a>
          ))}
        </div>
        <div className="flex w-full flex-wrap gap-2 sm:w-auto">
          {guide && (
            <button type="button" onClick={() => openGuide(guide.k)}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-sand-300 bg-white px-4 py-2.5 text-sm font-bold text-ink transition hover:border-gold sm:flex-none">
              <BookOpen size={16} />{L.guide[lang]}
            </button>
          )}
          <button type="button" onClick={onAsk}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-sand-300 bg-white px-4 py-2.5 text-sm font-bold text-ink transition hover:border-gold sm:flex-none">
            <MessageCircle size={16} />{t.visaAsk[lang]}
          </button>
          {r.s !== "no" && pp !== "other" && !high && (
            <button type="button" onClick={onPlan}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#D7B576] to-[#C2935F] px-4 py-2.5 text-sm font-extrabold text-ink shadow-soft transition hover:-translate-y-0.5 hover:brightness-105 sm:flex-none">
              {L.plan[lang]}<Arrow size={16} />
            </button>
          )}
        </div>
      </div>
      </div>
    </div>
  );
}
