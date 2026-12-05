"use client";
import Image from "next/image";
import { Photo } from "@/components/Photo";
import { Zap, Tag, Bell, Lock, ArrowUpRight, Users, CheckCheck } from "lucide-react";
import { p } from "@/lib/i18n";
import { useLang } from "@/lib/lang";
import { WHATSAPP, WHATSAPP_GROUP } from "@/lib/config";

const tx = {
  tag: p("WhatsApp exclusive", "حصري على واتساب", "בלעדי בוואטסאפ"),
  h1: p("Deals you won't find", "عروض لن تجدها", "דילים שלא תמצאו"),
  h2: p("anywhere else", "في أي مكان آخر", "בשום מקום אחר"),
  l: p(
    "Join the Masia WhatsApp group for last-minute flights, flash hotel prices and secret packages. Posted only there, first come, first served.",
    "انضموا إلى مجموعة ماسيا على واتساب لرحلات اللحظة الأخيرة وأسعار فنادق خاطفة وباقات سرية. تُنشر هناك فقط، والأولوية للأسرع.",
    "הצטרפו לקבוצת הוואטסאפ של מסיה לטיסות של הרגע האחרון, מחירי מלונות בזק וחבילות סודיות. מתפרסמים רק שם, למהירים בלבד."
  ),
  join: p("Join the group", "انضم إلى المجموعة", "הצטרפו לקבוצה"),
  free: p("Free · No spam · Leave anytime", "مجاني · بدون إزعاج · غادر متى شئت", "חינם · בלי ספאם · יוצאים מתי שרוצים"),
  ask: p("Hi Masia! I'd like to join the WhatsApp deals group 🙌", "مرحباً ماسيا! أود الانضمام إلى مجموعة العروض على واتساب 🙌", "היי מסיה! אשמח להצטרף לקבוצת הדילים בוואטסאפ 🙌"),
  perks: [
    { Icon: Zap, t: p("Flash deals", "عروض خاطفة", "דילי בזק"), d: p("Prices that last hours, not weeks", "أسعار تدوم ساعات لا أسابيع", "מחירים לשעות, לא לשבועות") },
    { Icon: Tag, t: p("Members-only prices", "أسعار للأعضاء فقط", "מחירים לחברים בלבד"), d: p("Never published on the site", "لا تُنشر على الموقع أبداً", "לא מתפרסמים באתר") },
    { Icon: Bell, t: p("First to know", "أول من يعلم", "ראשונים לדעת"), d: p("New routes and seasonal drops", "وجهات جديدة وعروض موسمية", "קווים חדשים ומבצעי עונה") },
  ],
  group: p("Masia Deals ✈️", "عروض ماسيا ✈️", "הדילים של מסיה ✈️"),
  sub: p("Exclusive deals", "عروض حصرية", "דילים בלעדיים"),
  fresh: p("New deal", "عرض جديد", "דיל חדש"),
  today: p("Today only", "اليوم فقط", "היום בלבד"),
  online: p("online", "متصل", "מחוברים"),
  locked: p("Members only", "للأعضاء فقط", "לחברים בלבד"),
};

// Sample messages in the phone mockup. Purely illustrative; edit to match the kind of deals you post.
const CHAT = [
  { img: "eu/bucharest", title: p("Bucharest · 5 nights", "بوخارست · 5 ليالٍ", "בוקרשט · 5 לילות"), note: p("Flight + hotel, only 6 seats left 🔥", "طيران + فندق، بقي 6 مقاعد فقط 🔥", "טיסה + מלון, נשארו 6 מקומות 🔥"), time: "09:41" },
  { img: "deals/santorini", title: p("Santorini · weekend", "سانتوريني · عطلة نهاية الأسبوع", "סנטוריני · סופ״ש"), note: p("Caldera view upgrade, today only ✨", "ترقية بإطلالة على الكالديرا، اليوم فقط ✨", "שדרוג לנוף קלדרה, היום בלבד ✨"), time: "12:05" },
];

const GREEN = "#25D366";

export function WhatsAppDeals() {
  const { lang } = useLang();
  if (!WHATSAPP_GROUP && !WHATSAPP) return null;
  const href = WHATSAPP_GROUP || `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(tx.ask[lang])}`;
  const dir = lang === "en" ? "ltr" : "rtl";

  return (
    <section id="whatsapp-deals" className="mx-auto max-w-7xl px-3 pt-14 sm:px-6 sm:pt-24 short:pt-14">
      <div data-reveal className="wa-card relative isolate overflow-hidden rounded-[1.75rem] bg-navy px-4 pb-8 pt-9 text-white shadow-card sm:rounded-[2.5rem] sm:px-10 sm:py-14 lg:px-14 short:py-8">
        {/* glow + grid backdrop */}
        <div aria-hidden className="pointer-events-none absolute -end-24 -top-24 -z-10 h-56 w-56 rounded-full bg-[#25D366] opacity-30 blur-[90px] sm:h-80 sm:w-80 sm:blur-[110px]" />
        <div aria-hidden className="pointer-events-none absolute -bottom-32 -start-20 -z-10 h-56 w-56 rounded-full bg-gold opacity-20 blur-[90px] sm:h-80 sm:w-80 sm:blur-[120px]" />
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 opacity-[.07] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:44px_44px] [mask-image:radial-gradient(ellipse_at_center,#000_30%,transparent_75%)]" />

        {/* Phones: heading → phone → perks + button. Desktop: heading and perks/button stacked on one side, phone on the other. */}
        <div className="grid grid-cols-1 items-center gap-8 sm:gap-12 lg:grid-cols-[1.15fr_1fr] lg:grid-rows-[auto_auto] lg:gap-x-10 lg:gap-y-0 short:gap-8 short:lg:gap-y-0">
          {/* Heading */}
          <div className="text-center lg:col-start-1 lg:row-start-1 lg:self-end lg:text-start">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold ring-1 ring-white/15 backdrop-blur">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75" style={{ background: GREEN }} />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full" style={{ background: GREEN }} />
              </span>
              {tx.tag[lang]}
            </span>

            <h2 className="mt-4 text-[2rem] font-extrabold leading-[1.08] sm:mt-5 sm:text-5xl lg:text-6xl short:mt-3 short:text-5xl">
              {tx.h1[lang]}
              <span className="block bg-[linear-gradient(90deg,#25D366,#7CF0A6_45%,#D7B576)] bg-clip-text text-transparent">{tx.h2[lang]}</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-white/70 sm:mt-5 sm:text-lg lg:mx-0 short:mt-3 short:text-base">{tx.l[lang]}</p>
          </div>

          {/* Perks + button */}
          <div className="order-3 text-center lg:order-none lg:col-start-1 lg:row-start-2 lg:self-start lg:text-start">
            <ul className="grid grid-cols-3 gap-2 sm:gap-3 lg:mt-8 lg:grid-cols-1 xl:grid-cols-3 short:mt-5 short:lg:grid-cols-3">
              {tx.perks.map(({ Icon, t, d }) => (
                <li key={t.en} className="flex flex-col items-center gap-2 rounded-2xl bg-white/[.06] px-1.5 py-3 text-center ring-1 sm:p-3.5 short:py-2.5 lg:flex-row lg:items-start lg:gap-3 lg:text-start xl:flex-col xl:gap-2 short:lg:flex-col short:lg:gap-1.5 ring-white/10 transition hover:bg-white/10">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl text-navy" style={{ background: GREEN }}><Icon size={18} strokeWidth={2.4} /></span>
                  <span className="min-w-0 leading-tight">
                    <span className="block text-[12.5px] font-bold sm:text-[14px]">{t[lang]}</span>
                    <span className="mt-1 hidden text-[12.5px] text-white/60 sm:block">{d[lang]}</span>
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-col items-center gap-2.5 sm:mt-9 short:mt-5 sm:gap-3 lg:items-start">
              <a href={href} target="_blank" rel="noopener noreferrer"
                className="wa-btn group relative inline-flex w-full max-w-sm items-center justify-center gap-3 rounded-full px-14 py-3.5 text-[16px] sm:w-auto sm:py-3.5 sm:pe-3.5 sm:ps-6 sm:text-[17px] font-extrabold text-navy transition hover:-translate-y-0.5 hover:brightness-105 active:translate-y-0"
                style={{ background: GREEN }}>
                <WaGlyph className="h-6 w-6" />
                {tx.join[lang]}
                {/* phones: arrow pinned to the edge so icon + text stay centred; sm+: arrow sits right after the text */}
                <span className="absolute end-3 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-navy text-white transition group-hover:rotate-45 rtl:-scale-x-100 sm:static sm:translate-y-0"><ArrowUpRight size={18} /></span>
              </a>
              <span className="text-[13px] text-white/50">{tx.free[lang]}</span>
            </div>
          </div>

          {/* Phone mockup */}
          <div className="relative order-2 mx-auto w-full max-w-[310px] lg:order-none lg:col-start-2 lg:row-span-2 lg:row-start-1 sm:max-w-[390px] short:max-w-[340px]">
            <div aria-hidden className="absolute inset-6 -z-10 rounded-[3rem] bg-[#25D366] opacity-40 blur-3xl" />
            <div className="wa-float rounded-[2.6rem] bg-gradient-to-b from-white/25 to-white/5 p-[7px] shadow-[0_40px_80px_-20px_rgba(0,0,0,.6)]">
              <div dir={dir} className="overflow-hidden rounded-[2.2rem] bg-[#0B141A]">
                {/* chat header */}
                <div className="flex items-center gap-2.5 bg-[#1F2C34] px-3.5 pb-2.5 pt-4 sm:px-4 sm:pb-3 sm:pt-5 short:pt-3.5 short:pb-2">
                  <Image src="/brand/masia-logo.jpg" alt="" width={38} height={38} className="h-[38px] w-[38px] rounded-full object-cover" />
                  <div className="min-w-0 flex-1 leading-tight">
                    <p className="truncate text-[14.5px] font-bold">{tx.group[lang]}</p>
                    <p className="flex items-center gap-1 text-[11.5px] text-white/55"><Users size={11} />{tx.sub[lang]} · <span style={{ color: GREEN }}>{tx.online[lang]}</span></p>
                  </div>
                </div>
                {/* messages */}
                <div className="space-y-2.5 short:space-y-2 short:py-3 bg-[radial-gradient(circle_at_20%_10%,rgba(37,211,102,.08),transparent_50%)] px-3 py-4">
                  {CHAT.map((m, i) => (
                    <div key={m.img} className={`wa-msg max-w-[88%] ${i > 0 ? "hidden sm:block" : ""} rounded-2xl rounded-ss-sm bg-[#1F2C34] p-1.5 shadow`} style={{ ["--d" as string]: `${i * 900}ms` }}>
                      <div className="relative aspect-[16/10] short:aspect-[16/7] overflow-hidden rounded-xl">
                        <Photo img={m.img} alt="" fill sizes="(max-width:640px) 85vw, 400px" quality={90} className="object-cover" />
                        <span className="absolute start-2 top-2 inline-flex items-center gap-1 rounded-full bg-black/75 px-2.5 py-1 text-[11px] font-bold text-white ring-1 ring-white/15"><Lock size={11} />{tx.locked[lang]}</span>
                      </div>
                      <div className="px-2 pb-0.5 pt-2.5">
                        <p className="text-[14.5px] font-extrabold leading-tight" style={{ color: GREEN }}>{m.title[lang]}</p>
                        <p className="mt-1 text-[13.5px] font-medium leading-snug text-white">{m.note[lang]}</p>
                        <p className="mt-1 flex items-center justify-end gap-1 text-[10px] text-white/40"><bdi dir="ltr">{m.time}</bdi><CheckCheck size={13} className="text-[#53BDEB]" /></p>
                      </div>
                    </div>
                  ))}
                  {/* typing indicator */}
                  <div className="wa-msg flex w-fit items-center gap-1 rounded-2xl rounded-ss-sm bg-[#1F2C34] px-3.5 py-3 short:hidden [--d:900ms] sm:[--d:1800ms]">
                    {[0, 1, 2].map((k) => <span key={k} className="wa-dot h-1.5 w-1.5 rounded-full bg-white/60" style={{ animationDelay: `${k * 160}ms` }} />)}
                  </div>
                </div>
              </div>
            </div>
            {/* floating badge */}
            <div className="wa-badge absolute -start-3 top-16 hidden rounded-2xl bg-white px-3 py-2 text-ink shadow-card sm:block">
              <p className="text-[10.5px] font-bold uppercase tracking-wider text-ink-soft">{tx.fresh[lang]}</p>
              <p className="text-base font-extrabold leading-tight">🔥 {tx.today[lang]}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function WaGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden className={className} fill="currentColor">
      <path d="M16 3C8.8 3 3 8.7 3 15.8c0 2.5.7 4.9 2 6.9L3 29l6.5-2c1.9 1 4.1 1.6 6.5 1.6 7.2 0 13-5.7 13-12.8S23.2 3 16 3Zm0 23.3c-2.1 0-4.1-.6-5.8-1.7l-.4-.2-3.9 1.2 1.2-3.7-.3-.4a10.4 10.4 0 0 1-1.6-5.6C5.2 10 10 5.3 16 5.3S26.8 10 26.8 15.8 22 26.3 16 26.3Zm5.9-7.8c-.3-.2-1.9-1-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.4.3-.6.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8 0 1.6 1.2 3.2 1.4 3.4.2.2 2.4 3.6 5.8 5 .8.4 1.4.6 1.9.7.8.3 1.5.2 2.1.1.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4Z" />
    </svg>
  );
}
