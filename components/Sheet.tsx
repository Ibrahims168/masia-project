"use client";
import { forwardRef, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { useDragToClose } from "@/lib/useDragToClose";
import { useFocusTrap } from "@/lib/useFocusTrap";
import { useLang } from "@/lib/lang";
import { t } from "@/lib/i18n";

// True on phones/tablets (below the lg breakpoint), where pop-ups open as a bottom sheet instead of a floating panel.
export function useIsPhone() {
  const [phone, setPhone] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    const on = () => setPhone(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return phone;
}

// Bottom sheet rendered on <body> (so no parent transform/blur can trap it). Tapping the backdrop closes it.
export const Sheet = forwardRef<HTMLDivElement, { title?: string; onClose: () => void; children: React.ReactNode }>(function Sheet({ title, onClose, children }, ref) {
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", k);
    return () => { document.body.style.overflow = prev; document.removeEventListener("keydown", k); };
  }, [onClose]);
  const { lang } = useLang();
  const panel = useRef<HTMLDivElement>(null);
  useDragToClose(panel, onClose); // pull down from the top to close
  useFocusTrap(panel);

  return createPortal(
    <div ref={ref} className="fixed inset-0 z-[80] flex items-end">
      <div className="fade-in absolute inset-0 bg-[#051127]/45 backdrop-blur-[2px]" onClick={onClose} />
      <div ref={panel} role="dialog" aria-modal="true" aria-label={title}
        className="sheet-in relative max-h-[85dvh] w-full overflow-y-auto overscroll-contain rounded-t-[1.75rem] bg-white px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-3 shadow-card">
        {/* bigger invisible grab area around the handle */}
        <span aria-hidden className="-mx-5 -mt-3 flex cursor-grab justify-center pb-1 pt-3"><span className="block h-1.5 w-10 rounded-full bg-sand-300" /></span>
        {title && (
          <div className="mt-3 flex items-center justify-between gap-3">
            <p className="text-lg font-extrabold text-ink">{title}</p>
            <button type="button" onClick={onClose} aria-label={t.close[lang]} className="grid size-9 place-items-center rounded-full bg-sand-100 text-ink transition hover:bg-sand-300"><X size={18} /></button>
          </div>
        )}
        <div className="mt-3">{children}</div>
      </div>
    </div>,
    document.body,
  );
});
