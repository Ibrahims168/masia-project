"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Info, MessageCircle, Search, ArrowLeftRight, CalendarClock, ChevronDown, ExternalLink, BadgeCheck, CreditCard, ShieldCheck, ArrowLeft, ArrowRight, Plus, X, Repeat2 } from "lucide-react";
import { t, p, type Lang } from "@/lib/i18n";
import { goToContact } from "@/lib/plan";
import { useLang } from "@/lib/lang";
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
  addSecond: p("I have a second passport", "لدي جواز سفر آخر", "יש לי דרכון נוסף"),
  second: p("Second passport", "الجواز الثاني", "דרכון נוסף"),
  choose: p("Choose", "اختر", "בחרו"),
  remove: p("Remove second passport", "إزالة الجواز الثاني", "הסרת הדרכון הנוסף"),
  all: p("Show all", "عرض الكل", "הצגת הכול"),
  none: p("No destinations here with this status.", "لا توجد وجهات هنا بهذه الحالة.", "אין כאן יעדים בסטטוס הזה."),
  via: p("Easiest with your other passport:", "الأسهل بجوازك الآخر:", "הכי קל עם הדרכון השני:"),
  back: p("All destinations", "كل الوجهات", "כל היעדים"),
};

// Quick-pick groups (everything not listed under Asia is Europe).
const ASIA = new Set(["thailand", "japan", "china", "singapore", "maldives", "indonesia", "vietnam", "srilanka", "uae"]);

// Pulls a price out of the rule text (e.g. "Standard fee $50", "Fee £16", "≈ $30"); "free" means no fee.
function feeOf(r: { note?: { en: string }; stay?: { en: string } }) {
  const txt = `${r.note?.en ?? ""} ${r.stay?.en ?? ""}`;
  if (/it's free/i.test(txt)) return null;
  return txt.match(/[$£€]\s?\d[\d,.]*/)?.[0].replace(/\s/g, "") ?? null;
}

// Easiest entry first: used to pick the better of two passports and to order the summary chips.
const RANK: Status[] = ["free", "arrival", "voa", "evisa", "visa", "check", "no"];
const rank = (s: Status) => RANK.indexOf(s);

// Small square picture for a destination: its photo, or its flag when the site has no photo for it yet.
function Thumb({ x, size = 28 }: { x: VisaDest; size?: number }) {
  const flag = (x as { flag?: string }).flag;
  return (
    <span className="relative grid shrink-0 place-items-center overflow-hidden rounded-lg bg-sand-100 ring-1 ring-black/5" style={{ width: size, height: size }}>
      {x.img ? <Image src={`/img/${x.img}.jpg`} alt="" fill sizes={`${size}px`} className="object-cover" /> : flag && <Flag k={flag} size={Math.round(size * 0.5)} />}
    </span>
  );
}

export function VisaCheck() {
  const { lang } = useLang();
  const [pp, setPp] = useState("il");
  const [pp2, setPp2] = useState(""); // optional second passport (dual nationals)
  const [two, setTwo] = useState(false);
  const [sel, setSel] = useState<number | null>(null);
  const [grp, setGrp] = useState<"europe" | "asia">("europe"); // phones: which quick-pick group is shown
  const [only, setOnly] = useState<Status | null>(null); // summary filter
  useEffect(() => {
    try { const v = localStorage.getItem(PASSPORT_KEY); if (v && t.passports.some((x) => x.k === v)) setPp(v); } catch {}
    // the trip quiz can set the passport too
    const h = (e: Event) => setPp((e as CustomEvent<string>).detail);
    window.addEventListener("tv-passport", h);
    return () => window.removeEventListener("tv-passport", h);
  }, []);
  const choose = (k: string) => { savePassport(k); setOnly(null); };
  const name = (k: string) => t.passports.find((x) => x.k === k)?.n[lang] ?? "";

  // For each destination: the easier of the two passports, and which one it is.
  const res = t.visaDest.map((d) => {
    const a = ruleFor(d, pp);
    if (!two || !pp2 || pp2 === pp) return { r: a, via: pp };
    const b = ruleFor(d, pp2);
    return rank(b.s) < rank(a.s) ? { r: b, via: pp2 } : { r: a, via: pp };
  });
  const counts = RANK.map((s) => ({ s, n: res.filter((x) => x.r.s === s).length })).filter((c) => c.n);
  const d = sel === null ? null : t.visaDest[sel];
  const shown = (i: number) => !only || res[i].r.s === only;

  function ask() {
    const pass = two && pp2 ? `${name(pp)} + ${name(pp2)}` : name(pp);
    const msg = d ? `${t.visaTag[lang]} · ${pass} → ${d.n[lang]}` : `${t.visaTag[lang]} · ${pass}`;
    window.dispatchEvent(new CustomEvent("tv-prefill", { detail: { msg, dest: d?.form ?? "" } }));
    goToContact();
  }
  function plan(x: VisaDest) {
    window.dispatchEvent(new CustomEvent("tv-prefill", { detail: { msg: x.n[lang], dest: x.form } }));
    goToContact();
  }

  const field = "relative flex w-full items-center gap-2 rounded-2xl border border-sand-300 bg-white px-3 py-3 text-start text-[14px] font-bold text-ink sm:gap-3 sm:px-4 sm:py-3.5 sm:text-base transition hover:border-gold/60 aria-expanded:border-gold aria-expanded:ring-4 aria-expanded:ring-gold/15";
  const passOpts = (skip?: string) => t.passports.filter((x) => x.k !== skip && x.k !== "other").map((x) => ({ value: x.k, label: x.n[lang], icon: <Flag k={x.k} size={16} /> }));
  const chev = (open: boolean) => <ChevronDown size={18} className={`shrink-0 text-ink-soft transition-transform duration-200 ${open ? "rotate-180" : ""}`} />;
  const chip = (x: VisaDest, i: number, extra: string) => (
    <button key={x.k} type="button" onClick={() => setSel(i)}
      className={`flex items-center gap-2 rounded-full bg-white py-1 pe-3 ps-1 text-[13px] font-bold text-ink ring-1 ring-sand-300 transition ${extra}`}>
      <Thumb x={x} size={26} />{x.n[lang]}
      <span className={`size-2 rounded-full ${STYLE[res[i].r.s].dot}`} />
    </button>
  );

  return (
    <section id="visa" className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 sm:pt-24">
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
            <span aria-hidden className="mx-auto hidden size-10 place-items-center rounded-full bg-ink text-[#D7B576] sm:mb-2 sm:grid"><ArrowLeftRight size={17} /></span>
            <div className="min-w-0">
              <p className="mb-1.5 px-1 text-xs font-bold text-ink-soft">{L.dest[lang]}</p>
              <Dropdown value={sel === null ? "" : String(sel)} onChange={(v) => setSel(Number(v))} label={L.dest[lang]}
                options={t.visaDest.map((x, i) => ({ value: String(i), label: x.n[lang], icon: <Thumb x={x} size={24} /> }))} className={field}>
                {(s, open) => (<>
                  {sel !== null ? <Thumb x={t.visaDest[sel]} /> : <Search size={18} className="shrink-0 text-gold-deep" />}
                  <span className={`flex-1 truncate ${s ? "" : "font-semibold text-ink-soft/70"}`}>{s?.label ?? L.destPh[lang]}</span>
                  {chev(open)}
                </>)}
              </Dropdown>
            </div>
          </div>

          {/* Second passport (dual nationals): the check then uses whichever passport gets in more easily */}
          {pp !== "other" && (two ? (
            <div className="fade-in mt-2 flex items-end gap-2 sm:mt-3 sm:max-w-[calc(50%-2rem)]">
              <div className="min-w-0 flex-1">
                <p className="mb-1.5 px-1 text-xs font-bold text-ink-soft">{L.second[lang]}</p>
                <Dropdown value={pp2} onChange={(v) => { setPp2(v); setOnly(null); }} label={L.second[lang]} options={passOpts(pp)} className={field}>
                  {(s, open) => (<>{s ? <Flag k={s.value} /> : <Plus size={18} className="shrink-0 text-gold-deep" />}<span className={`flex-1 truncate ${s ? "" : "font-semibold text-ink-soft/70"}`}>{s?.label ?? L.choose[lang]}</span>{chev(open)}</>)}
                </Dropdown>
              </div>
              <button type="button" onClick={() => { setTwo(false); setPp2(""); }} aria-label={L.remove[lang]}
                className="mb-1 grid size-11 shrink-0 place-items-center rounded-full text-ink-soft ring-1 ring-sand-300 transition hover:bg-white hover:text-ink"><X size={17} /></button>
            </div>
          ) : (
            <button type="button" onClick={() => setTwo(true)}
              className="mt-2 inline-flex items-center gap-1.5 px-1 text-[13px] font-bold text-gold-deep underline-offset-2 hover:underline sm:mt-2.5">
              <Plus size={15} />{L.addSecond[lang]}
            </button>
          ))}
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
          <Detail key={`${d.k}-${pp}-${pp2}`} d={d} r={res[sel].r} lang={lang} pp={res[sel].via} via={res[sel].via !== pp ? name(res[sel].via) : ""}
            onAsk={ask} onPlan={() => plan(d)} onBack={() => setSel(null)} />
        ) : (
          <div className="px-1 py-4 text-center sm:px-4 sm:py-6">
            <p className="hidden text-sm text-ink-soft sm:block">{L.hint[lang]}</p>

            {/* phones: Europe | Asia toggle + two rows of chips that scroll sideways */}
            <div className="sm:hidden">
              <div role="tablist" className="mx-auto grid w-fit grid-cols-2 gap-1 rounded-full bg-sand-100 p-1 ring-1 ring-sand-300">
                {(["europe", "asia"] as const).map((g) => (
                  <button key={g} type="button" role="tab" aria-selected={grp === g} onClick={() => setGrp(g)}
                    className={`rounded-full px-5 py-1.5 text-[13px] font-extrabold transition ${grp === g ? "bg-ink text-white shadow-soft" : "text-ink-soft"}`}>
                    {t.regions[g][lang]}
                  </button>
                ))}
              </div>
              <div key={grp + only} className="fade-in -mx-1 mt-3 grid auto-cols-max grid-flow-col grid-rows-2 gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {t.visaDest.map((x, i) => ASIA.has(x.k) === (grp === "asia") && shown(i) && chip(x, i, "active:scale-[.97]"))}
              </div>
              {!t.visaDest.some((x, i) => ASIA.has(x.k) === (grp === "asia") && shown(i)) && <p className="mt-3 text-[13px] text-ink-soft">{L.none[lang]}</p>}
            </div>

            {(["europe", "asia"] as const).map((g) => t.visaDest.some((x, i) => ASIA.has(x.k) === (g === "asia") && shown(i)) && (
              <div key={g + only} className="fade-in mt-4 hidden flex-wrap justify-center gap-2 sm:flex">
                <span className="self-center text-xs font-bold text-ink-soft">{t.regions[g][lang]}:</span>
                {t.visaDest.map((x, i) => ASIA.has(x.k) === (g === "asia") && shown(i) && chip(x, i, "hover:-translate-y-0.5 hover:shadow-soft hover:ring-gold/60"))}
              </div>
            ))}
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
  const fee = feeOf(r);
  const Arrow = lang === "en" ? ArrowRight : ArrowLeft;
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
        {d.img ? <Image src={`/img/${d.img}.jpg`} alt="" fill sizes="(max-width:1024px) 100vw, 520px" className="object-cover" /> : (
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
        <div className="flex w-full gap-2 sm:w-auto">
          <button type="button" onClick={onAsk}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-sand-300 bg-white px-4 py-2.5 text-sm font-bold text-ink transition hover:border-gold sm:flex-none">
            <MessageCircle size={16} />{t.visaAsk[lang]}
          </button>
          {r.s !== "no" && pp !== "other" && (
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
