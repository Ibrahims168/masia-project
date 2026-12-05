"use client";
// Shared look for the 404 and error pages: the navy header from the legal pages, a short message and clear ways
// forward (home, destinations, WhatsApp), so a visitor who lands on a dead link or a failure is never stuck.
import { ArrowLeft, ArrowRight, MessageCircle, RotateCw } from "lucide-react";
import { useLang } from "@/lib/lang";
import { p } from "@/lib/i18n";
import { WHATSAPP } from "@/lib/config";
import { Wordmark } from "@/components/Top";

const T = {
  nfTag: p("Page not found", "الصفحة غير موجودة", "העמוד לא נמצא"),
  nfH: p("This page took a different route", "هذه الصفحة سلكت طريقاً آخر", "העמוד הזה יצא לטיול אחר"),
  nfL: p("The link may be old or mistyped. Everything you need is one click away.", "ربما الرابط قديم أو فيه خطأ. كل ما تحتاجونه على بُعد نقرة.", "ייתכן שהקישור ישן או שגוי. כל מה שחיפשתם נמצא במרחק לחיצה."),
  errTag: p("Something went wrong", "حدث خطأ", "משהו השתבש"),
  errH: p("We hit a little turbulence", "واجهنا بعض المطبات", "נתקלנו בכיס אוויר קטן"),
  errL: p("Please try again. If it keeps happening, message us on WhatsApp and we'll help right away.", "حاولوا مرة أخرى. إذا تكرر الأمر، راسلونا عبر واتساب وسنساعدكم فوراً.", "נסו שוב. אם זה חוזר, כתבו לנו בוואטסאפ ונעזור מיד."),
  home: p("Back to home", "العودة للرئيسية", "חזרה לדף הבית"),
  dest: p("Browse destinations", "تصفح الوجهات", "לכל היעדים"),
  retry: p("Try again", "حاولوا مرة أخرى", "נסו שוב"),
  wa: p("WhatsApp us", "راسلونا عبر واتساب", "כתבו לנו בוואטסאפ"),
};

export function StatusPage({ kind, onRetry }: { kind: "404" | "error"; onRetry?: () => void }) {
  const { lang } = useLang();
  const Arrow = lang === "en" ? ArrowRight : ArrowLeft;
  const nf = kind === "404";
  const btn = "inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-6 text-[15px] font-bold transition";
  return (
    <main className="flex min-h-[100svh] flex-col">
      <header className="bg-gradient-to-br from-[#16295A] via-[#0B1A3D] to-[#051127] text-white">
        <div className="mx-auto flex max-w-3xl items-center px-4 py-5 sm:px-6">
          <a href="/" aria-label="Masia" dir="ltr"><Wordmark className="text-[28px]" sizes="90px" /></a>
        </div>
        <div className="mx-auto w-full max-w-3xl px-4 pb-12 pt-6 sm:px-6">
          <p className="inline-flex rounded-full bg-white/10 px-3 py-1 text-[13px] font-bold text-[#D7B576] ring-1 ring-white/15">
            {nf ? <span dir="ltr" className="me-2 tabular-nums">404</span> : null}{(nf ? T.nfTag : T.errTag)[lang]}
          </p>
          <h1 className="mt-4 text-3xl font-extrabold leading-tight sm:text-5xl">{(nf ? T.nfH : T.errH)[lang]}</h1>
          <p className="mt-3 max-w-xl text-white/70 sm:text-lg">{(nf ? T.nfL : T.errL)[lang]}</p>
        </div>
      </header>
      <div className="mx-auto flex w-full max-w-3xl flex-1 flex-wrap content-start gap-3 px-4 py-10 sm:px-6">
        {onRetry && (
          <button type="button" onClick={onRetry} className={`${btn} bg-ink text-white hover:bg-ink/90`}><RotateCw size={17} />{T.retry[lang]}</button>
        )}
        <a href="/" className={`${btn} bg-gradient-to-r from-[#E2C58C] to-[#C9A063] text-ink shadow-[0_10px_30px_-12px_rgba(201,160,99,.8)] hover:brightness-105`}>{T.home[lang]}<Arrow size={17} /></a>
        {nf && <a href="/destinations" className={`${btn} border border-sand-300 bg-white text-ink hover:border-gold`}>{T.dest[lang]}</a>}
        <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener noreferrer" className={`${btn} border border-sand-300 bg-white text-ink hover:border-[#25D366]`}>
          <MessageCircle size={17} className="text-[#1FAF54]" />{T.wa[lang]}
        </a>
      </div>
    </main>
  );
}
