"use client";
// Sends a website form to the lead API (app/api/lead/route.ts) and says exactly what happened.
// - A request that takes over 30 s is abandoned and reported as "timeout" (slow or dropped connection).
// - Every attempt carries an idempotency key (rid). Retrying the SAME content reuses the key, so if the first
//   attempt did reach the server, the server answers with its reference instead of sending a second e-mail.
// - Success only when the server says ok: the visitor never sees "sent" for a request that failed.
import { FORM_ENDPOINT } from "@/lib/config";
import { p, type Lang } from "@/lib/i18n";
import { saveLead } from "@/lib/crm";

export type SubmitError = "email" | "phone" | "name" | "fields" | "rate" | "timeout" | "offline" | "send" | "config" | "unknown";
export type SubmitResult = { ok: true; ref: string; confirm: boolean } | { ok: false; error: SubmitError };

const LOADED = typeof performance !== "undefined" ? performance.timeOrigin : Date.now();
const keys = new Map<string, string>(); // content → rid
const rid = () => (typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2, 12)}`);

// Client-side copies of the server checks, so obvious typos are caught before anything is sent.
export const looksLikeEmail = (s: string) => /^[^\s@<>()[\]\\,;:"]{1,64}@[^\s@]+\.[A-Za-z]{2,24}$/.test(s.trim());
export const looksLikePhone = (s: string) => { const d = s.replace(/\D/g, "").length; return /^\+?[\d\s\-().]{7,24}$/.test(s.trim()) && d >= 7 && d <= 15; };

/** body.src says which part of the site the request came through, e.g. "visa>search". */
export async function submitLead(body: Record<string, unknown>): Promise<SubmitResult> {
  if (!FORM_ENDPOINT) return { ok: false, error: "config" };
  if (typeof navigator !== "undefined" && navigator.onLine === false) return { ok: false, error: "offline" };
  const content = JSON.stringify(body);
  const id = keys.get(content) ?? rid();
  keys.set(content, id);
  let landing = "";
  try { const r = document.referrer && new URL(document.referrer); if (r && r.origin === location.origin && r.pathname !== location.pathname) landing = r.pathname; } catch {}
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 30_000);
  try {
    const r = await fetch(FORM_ENDPOINT, {
      method: "POST", signal: ctrl.signal,
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ ...body, rid: id, page: location.pathname, landing, elapsed: Math.round(Date.now() - LOADED) }),
    });
    const data = await r.json().catch(() => null) as { ok?: boolean; ref?: string; confirm?: boolean; error?: string } | null;
    // Our own API always answers JSON with ok; a third-party endpoint (NEXT_PUBLIC_FORM_ENDPOINT) may only give a 2xx.
    if (r.ok && (data ? data.ok !== false : true)) { keys.delete(content); saveLead(body, data?.ref || ""); return { ok: true, ref: data?.ref || "", confirm: !!data?.confirm }; }
    const e = data?.error as SubmitError | undefined;
    return { ok: false, error: e && ["email", "phone", "name", "fields", "rate", "send", "config"].includes(e) ? e : r.status === 429 ? "rate" : r.status >= 500 ? "send" : "unknown" };
  } catch (err) {
    return { ok: false, error: (err as Error)?.name === "AbortError" ? "timeout" : "offline" };
  } finally { clearTimeout(timer); }
}

// What the visitor sees for each outcome (Hebrew / Arabic / English, plural address like the rest of the site).
export const FORM_MSG = {
  email: p("Please enter a valid e-mail address.", "يرجى إدخال بريد إلكتروني صحيح.", "נא להזין כתובת מייל תקינה."),
  phone: p("Please enter a valid phone number (7–15 digits).", "يرجى إدخال رقم هاتف صحيح (7–15 رقماً).", "נא להזין מספר טלפון תקין (7–15 ספרות)."),
  name: p("Please enter your full name.", "يرجى إدخال اسمك الكامل.", "נא להזין שם מלא."),
  fields: p("Please fill in your name, e-mail and phone.", "يرجى تعبئة الاسم والبريد والهاتف.", "נא למלא שם, מייל וטלפון."),
  rate: p("Too many requests in a short time. Please wait a few minutes, or message us on WhatsApp.", "طلبات كثيرة خلال وقت قصير. انتظروا بضع دقائق أو راسلونا عبر واتساب.", "יותר מדי בקשות בזמן קצר. נסו שוב בעוד כמה דקות, או כתבו לנו בוואטסאפ."),
  timeout: p("The connection is slow and we couldn't confirm your request was sent. Please try again; it won't be sent twice.", "الاتصال بطيء ولم نتمكن من تأكيد إرسال طلبك. حاولوا مرة أخرى، لن يُرسل مرتين.", "החיבור איטי ולא הצלחנו לוודא שהבקשה נשלחה. נסו שוב, היא לא תישלח פעמיים."),
  offline: p("No internet connection. Check your connection and try again.", "لا يوجد اتصال بالإنترنت. تحققوا من الاتصال وحاولوا مرة أخرى.", "אין חיבור לאינטרנט. בדקו את החיבור ונסו שוב."),
  send: p("We couldn't send your request right now. Please try again, or send it to us on WhatsApp.", "تعذّر إرسال طلبك الآن. حاولوا مرة أخرى أو أرسلوه عبر واتساب.", "לא הצלחנו לשלוח את הבקשה כרגע. נסו שוב, או שלחו לנו אותה בוואטסאפ."),
  config: p("We couldn't send your request right now. Please try again, or send it to us on WhatsApp.", "تعذّر إرسال طلبك الآن. حاولوا مرة أخرى أو أرسلوه عبر واتساب.", "לא הצלחנו לשלוח את הבקשה כרגע. נסו שוב, או שלחו לנו אותה בוואטסאפ."),
  unknown: p("Something went wrong. Please try again.", "حدث خطأ. حاولوا مرة أخرى.", "משהו השתבש. נסו שוב."),
  waSend: p("Send on WhatsApp instead", "أرسلوا عبر واتساب", "שליחה בוואטסאפ"),
  sentRef: p("Thank you! Your request was received. Reference:", "شكراً! استلمنا طلبك. رقم الطلب:", "תודה! הבקשה התקבלה. מספר פנייה:"),
  sentMail: p("A confirmation was sent to your e-mail.", "أرسلنا تأكيداً إلى بريدك الإلكتروني.", "אישור נשלח למייל שלכם."),
} satisfies Record<string, Record<Lang, string>>;
