"use client";
import Image from "next/image";
import { Photo } from "@/components/Photo";
import { useState } from "react";
import { Palmtree, Landmark, ScrollText, Heart, ArrowLeft, ArrowRight, MessageCircle, ShieldCheck, FileCheck2, UserRound, Headset, X, Check, BadgeCheck, CheckCheck } from "lucide-react";
import { ab } from "@/lib/team";
import { useLang } from "@/lib/lang";
import { WHATSAPP } from "@/lib/config";

const specIcons = { asia: Palmtree, europe: Landmark, kosher: ScrollText, special: Heart } as const;
const promiseIcons = [ShieldCheck, FileCheck2, UserRound, Headset];

// About: layered photo with glass cards | headline, "alone vs with Masia" split card, CTA, trust strip.
export function About() {
  const { lang } = useLang();
  const [withMasia, setWithMasia] = useState(true); // phones: which side of the comparison is shown
  const Arrow = lang === "en" ? ArrowRight : ArrowLeft;
  // Buttons: under the comparison on tablets/desktop; under the photo on phones
  const cta = (cls: string) => (
    <div className={`gap-2.5 ${cls}`}>
        <a href="#plan-search" className="group/cta flex flex-1 items-center justify-between gap-3 rounded-[1.6rem] bg-ink py-2 pe-2 ps-7 font-extrabold text-white shadow-card transition duration-300 hover:bg-[#16295A] sm:flex-[1.15]">
          {ab.cta[lang]}
          <span className="grid size-10 place-items-center rounded-full bg-gradient-to-br from-[#D7B576] to-[#C2935F] text-ink"><Arrow size={18} /></span>
        </a>
        {WHATSAPP && (
          <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener noreferrer"
            aria-label={ab.wa[lang]} className="flex size-14 shrink-0 items-center justify-center gap-2 rounded-[1.6rem] bg-white font-extrabold text-ink ring-1 ring-sand-300 transition duration-300 hover:ring-[#25D366] sm:h-14 sm:w-auto sm:flex-1 sm:px-6">
            <MessageCircle size={20} className="text-[#25D366]" /><span className="hidden sm:inline">{ab.wa[lang]}</span>
          </a>
        )}
    </div>
  );

  return (
    <section id="about" className="relative mx-auto max-w-7xl px-4 pt-16 sm:px-6 sm:pt-24 short:pt-14">
      <div className="grid items-center gap-10 sm:gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16 short:lg:gap-12">
        {/* ---- Photo ---- */}
        <div data-reveal className="relative order-last mx-auto w-full max-w-[600px] px-0 sm:px-8 lg:px-0 short:max-w-[545px]">
          {/* depth: soft glow + offset gold outline behind the photo */}
          <div aria-hidden className="pointer-events-none absolute -inset-10 -z-10 bg-[radial-gradient(closest-side,rgba(215,181,118,.4),transparent)] blur-2xl" />
          <div aria-hidden className="absolute inset-0 -z-10 hidden translate-x-4 translate-y-4 rounded-[2.75rem] border-2 sm:block border-[#D7B576]/45 rtl:-translate-x-4 sm:translate-x-5 sm:translate-y-5 rtl:sm:-translate-x-5" />

          <div className="group relative aspect-[4/3] overflow-hidden rounded-t-[1.75rem] ring-1 ring-black/5 sm:aspect-[4/5] sm:rounded-[2.75rem] sm:shadow-[0_40px_90px_-35px_rgba(5,17,39,.75)] short:aspect-[10/11]">
            <Photo img="travel/solo" alt="" fill sizes="(max-width:1024px) 90vw, 600px" className="object-cover" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#051127] via-[#051127]/15 to-[#051127]/20" />
            <div aria-hidden className="absolute inset-0 hidden rounded-[2.75rem] ring-1 ring-inset ring-white/20 sm:block" />

            {/* certified badge */}
            <span className="absolute start-5 top-5 inline-flex items-center gap-2 overflow-hidden rounded-full bg-white/15 py-1.5 pe-4 ps-1.5 text-[12px] font-bold text-white ring-1 ring-white/30 backdrop-blur-md">
              <span className="grid size-6 place-items-center rounded-full bg-gradient-to-br from-[#F3E6C9] to-[#C2935F] text-ink"><BadgeCheck size={14} /></span>
              {ab.promise[0].t[lang]}
            </span>

            {/* mission on a glass panel */}
            <div className="absolute inset-x-3 bottom-3 hidden rounded-[2rem] bg-white/10 p-5 sm:block text-white ring-1 ring-white/20 backdrop-blur-xl sm:inset-x-4 sm:bottom-4 sm:p-6 short:p-4">
              <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[.2em] text-[#E9D3A6]">
                <span className="h-px w-6 bg-[#D7B576]" />{ab.missionTag[lang]}
              </p>
              <p className="mt-2 text-xl font-extrabold leading-snug sm:text-2xl short:text-xl">{ab.mission[lang]}</p>
              <ul className="mt-4 flex flex-wrap gap-1.5 short:mt-3">
                {ab.spec.map(({ k, t }) => {
                  const Icon = specIcons[k as keyof typeof specIcons];
                  return (
                    <li key={k} className="flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[12px] font-semibold ring-1 ring-white/20">
                      <Icon size={12} className="text-[#D7B576]" />{t[lang]}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* phones: the mission card is joined to the bottom of the photo (one piece, thin gold seam, one shadow) */}
          <div className="relative z-10 rounded-b-[1.75rem] border-t-2 border-[#D7B576]/70 bg-gradient-to-br from-[#16295A] to-[#051127] p-5 text-white shadow-[0_40px_80px_-30px_rgba(5,17,39,.75)] sm:hidden">
            <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[.2em] text-[#E9D3A6]">
              <span className="h-px w-6 bg-[#D7B576]" />{ab.missionTag[lang]}
            </p>
            <p className="mt-2 text-lg font-extrabold leading-snug">{ab.mission[lang]}</p>
            {/* buttons live inside the card on phones, so the section ends as one clean block */}
            <div className="mt-4 flex items-center gap-2 border-t border-white/10 pt-4">
              <a href="#plan-search" className="flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D7B576] to-[#C2935F] py-3 text-[15px] font-extrabold text-ink shadow-soft transition active:scale-[.98]">
                {ab.cta[lang]}<Arrow size={17} />
              </a>
              {WHATSAPP && (
                <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener noreferrer" aria-label={ab.wa[lang]}
                  className="grid size-11 shrink-0 place-items-center rounded-full bg-white/10 text-[#25D366] ring-1 ring-white/20 transition active:scale-95">
                  <MessageCircle size={19} />
                </a>
              )}
            </div>
          </div>

          {/* floating WhatsApp message (illustration), overhanging the outer edge */}
          <div className="absolute -end-1 top-[13%] hidden w-[min(260px,66%)] sm:block rounded-3xl rounded-se-lg bg-white/95 p-3 shadow-[0_24px_60px_-24px_rgba(5,17,39,.55)] ring-1 ring-sand-300/80 backdrop-blur sm:-end-3 lg:end-3 2xl:-end-6 sm:w-[min(260px,74%)] sm:p-4 lg:-end-12">
            <div className="flex items-center gap-2.5">
              <span className="relative grid size-8 place-items-center rounded-full bg-gradient-to-br from-[#F3E6C9] to-[#D7B576] font-brand text-sm text-ink">
                M<span className="absolute -bottom-0.5 -end-0.5 size-2.5 rounded-full bg-[#25D366] ring-2 ring-white" />
              </span>
              <span className="min-w-0 leading-tight">
                <b className="block truncate text-[12.5px] text-ink">{ab.chatName[lang]}</b>
                <span className="flex items-center gap-1 text-[10.5px] font-semibold text-[#1FA855]"><MessageCircle size={10} />WhatsApp</span>
              </span>
            </div>
            <p className="mt-2 rounded-2xl rounded-ss-md bg-sand-50 px-3 py-2 text-[12px] leading-relaxed text-ink sm:mt-2.5 sm:text-[13px]">{ab.chat[lang]}</p>
            <span className="mt-1 flex items-center justify-end gap-1 text-[10.5px] text-ink-soft" dir="ltr">08:40 <CheckCheck size={13} className="text-[#34B7F1]" /></span>
          </div>

          {/* arrivals board (the sign our driver holds at the terminal exit), opposite edge */}
          <div className="absolute end-6 top-4 w-[40%] -rotate-3 sm:end-auto sm:-start-6 sm:top-[40%] sm:w-[min(220px,56%)] lg:-start-12 short:top-[34%]">
            <div className="relative rounded-xl bg-white px-3 pb-3 pt-2.5 text-center sm:px-4 sm:pb-3.5 sm:pt-3 shadow-[0_24px_50px_-18px_rgba(5,17,39,.75)] ring-1 ring-black/5">
              {/* clips at the top of the board */}
              <span aria-hidden className="absolute -top-1.5 start-6 h-3 w-5 rounded-sm bg-[#C2935F] shadow" />
              <span aria-hidden className="absolute -top-1.5 end-6 h-3 w-5 rounded-sm bg-[#C2935F] shadow" />
              <Image src="/brand/masia-mark-dark.png" alt="Masia" width={916} height={291} className="mx-auto h-5 w-auto sm:h-7" />
              <span className="mt-2 block h-px bg-gradient-to-r from-transparent via-[#D7B576] to-transparent" />
              <p className="mt-1.5 text-[14px] font-extrabold leading-tight text-ink sm:mt-2 sm:text-[17px]">{ab.signHi[lang]}</p>
            </div>
          </div>
        </div>

        {/* ---- Copy ---- */}
        <div data-reveal className="text-center sm:text-start">
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-bold text-ink shadow-soft ring-1 ring-sand-300">
            <span className="size-2 rounded-full bg-[#C2935F]" />{ab.tag[lang]}
          </span>
          <h2 className="mt-5 text-[2rem] font-extrabold leading-[1.15] text-ink sm:text-[2.7rem] xl:text-[3.1rem] short:mt-4 short:text-[2.7rem]">
            <span className="block text-ink">{ab.h1[lang]}</span>
            {/* gold marker highlight: follows the text even when it wraps to two lines */}
            <span className="[box-decoration-break:clone] bg-[linear-gradient(transparent_62%,rgba(215,181,118,.45)_62%,rgba(215,181,118,.45)_92%,transparent_92%)] px-1 [-webkit-box-decoration-break:clone]">{ab.h2[lang]}</span>
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg short:mt-4 short:text-lg">{ab.lead2[lang]}</p>

          {/* Phones: switch between the two lists (starts on "With Masia") */}
          <div role="tablist" className="mx-auto mt-7 grid max-w-sm grid-cols-2 rounded-full bg-white p-1 shadow-soft ring-1 ring-sand-300 sm:hidden">
            {[{ on: true, l: ab.withH }, { on: false, l: ab.aloneH }].map(({ on, l }) => (
              <button key={String(on)} type="button" role="tab" aria-selected={withMasia === on} onClick={() => setWithMasia(on)}
                className={`rounded-full py-2.5 text-[14px] font-extrabold transition-colors duration-300 ${withMasia === on ? (on ? "bg-ink text-[#D7B576] shadow-soft" : "bg-sand-100 text-ink") : "text-ink-soft"}`}>
                {l[lang]}
              </button>
            ))}
          </div>

          {/* Alone vs with Masia: one split card with a VS seal in the middle (phones: one side at a time) */}
          <div className="relative mt-3 grid gap-2 sm:mt-8 short:mt-5 rounded-[2rem] bg-white p-2 text-start shadow-soft ring-1 ring-sand-300/80 sm:grid-cols-2">
            <div className={`rounded-[1.6rem] p-5 short:py-4 sm:block ${withMasia ? "hidden" : "pop-in"}`}>
              <p className="hidden text-sm font-extrabold text-ink-soft sm:block">{ab.aloneH[lang]}</p>
              <ul className="space-y-3 sm:mt-3.5">
                {ab.alone.map((x, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-[14px] leading-snug text-ink-soft/90">
                    <span className="mt-px grid size-5 shrink-0 place-items-center rounded-full bg-[#FDECEA] text-[#B42318]"><X size={11} strokeWidth={3} /></span>
                    <span className="decoration-[#B42318]/30">{x[lang]}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className={`relative overflow-hidden rounded-[1.6rem] bg-gradient-to-br from-[#1A3068] via-[#0B1A3D] to-[#051127] p-5 text-white short:py-4 sm:block ${withMasia ? "pop-in" : "hidden"}`}>
              <span aria-hidden className="pointer-events-none absolute -end-12 -top-12 size-36 rounded-full bg-[#D7B576]/25 blur-2xl" />
              <span aria-hidden className="pointer-events-none absolute -bottom-16 -start-10 size-32 rounded-full bg-[#25D366]/10 blur-2xl" />
              <p className="relative hidden text-sm font-extrabold text-[#D7B576] sm:block">{ab.withH[lang]}</p>
              <ul className="relative space-y-3 sm:mt-3.5">
                {ab.with.map((x, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-[14px] font-semibold leading-snug">
                    <span className="mt-px grid size-5 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#F3E6C9] to-[#D7B576] text-ink"><Check size={11} strokeWidth={3} /></span>{x[lang]}
                  </li>
                ))}
              </ul>
            </div>
            <span aria-hidden className="absolute left-1/2 top-1/2 hidden size-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white font-brand text-[13px] font-semibold text-gold-deep shadow-card ring-4 ring-[#F8F6F1] sm:grid">VS</span>
          </div>
          {/* CTA */}
          {cta("mt-6 hidden sm:mt-8 sm:flex short:mt-5")}

          {/* Trust strip: four quiet columns with hairline dividers */}
          <ul className="mt-10 hidden grid-cols-2 gap-y-5 sm:grid short:hidden border-t border-sand-300 pt-7 sm:grid-cols-4 sm:divide-x sm:divide-sand-300 rtl:sm:divide-x-reverse">
            {ab.promise.map(({ t }, i) => {
              const Icon = promiseIcons[i];
              return (
                <li key={i} className="flex flex-col items-center gap-2 px-2 text-center">
                  <span className="grid size-11 place-items-center rounded-2xl bg-white text-gold-deep shadow-soft ring-1 ring-sand-300/80"><Icon size={19} /></span>
                  <span className="text-[13px] font-bold leading-tight text-ink">{t[lang]}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
