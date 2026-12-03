"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Search, ArrowLeft, ArrowRight, MessageCircle, Globe2, Clock3, MailCheck, Sparkles, SlidersHorizontal, Check, Lock } from "lucide-react";
import { p } from "@/lib/i18n";
import { useLang } from "@/lib/lang";
import { TRAVELOR_URL } from "@/lib/config";

const tx = {
  tag: p("Masia Smart Booking", "نظام الحجز الذكي من ماسيا", "Masia Smart Booking"),
  isNew: p("New", "جديد", "חדש"),
  h1: p("Masia's", "نظام الحجز", "מערכת ההזמנות"),
  h2: p("smart booking system", "الذكي من ماسيا", "החכמה של Masia"),
  l: p(
    "Search, compare and book hotels all over the world in a few clicks, any time of day. Fast, simple, and with confirmation straight to your email.",
    "ابحثوا وقارنوا واحجزوا فنادق في كل أنحاء العالم ببضع نقرات، في أي وقت من اليوم. سريع وبسيط، مع تأكيد مباشر إلى بريدكم.",
    "חפשו, השוו והזמינו מלונות בכל העולם בכמה קליקים, בכל שעה ביום. מהיר, פשוט, ועם אישור ישר למייל.",
  ),
  features: [
    { Icon: SlidersHorizontal, t: p("Smart search & compare", "بحث ومقارنة ذكية", "חיפוש והשוואה חכמים"), d: p("Hotels and prices side by side", "الفنادق والأسعار جنباً إلى جنب", "מלונות ומחירים זה לצד זה") },
    { Icon: Globe2, t: p("Hotels worldwide", "فنادق حول العالم", "מלונות בכל העולם"), d: p("From city breaks to island resorts", "من رحلات المدن إلى منتجعات الجزر", "מחופשת עיר ועד ריזורט באי") },
    { Icon: MailCheck, t: p("Instant confirmation", "تأكيد فوري", "אישור מיידי"), d: p("Booking details straight to your inbox", "تفاصيل الحجز مباشرة إلى بريدك", "פרטי ההזמנה ישר למייל") },
    { Icon: Clock3, t: p("Book any time", "احجز في أي وقت", "מזמינים בכל שעה"), d: p("24/7, at your own pace", "على مدار الساعة وعلى راحتك", "24/7, בקצב שלכם") },
  ],
  cta: p("Open the booking system", "افتحوا نظام الحجز", "כניסה למערכת ההזמנות"),
  help: p("Rather have us plan it all?", "تفضّلون أن نخطط لكم كل شيء؟", "מעדיפים שנתכנן הכול בשבילכם?"),
  talk: p("Talk to us", "تحدثوا معنا", "דברו איתנו"),
  fDest: p("Destination", "الوجهة", "יעד"), fDestPh: p("Where to?", "إلى أين؟", "לאן טסים?"),
  fDates: p("Dates", "التواريخ", "תאריכים"), fDatePh: p("Add dates", "أضف التواريخ", "בחרו תאריכים"),
  pick: p("Popular:", "الأكثر طلباً:", "פופולרי:"),
  // floating illustration
  // browser preview of the live system (mirrors its search page)
  sysH: p("Hotels", "فنادق", "מלונות"),
  sysB: p("The best hotel", "أفضل فندق", "המלון הטוב ביותר"),
  sysL: p(", at the best price!", "، بأفضل سعر!", ", במחיר הטוב ביותר!"),
  sysDest: p("Destination or hotel name...", "الوجهة أو اسم الفندق...", "יעד או שם מלון..."),
  sysIn: p("Check-in", "الوصول", "הגעה"), sysOut: p("Check-out", "المغادرة", "עזיבה"), sysNight: p("1 night", "ليلة واحدة", "לילה אחד"),
  sysRooms: p("Rooms", "غرف", "חדרים"), sysAdults: p("Adults", "بالغون", "מבוגרים"), sysKids: p("Children", "أطفال", "ילדים"),
  sysGo: p("Search", "بحث", "חיפוש"),
  okT: p("Booking confirmed", "تم تأكيد الحجز", "ההזמנה אושרה"),
  okD: p("Details sent to your email", "أُرسلت التفاصيل إلى بريدك", "הפרטים נשלחו למייל"),
  // kept for reference (removed from the page on request); could move to the terms page
  disc: p(
    "Masia Smart Booking is powered by our partner Travelor. Bookings are made directly with Travelor under its terms, and we may earn a commission at no extra cost to you.",
    "نظام الحجز الذكي من ماسيا يعمل بالشراكة مع Travelor. يتم الحجز مباشرة مع Travelor وفق شروطها، وقد نحصل على عمولة دون أي تكلفة إضافية عليك.",
    "מערכת ההזמנות של Masia פועלת בשיתוף עם השותפה שלנו Travelor. ההזמנה מתבצעת ישירות מול Travelor ובכפוף לתנאיה, וייתכן שנקבל עמלה ללא עלות נוספת עבורכם.",
  ),
};

const DEST = [
  { e: "🌴", n: p("Thailand", "تايلاند", "תאילנד") }, { e: "⛩️", n: p("Japan", "اليابان", "יפן") },
  { e: "🏝️", n: p("Maldives", "المالديف", "המלדיביים") }, { e: "⛵", n: p("Santorini", "سانتوريني", "סנטוריני") },
  { e: "🗼", n: p("Paris", "باريس", "פריז") }, { e: "🌺", n: p("Bali", "بالي", "באלי") },
];

const LINK = { target: "_blank", rel: "sponsored noopener noreferrer" } as const;

// "Masia Smart Booking": an open, editorial layout on the page background (no big card).
// Copy side: tag, heading, lead, a 2x2 feature list, CTA, popular picks.
// Visual side: the resort photo in an arch, a thin gold outline behind it, a frosted search bar floating over
// the bottom of the photo and a "booking confirmed" toast at the top. Every field, chip and button opens Travelor.
export function SelfBook() {
  const { lang } = useLang();
  // preview dates = tomorrow and the day after (set after mount, so server and browser agree)
  const [dates, setDates] = useState<[Date, Date] | null>(null);
  useEffect(() => { const d = new Date(); d.setDate(d.getDate() + 1); const e = new Date(d); e.setDate(e.getDate() + 1); setDates([d, e]); }, []);
  if (!TRAVELOR_URL) return null;
  const url = TRAVELOR_URL;
  const Arrow = lang === "en" ? ArrowRight : ArrowLeft;

  return (
    <section id="book-yourself" className="relative mx-auto max-w-7xl px-4 pt-16 sm:px-6 sm:pt-24 short:pt-14">
      {/* copy first, system preview second (left side in Hebrew/Arabic) */}
      <div className="grid items-center gap-7 sm:gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16 short:lg:gap-12">
        {/* ---- Copy ---- (below lg: "contents", so heading / preview / features card / extras stack as rows: heading, preview, card) */}
        <div data-reveal className="contents min-w-0 text-center sm:text-start lg:block">
          <div className="order-1 lg:order-none">
          <span className="inline-flex items-center gap-2 rounded-full bg-white py-1 pe-4 ps-1 text-xs font-bold text-ink shadow-soft ring-1 ring-sand-300">
            <span className="rounded-full bg-ink px-2.5 py-0.5 text-[10.5px] font-extrabold uppercase tracking-wider text-[#E9D3A6]">{tx.isNew[lang]}</span>
            <Sparkles size={13} className="text-gold-deep" />{tx.tag[lang]}
          </span>
          <h2 className="mt-5 text-[2rem] font-extrabold leading-[1.15] text-ink sm:text-[2.7rem] xl:text-[3.1rem] short:mt-4 short:text-[2.7rem]">
            <span className="block">{tx.h1[lang]}</span>
            <span className="block bg-gradient-to-r from-[#C2935F] via-[#B8894F] to-[#8C6A33] bg-clip-text pb-1 text-transparent">{tx.h2[lang]}</span>
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-[14.5px] leading-relaxed text-ink-soft sm:mx-0 sm:text-lg short:text-base">{tx.l[lang]}</p>
          </div>

          {/* features + CTA in one navy card: 2x2 features with hairline dividers, gold button set into the bottom */}
          <div className="relative order-3 -mt-7 overflow-hidden rounded-b-[1.6rem] border-t-2 border-[#D7B576]/70 bg-gradient-to-br from-[#1A3068] via-[#0B1A3D] to-[#051127] text-start text-white shadow-[0_40px_80px_-30px_rgba(5,17,39,.75)] sm:mt-0 sm:rounded-[1.6rem] sm:border-t-0 sm:shadow-card lg:order-none lg:mt-7 short:mt-5">
            <span aria-hidden className="pointer-events-none absolute -end-16 -top-16 size-48 rounded-full bg-[#D7B576]/20 blur-3xl" />
            <ul className="relative grid grid-cols-2">
              {tx.features.map(({ Icon, t, d }, i) => (
                <li key={t.en} className={`flex items-center gap-2.5 p-3 sm:items-start sm:gap-3 sm:p-5 short:sm:py-4 ${i % 2 === 0 ? "border-e border-white/10" : ""} ${i < 2 ? "border-b border-white/10" : ""}`}>
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-white/10 text-[#E9D3A6] ring-1 ring-white/15 sm:size-10"><Icon size={18} /></span>
                  <span className="min-w-0 leading-tight">
                    <b className="block text-[13px] text-white sm:text-[15px]">{t[lang]}</b>
                    <span className="mt-1 hidden text-[12.5px] leading-snug text-white/65 sm:block sm:text-[13px]">{d[lang]}</span>
                  </span>
                </li>
              ))}
            </ul>
            <div className="relative border-t border-white/10 p-2.5">
              <a href={url} {...LINK}
                className="group/cta flex w-full items-center justify-center gap-2.5 rounded-[1.15rem] bg-gradient-to-r from-[#E9D3A6] via-[#D7B576] to-[#C2935F] py-3.5 text-[16px] font-extrabold text-ink shadow-[0_12px_28px_-12px_rgba(215,181,118,.8)] transition duration-300 hover:brightness-105 short:py-3">
                {tx.cta[lang]}
                <Arrow size={18} className="transition-transform duration-300 group-hover/cta:-translate-x-1 ltr:group-hover/cta:translate-x-1" />
              </a>
            </div>
          </div>

          {/* popular picks + "rather have us plan it" (tablets & desktop; cut on phones to keep the section short) */}
          <div className="order-4 hidden border-t border-sand-300 pt-5 sm:block lg:order-none lg:mt-6 short:mt-5 short:pt-4">
            <div className="flex min-w-0 items-center justify-center gap-2 sm:justify-start">
              <span className="shrink-0 text-[12.5px] font-bold text-ink-soft">{tx.pick[lang]}</span>
              <ul className="no-scrollbar flex min-w-0 gap-1.5 overflow-x-auto">
                {DEST.map((d) => (
                  <li key={d.n.en} className="shrink-0">
                    <a href={url} {...LINK} className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[12.5px] font-semibold text-ink ring-1 ring-sand-300 transition hover:ring-gold">
                      <span aria-hidden>{d.e}</span>{d.n[lang]}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <a href="#contact" className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-bold text-ink-soft underline-offset-4 transition hover:text-ink hover:underline">
              <MessageCircle size={16} className="shrink-0 text-[#25D366]" />{tx.help[lang]} <span className="whitespace-nowrap text-gold-deep">{tx.talk[lang]}</span>
            </a>
          </div>
        </div>

        {/* ---- Visual: a browser-window preview of the real booking system (same layout as the live search page) ---- */}
        <div data-reveal className="relative order-2 mx-auto w-full min-w-0 max-w-[600px] px-0 pb-0 lg:order-none sm:px-4 sm:pb-10 lg:px-0 short:max-w-[545px]">
          {/* offset gold frame, like the About photo */}
          <div aria-hidden className="absolute inset-x-1 bottom-10 top-0 -z-10 hidden translate-x-4 translate-y-4 rounded-2xl border-2 border-[#D7B576]/45 rtl:-translate-x-4 sm:inset-x-4 sm:block sm:translate-x-5 sm:translate-y-5 rtl:sm:-translate-x-5 lg:inset-x-0" />
          <div aria-hidden className="pointer-events-none absolute -inset-10 -z-10 bg-[radial-gradient(closest-side,rgba(215,181,118,.4),transparent)] blur-2xl" />

          <a href={url} {...LINK} aria-label={tx.cta[lang]}
            className="group block overflow-hidden rounded-t-[1.6rem] bg-white ring-1 ring-black/10 transition duration-500 sm:rounded-2xl sm:shadow-[0_40px_90px_-35px_rgba(5,17,39,.7)] sm:hover:-translate-y-1">
            {/* browser bar */}
            <div className="flex items-center gap-3 border-b border-sand-200 bg-[#F3F1EC] px-3.5 py-2.5" dir="ltr">
              <span aria-hidden className="flex gap-1.5"><span className="size-2.5 rounded-full bg-[#FF6159]" /><span className="size-2.5 rounded-full bg-[#FFBD2E]" /><span className="size-2.5 rounded-full bg-[#28C941]" /></span>
              <span className="mx-auto flex min-w-0 max-w-[70%] flex-1 items-center justify-center gap-1.5 truncate rounded-lg bg-white px-3 py-1 text-[11.5px] font-semibold text-ink-soft ring-1 ring-sand-200">
                <Lock size={11} className="shrink-0 text-[#11663F]" /><span className="truncate">Masia Smart Booking</span>
              </span>
              <span aria-hidden className="w-[42px]" />
            </div>

            {/* page: photo, title, search panel */}
            <div className="relative isolate flex flex-col justify-center px-3 py-5 sm:min-h-[30rem] sm:py-8 sm:px-6 lg:min-h-[34rem] short:lg:min-h-[28rem]" dir={lang === "en" ? "ltr" : "rtl"}>
              <Image src="/img/hero/paris.jpg" alt="" fill sizes="(max-width:1024px) 95vw, 560px" className="-z-20 object-cover object-[50%_35%] transition-transform duration-[1800ms] ease-out group-hover:scale-105" />
              <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-[#0B1A3D]/20 via-transparent to-[#051127]/35" />

              <p className="text-center text-[19px] font-extrabold text-white drop-shadow-[0_2px_8px_rgba(0,0,0,.35)] sm:text-[28px]">{tx.sysH[lang]}</p>
              <p className="mx-auto mt-1.5 w-fit rounded-md bg-white px-2.5 py-0.5 text-[10.5px] sm:mt-2 sm:px-3 sm:py-1 text-ink-soft shadow-soft sm:text-[13px]">
                <b className="text-ink">{tx.sysB[lang]}</b>{tx.sysL[lang]}
              </p>

              {/* search panel */}
              <div className="mt-4 rounded-xl bg-white p-2 shadow-[0_18px_40px_-18px_rgba(0,0,0,.55)] sm:mt-7">
                <div className="grid gap-1.5">
                  <span className="flex items-center gap-2 rounded-lg bg-[#F2F3F5] px-3 py-2.5 text-[13px] text-ink-soft">
                    <Search size={15} className="shrink-0 text-ink" />{tx.sysDest[lang]}
                  </span>
                  <div className="grid grid-cols-2 gap-1.5">
                    {/* dates: check-in → check-out, nights in the middle */}
                    <span className="flex items-center justify-between gap-1 rounded-lg bg-[#F2F3F5] px-2.5 py-1.5">
                      <Day label={tx.sysIn[lang]} d={dates?.[0]} lang={lang} />
                      <span className="flex flex-col items-center text-[9.5px] text-ink-soft">
                        {tx.sysNight[lang]}<ArrowLeft size={14} className="text-ink ltr:rotate-180" />
                      </span>
                      <Day label={tx.sysOut[lang]} d={dates?.[1]} lang={lang} />
                    </span>
                    {/* rooms / adults / children */}
                    <span className="grid grid-cols-3 rounded-lg bg-[#F2F3F5] px-1 py-1.5 text-center">
                      {[[tx.sysRooms, 1], [tx.sysAdults, 2], [tx.sysKids, 0]].map(([l, n]) => (
                        <span key={(l as typeof tx.sysRooms).en} className="leading-tight">
                          <span className="block text-[9.5px] text-gold-deep">{(l as typeof tx.sysRooms)[lang]}</span>
                          <span className="block text-[17px] font-medium text-ink">{n as number}</span>
                        </span>
                      ))}
                    </span>
                  </div>
                  <span className="mx-auto mt-0.5 flex w-1/2 items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-[#D7B576] to-[#C2935F] py-2 text-[13px] font-extrabold text-ink shadow-soft transition group-hover:brightness-105">
                    <Search size={14} strokeWidth={2.5} />{tx.sysGo[lang]}
                  </span>
                </div>
              </div>
            </div>
          </a>

          {/* floating "booking confirmed" toast */}
          <div className="bob absolute -end-1 bottom-2 hidden items-center sm:flex gap-3 rounded-2xl bg-white/95 py-3 pe-4 ps-3 shadow-[0_24px_50px_-20px_rgba(5,17,39,.55)] ring-1 ring-sand-300/80 backdrop-blur sm:-end-2 2xl:-end-8">
            <span className="grid size-9 place-items-center rounded-full bg-[#E3F4EC] text-[#11663F]"><Check size={18} strokeWidth={2.75} /></span>
            <span className="leading-tight">
              <b className="block text-[13px] text-ink">{tx.okT[lang]}</b>
              <span className="mt-0.5 block text-[11.5px] text-ink-soft">{tx.okD[lang]}</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

// One date in the preview's date box: label, big day number, weekday + month (like the live system)
function Day({ label, d, lang }: { label: string; d?: Date; lang: string }) {
  const loc = lang === "en" ? "en-GB" : lang;
  return (
    <span className="min-w-0 text-center leading-tight">
      <span className="block text-[9.5px] text-gold-deep">{label}</span>
      <span className="flex items-center justify-center gap-1">
        <span className="text-[17px] font-medium text-ink">{d ? d.getDate() : "–"}</span>
        <span className="text-[9px] leading-[1.1] text-ink-soft">
          {d && <>{new Intl.DateTimeFormat(loc, { weekday: "short" }).format(d)}<br />{new Intl.DateTimeFormat(loc, { month: "short" }).format(d)}</>}
        </span>
      </span>
    </span>
  );
}
