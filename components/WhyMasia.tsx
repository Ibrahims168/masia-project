"use client";
import { Photo } from "@/components/Photo";
import { ArrowLeft, ArrowRight, Star, ShieldCheck, Headphones, Zap, Layers, CheckCheck, BadgeCheck, Send, MessageCircle } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { t, p } from "@/lib/i18n";
import { useLang } from "@/lib/lang";
import { WHATSAPP } from "@/lib/config";


const ui = {
  pill: p("5-star customer service", "خدمة عملاء 5 نجوم", "שירות לקוחות 5 כוכבים"),
  h: p("Service you won't find anywhere else", "خدمة لن تجدها في أي مكان آخر", "שירות שלא תמצאו בשום מקום אחר"),
  l: p("Planning a trip is just the start. We stay with you before, during and after it, so you're never on your own.",
    "التخطيط للرحلة مجرد البداية. نبقى معك قبلها وخلالها وبعدها، فلن تكون وحدك أبداً.",
    "תכנון הטיול הוא רק ההתחלה. אנחנו איתכם לפני, במהלך ואחרי, כך שאתם אף פעם לא לבד."),
  wa: p("Talk to a planner", "تحدث مع مخطط رحلات", "דברו עם מתכנן"),
};

const promises = [
  { Icon: Headphones, t: p("Real people, 24/7", "أشخاص حقيقيون، 24/7", "אנשים אמיתיים, 24/7"),
    d: p("No bots and no call centre. Your own planner answers on WhatsApp, day or night.", "بلا روبوتات ولا مركز اتصال. مخطط رحلتك يرد عبر واتساب ليلاً ونهاراً.", "בלי בוטים ובלי מוקד. המתכנן האישי שלכם עונה בוואטסאפ, ביום ובלילה.") },
  { Icon: Zap, t: p("Fast, real answers", "ردود سريعة وحقيقية", "תשובות מהירות ואמיתיות"),
    d: p("Flight delayed? Plans changed? We fix it fast, while you keep enjoying the trip.", "تأخرت الرحلة؟ تغيرت الخطط؟ نحلها بسرعة وأنت تستمتع برحلتك.", "הטיסה התעכבה? התוכניות השתנו? אנחנו מסדרים מהר, ואתם ממשיכים ליהנות.") },
  { Icon: ShieldCheck, t: p("Everything in writing", "كل شيء مكتوب", "הכול בכתב"),
    d: p("Every flight, hotel and tour is confirmed in writing. No surprises.", "كل رحلة وفندق وجولة مؤكدة كتابياً. بلا مفاجآت.", "כל טיסה, מלון וסיור מאושרים בכתב. בלי הפתעות.") },
  // "Asia & Europe specialists" already is the section heading, so the 4th promise is the one-team plan
  { Icon: Layers, t: t.why[0].t, d: t.why[0].d },
];

// Illustrative demo chat (not a real conversation): customer (outgoing, green) and their Masia planner (incoming).
// `from` = the stage at which the message appears.
const chat = [
  { me: true, from: 1, at: "23:41", m: p("Hi! Our flight to Athens is delayed by 3 hours 😩", "مرحباً! رحلتنا إلى أثينا متأخرة 3 ساعات 😩", "היי! הטיסה שלנו לאתונה מתעכבת ב-3 שעות 😩") },
  { me: false, from: 3, at: "23:42", m: p("No worries, we're on it! We've moved your airport transfer and told the hotel you'll arrive late 🙌", "لا تقلقوا، نحن نتابع! نقلنا موعد التوصيل من المطار وأبلغنا الفندق بوصولكم المتأخر 🙌", "אל דאגה, אנחנו על זה! הזזנו את ההסעה מהשדה ועדכנו את המלון שתגיעו מאוחר 🙌") },
  { me: false, from: 4, at: "23:42", m: p("Your room is waiting. Grab a coffee, everything is handled ☕", "غرفتكم بانتظاركم. استمتعوا بقهوة، كل شيء تحت السيطرة ☕", "החדר מחכה לכם. תיהנו מקפה, הכול מסודר ☕") },
  { me: true, from: 5, at: "23:44", m: p("You're amazing!! Best service we've ever had, thank you so much 🙏❤️", "أنتم رائعون!! أفضل خدمة حصلنا عليها، شكراً جزيلاً 🙏❤️", "אתם מדהימים!! השירות הכי טוב שהיה לנו, תודה ענקית 🙏❤️") },
  { me: false, from: 7, at: "23:45", m: p("That's what we're here for. Have an amazing trip! ✨", "هذا ما نحن هنا من أجله. رحلة رائعة! ✨", "בשביל זה אנחנו כאן. שיהיה לכם טיול מדהים! ✨") },
];
const badge = {
  fast: p("Handled in real time", "تمت المعالجة فوراً", "טופל בזמן אמת"),
  human: p("A real person, not a bot", "شخص حقيقي، ليس روبوتاً", "בן אדם אמיתי, לא בוט"),
  happy: p("Happy travellers", "مسافرون سعداء", "מטיילים מרוצים"),
  name: p("Masia · your planner", "ماسيا · مخطط رحلتك", "Masia · המתכנן שלכם"),
  online: p("online", "متصل", "מחובר"),
  typing: p("typing…", "يكتب…", "מקליד…"),
  input: p("Message", "رسالة", "הודעה"),
};
type Lang = keyof typeof badge.name;

// stages: 1 msg, 2 typing, 3-4 replies, 5 thank-you, 6 typing, 7 reply, 8 heart reaction + hold; then loops
// Paced like a real chat: time to read each bubble, typing that feels human, a long hold at the end.
const STAGE_MS = [1400, 2400, 3400, 3000, 3200, 2400, 3200, 2000, 7000];
const LAST = STAGE_MS.length - 1;

function useInView<T extends Element>(threshold = 0.3) {
  const ref = useRef<T>(null);
  const [v, setV] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => setV(e.isIntersecting), { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, v] as const;
}

function ChatHeader({ lang, typing, notch }: { lang: Lang; typing: boolean; notch?: boolean }) {
  return (
    <div className={`relative z-10 flex items-center gap-3 bg-[#1F2C34] px-4 pb-2.5 ${notch ? "pt-9" : "pt-2.5"}`}>
      <span className="relative grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#F3E6C9] to-[#D7B576] font-brand text-base font-medium text-ink">
        M<span className="absolute -bottom-0.5 -end-0.5 size-3 rounded-full bg-[#25D366] ring-2 ring-[#1F2C34]" />
      </span>
      <span className="min-w-0 flex-1 leading-tight">
        <b className="flex items-center gap-1 truncate text-[13.5px]">{badge.name[lang]}<BadgeCheck size={14} className="shrink-0 text-[#25D366]" /></b>
        <span className={`text-[11.5px] transition-colors ${typing ? "text-[#25D366]" : "text-[#8696A0]"}`}>{typing ? badge.typing[lang] : badge.online[lang]}</span>
      </span>
    </div>
  );
}

// messages: newest at the bottom, older ones slide up out of view (never over the header)
function ChatMessages({ lang, stage, typing, className }: { lang: Lang; stage: number; typing: boolean; className: string }) {
  return (
    <div className={`flex min-h-0 flex-col justify-end gap-2 overflow-hidden bg-[#0B141A] bg-[radial-gradient(rgba(255,255,255,.045)_1px,transparent_1px)] px-3 pb-2.5 pt-3 [background-size:14px_14px] [mask-image:linear-gradient(to_bottom,transparent,#000_18%)] ${className}`}>
      {chat.map((c, i) => stage >= c.from && (
        <div key={i} className={`wa-msg relative max-w-[84%] shrink-0 rounded-2xl px-3 py-1.5 text-[13px] leading-snug shadow-[0_1px_1px_rgba(0,0,0,.3)] ${c.me ? "self-end rounded-ee-md bg-[#005C4B]" : "self-start rounded-es-md bg-[#1F2C34]"} ${c.from === 5 && stage >= LAST ? "mb-3" : ""}`}>
          {c.m[lang]}
          <span className="mt-0.5 flex items-center justify-end gap-1 text-[10px] text-white/80" dir="ltr">
            {/* grey ticks until the planner has read it, then blue */}
            {c.at}{c.me && <CheckCheck size={13} className={`transition-colors duration-700 ${stage > c.from ? "text-[#53BDEB]" : "text-white/45"}`} />}
          </span>
          {/* heart reaction on the thank-you message */}
          {c.from === 5 && stage >= LAST && (
            <span className="pop-in absolute -bottom-3.5 start-3 grid h-6 place-items-center rounded-full bg-[#1F2C34] px-1.5 text-[12px] ring-2 ring-[#0B141A]">❤️</span>
          )}
        </div>
      ))}
      {typing && (
        <div className="wa-msg flex shrink-0 gap-1 self-start rounded-2xl rounded-es-md bg-[#1F2C34] px-3.5 py-3">
          {[0, 1, 2].map((n) => <span key={n} className="wa-dot size-1.5 rounded-full bg-white/70" style={{ animationDelay: `${n * 150}ms` }} />)}
        </div>
      )}
    </div>
  );
}

export function WhyMasia() {
  const { lang } = useLang();
  const Arrow = lang === "en" ? ArrowRight : ArrowLeft;
  const [panel, inView] = useInView<HTMLDivElement>(0.1);
  const [seen, setSeen] = useState(false); // cards animate in once
  const [stage, setStage] = useState(1);
  const [still, setStill] = useState(false);

  useEffect(() => { if (inView) setSeen(true); }, [inView]);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.classList.contains("a11y-still")) { setStill(true); setStage(LAST); }
  }, []);
  useEffect(() => {
    if (still || !inView) return;
    const id = setTimeout(() => setStage((s) => s >= STAGE_MS.length - 1 ? 1 : s + 1), STAGE_MS[stage]);
    return () => clearTimeout(id);
  }, [stage, inView, still]);

  const typing = stage === 2 || stage === 6;
  const chatLabel = chat.map((c) => c.m[lang]).join(" / ");

  return (
    <section id="trust" className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 sm:pt-24 short:pt-14">
      {/* Two-level heading: "Asia & Europe" big in gold, the rest smaller under it; tagline under it (phones) or on the other side (desktop) */}
      <div className="mb-8 flex flex-col items-center gap-5 sm:items-start lg:mb-10 lg:flex-row lg:items-end lg:justify-between lg:gap-12 short:mb-5">
        <div data-reveal className="max-w-2xl text-center sm:text-start">
          <span className="inline-block rounded-full bg-ink px-4 py-1.5 text-xs font-semibold text-sand-50">{t.whyTag[lang]}</span>
          <h2 className="mt-4 short:mt-3">
            <span className="block bg-gradient-to-r from-[#C2935F] via-[#B8894F] to-[#8C6A33] bg-clip-text pb-1 text-[2.6rem] font-extrabold leading-[1.05] text-transparent sm:text-6xl short:text-5xl">{t.whyHa[lang]}</span>
            <span className="mt-1.5 block text-xl font-extrabold leading-snug text-ink sm:text-[1.85rem] short:text-2xl">{t.whyHb[lang]}</span>
          </h2>
          <p className="mx-auto mt-3 max-w-sm text-[15px] font-medium leading-relaxed text-ink-soft sm:mx-0 lg:hidden">{t.whyH2[lang]}</p>
        </div>
        <p data-reveal className="hidden max-w-xs items-center gap-3 pb-2 text-[17px] font-semibold leading-snug text-ink-soft lg:flex">
          <span aria-hidden className="h-10 w-1 shrink-0 rounded-full bg-gradient-to-b from-[#D7B576] to-[#C2935F]" />{t.whyH2[lang]}
        </p>
      </div>

      {/* Dark panel inside a slowly rotating gold border */}
      <div ref={panel} className="relative overflow-hidden rounded-[2.1rem] p-[1.5px] shadow-[0_30px_80px_-30px_rgba(5,17,39,.7)]">
      <div aria-hidden className="sb-spin absolute -inset-[60%] bg-[conic-gradient(from_0deg,transparent_0deg,#D7B576_50deg,transparent_110deg,transparent_180deg,#25D366_230deg,transparent_290deg)] opacity-70" />
      <div className="relative isolate overflow-hidden rounded-[2rem] bg-[#061028] text-white">
        <Photo img="sections/why" alt="" fill sizes="(max-width:1280px) 100vw, 1280px" className="-z-30 object-cover opacity-25" />
        <div aria-hidden className="absolute inset-0 -z-20 bg-gradient-to-br from-[#0B1A3D]/90 via-[#061028]/95 to-[#051127]" />
        <div aria-hidden className="sb-aurora pointer-events-none absolute -end-24 -top-32 -z-10 size-[26rem] rounded-full bg-[radial-gradient(closest-side,rgba(215,181,118,.25),transparent)] blur-2xl" />
        <div aria-hidden className="sb-aurora-2 pointer-events-none absolute -bottom-40 -start-24 -z-10 size-[28rem] rounded-full bg-[radial-gradient(closest-side,rgba(37,211,102,.18),transparent)] blur-2xl" />
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 opacity-[.05] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:32px_32px] [mask-image:radial-gradient(ellipse_at_center,#000,transparent_75%)]" />

        <div className="grid items-center gap-8 p-5 sm:p-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-10 lg:p-10 short:lg:px-8 short:lg:py-6">
          {/* Promises */}
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/[.08] px-3.5 py-1.5 text-[12.5px] font-bold text-[#E9D3A6] ring-1 ring-white/15 short:hidden">
              <span className="flex gap-0.5 text-[#D7B576]">{[0, 1, 2, 3, 4].map((n) => <Star key={n} size={11} fill="currentColor" strokeWidth={0} />)}</span>{ui.pill[lang]}
            </span>
            <h3 className="mt-4 text-[1.75rem] font-extrabold leading-[1.15] tracking-tight sm:text-4xl sm:leading-tight short:mt-0 short:text-[1.75rem]">
              <span className="bg-gradient-to-r from-white via-[#F3E6C9] to-[#D7B576] bg-clip-text text-transparent">{ui.h[lang]}</span>
            </h3>
            <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-white/65 sm:text-[17px] short:mt-2 short:text-[15px]">{ui.l[lang]}</p>

            {/* promises: a gold vertical timeline on phones; 2x2 glass cards on sm+ */}
            <ul className="mt-6 grid sm:grid-cols-2 sm:gap-3 short:mt-4 short:gap-2.5">
              {promises.map(({ Icon, t: title, d }, i) => (
                <li key={i} style={{ transitionDelay: `${i * 110}ms` }}
                  className={`group relative flex items-start gap-3.5 pb-5 transition-all duration-700 ease-out last:pb-0 before:absolute before:bottom-1 before:start-5 before:top-12 before:w-px before:-translate-x-1/2 before:bg-gradient-to-b before:from-[#D7B576]/70 before:to-[#D7B576]/10 last:before:hidden rtl:before:translate-x-1/2 sm:overflow-hidden sm:rounded-2xl sm:bg-white/[.05] sm:p-4 sm:ring-1 sm:ring-white/10 sm:backdrop-blur-sm sm:before:hidden sm:hover:-translate-y-1 sm:hover:bg-white/[.08] sm:hover:ring-[#D7B576]/50 short:py-3 ${seen ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"}`}>
                  {/* light sweep on hover (cards only) */}
                  <span aria-hidden className="pointer-events-none absolute -inset-y-4 -start-1/2 hidden w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 transition-all duration-700 group-hover:start-[120%] group-hover:opacity-100 sm:block" />
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#F3E6C9] to-[#D7B576] text-ink shadow-[0_0_24px_-6px_rgba(215,181,118,.8)] transition duration-500 group-hover:rotate-[-6deg] group-hover:scale-110">
                    <Icon size={18} strokeWidth={1.9} />
                  </span>
                  <span className="min-w-0 pt-0.5 sm:pt-0">
                    <b className="block text-[15.5px] leading-snug">{title[lang]}</b>
                    <span className="mt-1 block text-[13px] leading-relaxed text-white/60 sm:line-clamp-2">{d[lang]}</span>
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:gap-3 short:mt-4">
              <a href="#plan-search"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D7B576] to-[#C2935F] px-7 py-3.5 font-extrabold text-ink shadow-[0_12px_30px_-12px_rgba(215,181,118,.9)] transition hover:-translate-y-0.5 hover:brightness-105 sm:w-fit short:py-3">
                {t.plan[lang]}<Arrow size={17} className="transition group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
              </a>
              {WHATSAPP && (
                <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 font-bold text-white ring-1 ring-white/20 transition hover:bg-white/[.06] hover:ring-[#25D366]/60 sm:w-fit short:py-3">
                  <MessageCircle size={17} className="text-[#25D366]" />{ui.wa[lang]}
                </a>
              )}
            </div>
          </div>

          {/* Live chat demo (tablet/desktop: in a phone frame with floating badges) */}
          <div className="relative mx-auto hidden w-full max-w-[21rem] px-2 py-4 sm:block short:max-w-[19rem] short:py-1">
            <div aria-hidden className="absolute inset-8 -z-10 rounded-[2.5rem] bg-[#25D366]/25 blur-3xl" />
            {/* phone frame */}
            <div className="rounded-[2.6rem] bg-gradient-to-b from-[#2a3441] to-[#11161d] p-2 shadow-[0_40px_80px_-30px_rgba(0,0,0,.85)] ring-1 ring-white/15" role="img" aria-label={chatLabel}>
              <div className="relative flex flex-col overflow-hidden rounded-[2.1rem] bg-[#0B141A]">
                <span aria-hidden className="absolute left-1/2 top-2 z-20 h-5 w-24 -translate-x-1/2 rounded-full bg-black" />
                <ChatHeader lang={lang} typing={typing} notch />
                <ChatMessages lang={lang} stage={stage} typing={typing} className="h-[20rem] short:h-[13rem]" />
                {/* input bar */}
                <div aria-hidden className="flex items-center gap-2 bg-[#0B141A] px-2.5 pb-3 pt-1">
                  <span className="flex-1 rounded-full bg-[#1F2C34] px-4 py-2 text-[12.5px] text-[#8696A0]">{badge.input[lang]}</span>
                  <span className="grid size-9 place-items-center rounded-full bg-[#25D366] text-[#0B141A]"><Send size={15} className="rtl:-scale-x-100" /></span>
                </div>
              </div>
            </div>

            {/* floating badges: they sit on the phone's edges (header, frame, below), never over the messages */}
            <span className={`absolute -end-4 top-12 z-10 flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[12px] font-extrabold text-ink shadow-card ring-1 ring-black/5 transition-all duration-700 sm:-end-16 ${stage >= 3 ? "scale-100 opacity-100" : "scale-75 opacity-0"}`}>
              <span className="grid size-5 place-items-center rounded-full bg-[#F3E6C9]"><Zap size={12} className="text-[#C2935F]" fill="currentColor" /></span>{badge.fast[lang]}
            </span>
            {/* top centre, over the phone's top edge (notch), so it never covers a message */}
            <span className="pointer-events-none absolute inset-x-0 top-0 z-10 flex justify-center short:-top-2">
              <span className={`flex items-center gap-1.5 whitespace-nowrap rounded-full bg-gradient-to-r from-[#F3E6C9] to-[#D7B576] px-3.5 py-1.5 text-[12px] font-extrabold text-ink shadow-card ring-4 ring-[#061028] transition-all duration-700 ${stage >= 5 ? "scale-100 opacity-100" : "scale-75 opacity-0"}`} style={{ animationDelay: "-1s" }}>
                <span className="flex gap-0.5">{[0, 1, 2, 3, 4].map((n) => <Star key={n} size={11} fill="currentColor" strokeWidth={0} />)}</span>{badge.happy[lang]}
              </span>
            </span>
            <span className="pointer-events-none absolute inset-x-0 -bottom-3 z-10 flex justify-center">
              <span className="flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#25D366] px-3.5 py-1.5 text-[12px] font-extrabold text-[#062a14] shadow-card ring-4 ring-[#061028]" style={{ animationDelay: "-2s" }}>
                <Headphones size={14} />{badge.human[lang]}
              </span>
            </span>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
