"use client";
import { createContext, useContext, useEffect, useRef, useState, ReactNode } from "react";
import type { Lang } from "./i18n";

export const LANG_COOKIE = "tv";
const isLang = (v: unknown): v is Lang => v === "en" || v === "ar" || v === "he";

const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "he", setLang: () => {} });
export const useLang = () => useContext(Ctx);

// Pages are static and start in Hebrew; the saved language is read from the cookie in the browser
// (app/layout.tsx sets lang/dir before paint, this switches the text once loaded).
export function LangProvider({ children, initial = "he", fromCookie = false }: { children: ReactNode; initial?: Lang; fromCookie?: boolean }) {
  const [lang, setLang] = useState<Lang>(initial);
  const first = useRef(true);
  useEffect(() => {
    // Pages are static (Hebrew); apply the saved language (cookie, or older localStorage) once loaded.
    if (fromCookie) return;
    try {
      const c = document.cookie.match(new RegExp(`(?:^|; )${LANG_COOKIE}=(en|ar|he)`))?.[1];
      const v = c ?? localStorage.getItem(LANG_COOKIE);
      if (isLang(v) && v !== initial) setLang(v);
    } catch {}
  }, [fromCookie, initial]);
  useEffect(() => {
    // On mount leave <html> as the boot script set it, and don't persist the default:
    // it could overwrite a saved choice before it is read.
    if (first.current && !fromCookie) { first.current = false; return; }
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "en" ? "ltr" : "rtl";
    first.current = false;
    document.cookie = `${LANG_COOKIE}=${lang}; path=/; max-age=31536000; samesite=lax`;
    try { localStorage.setItem(LANG_COOKIE, lang); } catch {}
  }, [lang, fromCookie]);
  return <Ctx.Provider value={{ lang, setLang }}>{children}</Ctx.Provider>;
}
