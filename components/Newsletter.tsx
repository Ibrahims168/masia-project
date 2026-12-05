"use client";
import { useRef, useState } from "react";
import { Mail, Percent, Sparkles, Gift, ArrowLeft, ArrowRight, Check, Loader2, ShieldCheck } from "lucide-react";
import { p } from "@/lib/i18n";
import { useLang } from "@/lib/lang";
import { submitLead, looksLikeEmail, FORM_MSG, type SubmitError } from "@/lib/submit";
import { Photo } from "@/components/Photo";

const tx = {
  tag: p("Masia Club", "نادي ماسيا", "מועדון Masia"),
  h1: p("Deals first,", "العروض أولاً،", "המבצעים מגיעים"),
  h2: p("straight to your inbox", "مباشرة إلى بريدك", "קודם אליכם למייל"),
  l: p(
    "Join our mailing list and be the first to hear about new deals, member-only perks and travel ideas for Asia and Europe.",
    "انضموا إلى قائمتنا البريدية وكونوا أول من يعرف بالعروض الجديدة والمزايا الخاصة بالأعضاء وأفكار السفر إلى آسيا وأوروبا.",
    "הצטרפו לרשימת התפוצה שלנו ותהיו הראשונים לשמוע על מבצעים חדשים, הטבות למנויים בלבד ורעיונות לטיולים באסיה ובאירופה.",
  ),
  perks: [
    { Icon: Percent, t: p("New deals before everyone", "العروض الجديدة قبل الجميع", "מבצעים חדשים לפני כולם") },
    { Icon: Gift, t: p("Member-only perks", "مزايا للأعضاء فقط", "הטבות למנויים בלבד") },
    { Icon: Sparkles, t: p("Trip ideas & tips", "أفكار ونصائح للرحلات", "רעיונות וטיפים לטיול") },
  ],
  ph: p("Your email address", "بريدك الإلكتروني", "כתובת האימייל שלכם"),
  btn: p("Join", "انضموا", "הצטרפו"),
  ok: p("You're in! Watch your inbox for our next deals.", "تم الاشتراك! تابعوا بريدكم لعروضنا القادمة.", "נרשמתם! שימו עין על המייל, המבצעים הבאים בדרך."),
  note: p("No spam. Unsubscribe any time.", "بلا رسائل مزعجة. يمكنكم إلغاء الاشتراك في أي وقت.", "בלי ספאם. אפשר להסיר את עצמכם בכל רגע."),
};

// Mailing-list sign-up (between the FAQ and the contact form). Sends { kind: "newsletter" } to the lead API.
export function Newsletter() {
  const { lang } = useLang();
  const [s, setS] = useState<"idle" | "busy" | "ok" | "err">("idle");
  const [err, setErr] = useState<SubmitError>("unknown");
  const busy = useRef(false);
  const Arrow = lang === "en" ? ArrowRight : ArrowLeft;

  async function go(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy.current) return;
    const email = String(new FormData(e.currentTarget).get("email") || "").trim();
    if (!looksLikeEmail(email)) { setErr("email"); return setS("err"); }
    busy.current = true;
    setS("busy");
    const r = await submitLead({ kind: "newsletter", email, lang, src: "newsletter" });
    busy.current = false;
    if (!r.ok) setErr(r.error);
    setS(r.ok ? "ok" : "err");
  }

  return (
    <section id="newsletter" className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 sm:pt-24 short:pt-14">
      <div data-reveal className="relative isolate overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-[#16295A] via-[#0B1A3D] to-[#051127] px-5 py-9 text-white shadow-card sm:rounded-[2.5rem] sm:px-10 sm:py-12 lg:px-14">
        {/* photo backdrop (above the clouds), washed in navy so it reads as texture behind the copy and form */}
        <Photo img="sections/newsletter" fill sizes="(max-width:1280px) 100vw, 1280px" className="-z-30 object-cover" />
        <div aria-hidden className="absolute inset-0 -z-20 bg-gradient-to-br from-[#16295A]/85 via-[#0B1A3D]/80 to-[#051127]/90" />
        {/* soft gold glow + faint envelope */}
        <div aria-hidden className="pointer-events-none absolute -end-20 -top-24 -z-10 size-80 rounded-full bg-[#D7B576]/25 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute -bottom-28 -start-16 -z-10 size-72 rounded-full bg-[#3B5BA9]/30 blur-3xl" />
        <Mail aria-hidden strokeWidth={1} className="pointer-events-none absolute -bottom-10 end-6 -z-10 size-56 -rotate-12 text-white/[.05]" />

        <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
          {/* Copy */}
          <div className="text-center lg:text-start">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold text-[#E9D3A6] ring-1 ring-white/15">
              <Mail size={13} />{tx.tag[lang]}
            </span>
            <h2 className="mt-4 text-[1.9rem] font-extrabold leading-[1.12] sm:text-[2.6rem]">
              {tx.h1[lang]} <span className="bg-gradient-to-r from-[#F3E6C9] to-[#D7B576] bg-clip-text text-transparent">{tx.h2[lang]}</span>
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-white/70 sm:text-[17px] lg:mx-0">{tx.l[lang]}</p>
            {/* perks: 3 equal tiles in one row (icon over label), on every screen size */}
            <ul className="mx-auto mt-6 grid max-w-md grid-cols-3 gap-2 sm:gap-3 lg:mx-0 lg:max-w-lg">
              {tx.perks.map(({ Icon, t }) => (
                <li key={t.en} className="flex flex-col items-center gap-2 rounded-2xl bg-white/[.06] px-2 py-3.5 text-center ring-1 ring-white/10 sm:py-4">
                  <span className="grid size-9 place-items-center rounded-full bg-gradient-to-br from-[#F3E6C9] to-[#D7B576] text-ink shadow-[0_0_20px_-6px_rgba(215,181,118,.8)]"><Icon size={16} /></span>
                  <span className="text-[12.5px] font-bold leading-tight text-white/90 sm:text-[13.5px]">{t[lang]}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Form card */}
          <div className="rounded-[1.5rem] bg-white p-5 text-ink shadow-[0_30px_60px_-25px_rgba(0,0,0,.6)] sm:p-6">
            {s === "ok" ? (
              <div role="status" className="pop-in flex flex-col items-center gap-3 py-4 text-center">
                <span className="grid size-14 place-items-center rounded-full bg-[#E3F4EC] text-[#11663F]"><Check size={28} strokeWidth={2.5} /></span>
                <p className="max-w-xs text-[16px] font-extrabold leading-snug">{tx.ok[lang]}</p>
              </div>
            ) : (
              <form onSubmit={go}>
                <label htmlFor="nl-email" className="text-[13px] font-bold text-ink-soft">{tx.ph[lang]}</label>
                <div className="mt-2 flex flex-col gap-2 sm:flex-row">
                  <div className="relative flex-1">
                    <Mail size={18} className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-gold-deep" />
                    <input id="nl-email" name="email" type="email" required dir="ltr" autoComplete="email" placeholder="name@email.com"
                      className="w-full rounded-xl border border-sand-300 bg-sand-50 py-3.5 pe-4 ps-11 text-[15px] outline-none transition placeholder:text-ink-soft/50 focus:border-gold focus:bg-white focus:ring-4 focus:ring-gold/15" />
                  </div>
                  <button type="submit" disabled={s === "busy"}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#D7B576] to-[#C2935F] px-6 py-3.5 font-extrabold text-ink shadow-soft transition hover:brightness-105 disabled:opacity-60">
                    {s === "busy" ? <Loader2 size={18} className="animate-spin" /> : <>{tx.btn[lang]}<Arrow size={17} /></>}
                  </button>
                </div>
                <p role="status" className="mt-2 min-h-[1.25rem] text-[13px] font-semibold text-[#B42318]">{s === "err" ? FORM_MSG[err][lang] : ""}</p>
                <p className="flex items-center gap-1.5 text-[12.5px] text-ink-soft"><ShieldCheck size={14} className="shrink-0 text-gold-deep" />{tx.note[lang]}</p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
