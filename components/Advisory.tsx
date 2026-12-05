import { AlertTriangle, ShieldAlert } from "lucide-react";
import type { Lang } from "@/lib/i18n";
import type { Advisory } from "@/lib/destinations";
import { dui, fmtDate } from "@/lib/destinations/ui";

// Travel-warning banner (guide, visa check, Jewish travel, destination pages). "high" = governments advise against
// travel; shown in red before anything else. "caution" = specific areas or rules to know; shown in amber.
export function AdvisoryBox({ a, lang, compact = false }: { a: Advisory; lang: Lang; compact?: boolean }) {
  const high = a.level === "high";
  const Icon = high ? ShieldAlert : AlertTriangle;
  return (
    <div role={high ? "alert" : "note"}
      className={`flex gap-3 rounded-2xl p-4 ring-1 ${high ? "bg-[#FDECEA] text-[#7A1A12] ring-[#B42318]/25" : "bg-[#FDF3DC] text-[#6B4708] ring-[#8A5A06]/20"}`}>
      <Icon size={22} className={`mt-0.5 shrink-0 ${high ? "text-[#B42318]" : "text-[#8A5A06]"}`} aria-hidden />
      <div className="min-w-0 text-sm leading-relaxed">
        <p className="font-extrabold">{a.t[lang]}</p>
        {!compact && <p className="mt-1">{a.d[lang]}</p>}
        <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] font-semibold opacity-90">
          <span>{dui.sources[lang]}:</span>
          {a.sources.map((s) => (
            <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:opacity-70" dir="ltr">{s.l}</a>
          ))}
          <span className="opacity-80">· {dui.checked[lang]} <bdi dir="ltr">{fmtDate(a.checked)}</bdi></span>
        </p>
      </div>
    </div>
  );
}

/** Small pill for cards. */
export function AdvisoryPill({ a, lang }: { a: Advisory; lang: Lang }) {
  const high = a.level === "high";
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-extrabold shadow-sm ${high ? "bg-[#B42318] text-white" : "bg-[#FDF3DC] text-[#6B4708]"}`}>
      {high ? <ShieldAlert size={12} aria-hidden /> : <AlertTriangle size={12} aria-hidden />}
      {high ? dui.warning[lang] : dui.caution[lang]}
    </span>
  );
}
