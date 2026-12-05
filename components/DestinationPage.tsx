"use client";
import { Photo } from "@/components/Photo";
import { ArrowLeft, ArrowRight, CalendarDays, Wallet, Clock, PlaneTakeoff, MapPin, Building2, PlaneLanding, Bus, Lightbulb, Plug, Languages, HandCoins, Stamp, Landmark, BadgeCheck, MessageCircle } from "lucide-react";
import { t, type Lang } from "@/lib/i18n";
import { useLang } from "@/lib/lang";
import { tr as trT, goodUi } from "@/lib/travel";
import { DESTINATIONS, REGIONS, JEWISH_CITIES, destByKey, countryOf, visaFor } from "@/lib/destinations";
import { dui, fmtDate, tzLabel } from "@/lib/destinations/ui";
import { Wordmark } from "@/components/Top";
import { Flags, STYLE } from "@/components/visa-shared";
import { AdvisoryBox, AdvisoryPill } from "@/components/Advisory";

// Stand-alone destination pages (/destinations and /destinations/<key>) for search engines and sharing.
// Same data as the guide pop-up on the home page; the "open the interactive guide" link goes there.

function Shell({ lang, title, sub, img, children }: { lang: Lang; title: string; sub?: React.ReactNode; img?: string; children: React.ReactNode }) {
  const Back = lang === "en" ? ArrowLeft : ArrowRight;
  return (
    <main className="min-h-screen overflow-x-clip">
      <header className="relative isolate overflow-hidden bg-gradient-to-br from-[#16295A] via-[#0B1A3D] to-[#051127] text-white">
        {img && <>
          <Photo img={img} alt="" fill priority sizes="100vw" className="-z-10 object-cover" />
          <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-[#051127]/95 via-[#051127]/55 to-[#051127]/40" />
        </>}
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 pb-4 pt-[max(env(safe-area-inset-top),1.25rem)] sm:px-6">
          <a href="/" aria-label="Masia" dir="ltr"><Wordmark className="text-[28px]" sizes="90px" /></a>
          <a href="/#destinations" className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-2 text-sm font-bold ring-1 ring-white/20 transition hover:bg-white/20">
            <Back size={16} /><span className="hidden sm:inline">{dui.back[lang]}</span><span className="sm:hidden">{dui.all[lang]}</span>
          </a>
        </div>
        <div className="mx-auto max-w-5xl px-4 pb-10 pt-[clamp(2rem,8vw,6rem)] sm:px-6">
          <h1 className="text-[clamp(2.25rem,7vw,4rem)] font-extrabold leading-[1.05]">{title}</h1>
          {sub && <div className="mt-3 max-w-2xl text-base text-white/85 sm:text-lg">{sub}</div>}
        </div>
      </header>
      {children}
    </main>
  );
}

export function DestinationIndex() {
  const { lang } = useLang();
  return (
    <Shell lang={lang} title={t.destH[lang]} sub={<p>{dui.count(DESTINATIONS.length, new Set(DESTINATIONS.map((d) => d.country)).size, lang)}</p>}>
      <div className="mx-auto max-w-5xl space-y-10 px-4 py-10 sm:px-6">
        {REGIONS.map((r) => {
          const list = DESTINATIONS.filter((d) => d.r === r.k);
          if (!list.length) return null;
          return (
            <section key={r.k}>
              <h2 className="text-2xl font-extrabold">{r.l[lang]}</h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {list.map((d) => (
                  <li key={d.k}>
                    <a href={`/destinations/${d.k}`} className="group flex items-center gap-3 rounded-2xl bg-white p-2.5 shadow-soft ring-1 ring-sand-300 transition hover:ring-gold">
                      <span className="relative size-16 shrink-0 overflow-hidden rounded-xl"><Photo img={d.img} alt="" fill sizes="64px" className="object-cover" /></span>
                      <span className="min-w-0">
                        <span className="flex items-center gap-1.5 font-extrabold"><Flags codes={d.flags} size={11} />{d.n[lang]}</span>
                        <span className="block truncate text-[13px] text-ink-soft">{countryOf(d)[lang]} · {d.b[lang]}</span>
                        {d.advisory && <span className="mt-1 inline-block"><AdvisoryPill a={d.advisory} lang={lang} /></span>}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </Shell>
  );
}

export function DestinationPage({ k }: { k: string }) {
  const { lang } = useLang();
  const d = destByKey(k)!;
  const tr = d.travel, good = d.good, visa = visaFor(d);
  const rule = visa ? (visa.rules.il ?? { s: "check" as const }) : null;
  const jc = JEWISH_CITIES.filter((c) => d.jewish?.includes(c.k));
  const Arrow = lang === "en" ? ArrowRight : ArrowLeft;
  const h2 = "flex items-center gap-2 text-xl font-extrabold";
  const facts = [
    { I: CalendarDays, l: t.bestTime[lang], v: d.b[lang] },
    { I: Wallet, l: t.planCurrency[lang], v: d.cur[lang] },
    { I: Clock, l: t.ltLocal[lang], v: <bdi dir="ltr">{tzLabel(d.zone, d.tz, lang)}</bdi> },
    ...(tr ? [{ I: PlaneTakeoff, l: trT.flightTitle[lang], v: tr.direct === "none" ? trT.direct.none[lang] : <>{trT.direct[tr.direct][lang]} · ~<bdi dir="ltr">{tr.hours}</bdi> {trT.hours[lang]}</> }] : []),
  ];

  return (
    <Shell lang={lang} img={d.img} title={d.n[lang]}
      sub={<><p className="mb-3 flex flex-wrap items-center gap-2"><span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink"><Flags codes={d.flags} size={12} />{d.c[lang]}</span>{d.advisory && <AdvisoryPill a={d.advisory} lang={lang} />}</p><p>{d.d[lang]}</p></>}>
      <article className="mx-auto max-w-5xl space-y-10 px-4 py-10 sm:px-6">
        {d.advisory && <AdvisoryBox a={d.advisory} lang={lang} />}

        <dl className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {facts.map(({ I, l, v }) => (
            <div key={l} className="rounded-2xl bg-white p-4 shadow-soft ring-1 ring-sand-300">
              <dt className="flex items-center gap-1.5 text-[12px] font-semibold text-ink-soft"><I size={15} className="text-gold-deep" />{l}</dt>
              <dd className="mt-1 text-[15px] font-extrabold leading-snug">{v}</dd>
            </div>
          ))}
        </dl>

        {d.intro && <p className="text-lg leading-relaxed">{d.intro[lang]}</p>}

        <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr]">
          <div className="min-w-0 space-y-10">
            <section>
              <h2 className={h2}><MapPin size={20} className="text-gold-deep" />{t.dmSights[lang]}</h2>
              <ol className="mt-3 grid gap-x-6 sm:grid-cols-2">
                {d.sights.map((x, i) => (
                  <li key={i} className="flex items-center gap-3 border-b border-sand-200 py-3">
                    <span className="font-brand text-2xl font-light tabular-nums text-gold-deep" dir="ltr">{String(i + 1).padStart(2, "0")}</span>
                    <span className="font-bold leading-snug">{x[lang]}</span>
                  </li>
                ))}
              </ol>
            </section>
            {d.cities && d.cities.length > 0 && (
              <section>
                <h2 className={h2}><Building2 size={20} className="text-gold-deep" />{dui.cities[lang]}</h2>
                <ul className="mt-3 flex flex-wrap gap-2">{d.cities.map((c) => <li key={c.en} className="rounded-full bg-white px-3.5 py-1.5 text-sm font-bold ring-1 ring-sand-300">{c[lang]}</li>)}</ul>
              </section>
            )}
            {good && (
              <section>
                <h2 className={h2}><Lightbulb size={20} className="text-gold-deep" />{goodUi.title[lang]}</h2>
                <dl className="mt-3 grid gap-3 sm:grid-cols-3">
                  {[{ I: Plug, l: goodUi.plug[lang], v: <bdi dir="ltr">{good.plug}</bdi> }, { I: Languages, l: goodUi.lang[lang], v: good.lang[lang] }, { I: HandCoins, l: goodUi.tip[lang], v: good.tip[lang] }].map(({ I, l, v }) => (
                    <div key={l} className="rounded-2xl bg-white p-3.5 ring-1 ring-sand-300">
                      <dt className="flex items-center gap-1.5 text-xs font-bold text-ink-soft"><I size={14} className="text-gold-deep" />{l}</dt>
                      <dd className="mt-1 text-sm font-bold">{v}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}
            {d.tips && d.tips.length > 0 && (
              <section>
                <h2 className={h2}><BadgeCheck size={20} className="text-gold-deep" />{dui.tips[lang]}</h2>
                <ul className="mt-3 space-y-2">{d.tips.map((x, i) => <li key={i} className="flex gap-2.5 leading-relaxed"><span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-gold" />{x[lang]}</li>)}</ul>
              </section>
            )}
            {jc.length > 0 && (
              <section>
                <h2 className={h2}><Landmark size={20} className="text-gold-deep" />{dui.jewish[lang]}</h2>
                {jc.map((c) => (
                  <div key={c.k} className="mt-3 rounded-2xl bg-white p-4 ring-1 ring-sand-300">
                    <p className="font-extrabold">{c.n[lang]}</p>
                    <p className="mt-1 text-sm leading-relaxed text-ink-soft">{c.q[lang]}</p>
                    <ul className="mt-3 space-y-2">
                      {c.sites.map((s) => (
                        <li key={s.n.en} className="text-sm leading-snug">
                          {s.href ? <a href={s.href} target="_blank" rel="noopener noreferrer" className="font-bold text-gold-deep underline-offset-2 hover:underline">{s.n[lang]}</a> : <b>{s.n[lang]}</b>}
                          <span className="text-ink-soft">: {s.d[lang]}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-3 text-sm"><b>{dui.kosher[lang]}: </b>{c.kosher[lang]}</p>
                    {c.checked ? <p className="mt-2 text-[12px] text-ink-soft">{dui.checked[lang]} <bdi dir="ltr">{fmtDate(c.checked)}</bdi></p>
                      : <p className="mt-2 text-[12px] text-ink-soft">{dui.kosherUnverified[lang]}</p>}
                  </div>
                ))}
              </section>
            )}
          </div>

          <aside className="min-w-0 space-y-4">
            {visa && rule && (() => { const st = STYLE[rule.s]; return (
              <div className="rounded-2xl bg-white p-4 ring-1 ring-sand-300">
                <p className="flex items-center gap-2 text-xs font-bold text-ink-soft"><Stamp size={15} className="text-gold-deep" />{dui.visa[lang]}</p>
                <p className={`mt-2 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-extrabold ring-1 ${st.chip}`}><st.Icon size={15} />{t.visaStatus[rule.s][lang]}</p>
                {rule.stay && <p className="mt-2 text-sm font-semibold">{rule.stay[lang]}</p>}
                {visa.il && <>
                  {visa.il.auth && <p className="mt-1 text-sm text-ink-soft">{visa.il.auth[lang]}</p>}
                  <p className="mt-2 text-sm text-ink-soft">{visa.il.passport[lang]}</p>
                  <p className="mt-2 flex flex-wrap gap-x-2 text-[12px] text-ink-soft">
                    {visa.il.sources.map((s) => <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" dir="ltr" className="font-semibold text-gold-deep hover:underline">{s.l}</a>)}
                    <span>· {dui.checked[lang]} <bdi dir="ltr">{fmtDate(visa.il.checked)}</bdi></span>
                  </p>
                </>}
              </div>
            ); })()}
            <dl className="divide-y divide-sand-200 rounded-2xl bg-white ring-1 ring-sand-300">
              <div className="relative min-w-0 p-3.5 ps-11">
                <dt className="text-xs font-bold text-ink-soft"><PlaneLanding size={18} className="absolute start-3.5 top-4 text-gold-deep" />{dui.airports[lang]}</dt>
                  <dd className="mt-1 text-sm font-semibold">{d.airports?.length ? d.airports.map((a) => <span key={a.code} className="me-2 inline-block"><b className="font-mono text-gold-deep" dir="ltr">{a.code}</b> {a.city[lang]}</span>) : <bdi dir="ltr">{d.airport}</bdi>}</dd>
              </div>
              <div className="relative p-3.5 ps-11">
                <dt className="text-xs font-bold text-ink-soft"><Bus size={18} className="absolute start-3.5 top-4 text-gold-deep" />{t.dmAround[lang]}</dt><dd className="mt-0.5 text-sm leading-relaxed">{d.around[lang]}</dd>
              </div>
            </dl>
            {tr && (
              <div className="rounded-2xl bg-white p-4 ring-1 ring-sand-300">
                <p className="flex items-center justify-between text-xs font-bold text-ink-soft">{trT.costTitle[lang]}<span className="rounded-full bg-sand-100 px-2 py-0.5 text-[10px] font-extrabold text-[#765726]">{dui.estimate[lang]}</span></p>
                <ul className="mt-2 grid grid-cols-2 gap-2 text-center">
                  {[{ l: trT.meal[lang], v: tr.meal }, { l: trT.taxi[lang], v: tr.taxi }, ...(tr.transit ? [{ l: dui.transit[lang], v: tr.transit }] : []), { l: trT.hotel[lang], v: tr.hotel }].map((c) => (
                    <li key={c.l} className="rounded-xl bg-sand-50 px-1.5 py-2.5"><p className="truncate text-[11px] text-ink-soft">{c.l}</p><p className="font-extrabold" dir="ltr">{c.v === "—" ? "—" : `₪${c.v}`}</p></li>
                  ))}
                </ul>
                {tr.note && <p className="mt-2 text-[12px] text-ink-soft">{tr.note[lang]}</p>}
              </div>
            )}
            <p className="text-[12px] leading-relaxed text-ink-soft">{dui.estimateNote[lang]}{d.checked && <> · {dui.checked[lang]} <bdi dir="ltr">{fmtDate(d.checked)}</bdi></>}</p>
            <a href={`/#guide-${d.k}`} className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#D7B576] to-[#C2935F] px-5 py-3.5 font-extrabold text-ink shadow-soft transition hover:brightness-105">
              {dui.openGuide[lang]}<Arrow size={18} />
            </a>
            <a href="/#contact" className="flex items-center justify-center gap-2 rounded-xl bg-[#0B1A3D] px-5 py-3.5 font-extrabold text-white transition hover:brightness-110">
              <MessageCircle size={18} />{d.recommend === false ? dui.talkFirst[lang] : t.plan[lang]}
            </a>
          </aside>
        </div>
      </article>
    </Shell>
  );
}
