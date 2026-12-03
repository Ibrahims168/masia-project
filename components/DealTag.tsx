"use client";
import { Heart, PartyPopper, Baby, Users, Gem, Backpack, Crown } from "lucide-react";
import { t } from "@/lib/i18n";
import { useLang } from "@/lib/lang";
import type { Deal } from "@/lib/config";
import { EASE } from "@/components/Carousel";

// One calm white pill for every offer (matches the navy/gold site); each audience keeps its own
// muted accent colour on the icon dot, so offers are still easy to tell apart at a glance.
export const DEAL_STYLE: Record<Deal, { Icon: React.ElementType; dot: string }> = {
  couples: { Icon: Heart, dot: "bg-[#C2566E]" },
  friends: { Icon: PartyPopper, dot: "bg-[#7A5BA6]" },
  family: { Icon: Baby, dot: "bg-[#4F8A6E]" },
  groups: { Icon: Users, dot: "bg-[#C46A3A]" },
  honeymoon: { Icon: Gem, dot: "bg-[#2F7D86]" },
  solo: { Icon: Backpack, dot: "bg-[#3F62A8]" },
  golden: { Icon: Crown, dot: "bg-gradient-to-br from-[#D7B576] to-[#A97B3F]" },
};
export function DealTag({ deal, on = true, className = "absolute start-5 top-5" }: { deal: Deal; on?: boolean; className?: string }) {
  const { lang } = useLang();
  const { Icon, dot } = DEAL_STYLE[deal];
  return (
    <span className={`${className} z-10 inline-flex items-center gap-2 rounded-full bg-white/95 py-1 pe-3.5 ps-1 text-xs font-extrabold text-ink shadow-[0_10px_25px_-12px_rgba(5,17,39,.55)] ring-1 ring-black/5 backdrop-blur`}
      style={{ transform: `scale(${on ? 1 : 0.92})`, transformOrigin: "top", transition: `transform 600ms ${EASE}` }}>
      <span className={`grid size-6 place-items-center rounded-full text-white ${dot}`}><Icon size={13} /></span>
      {t.pkDeal[deal][lang]}
    </span>
  );
}
