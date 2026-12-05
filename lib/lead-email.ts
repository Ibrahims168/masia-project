// Builds the HTML e-mails for every website lead:
//   renderLead()          → the card Masia receives (info@masiaofficials.com)
//   renderConfirmation()  → the automatic "we got your request" e-mail the customer receives
// E-mail clients (Gmail, Outlook, Apple Mail) only render table layouts with inline styles, so that's what this uses.
// No emoji icons in the body: they render inconsistently (Windows shows flags as letters) and look cheap.
// Both e-mails follow the visitor's language (he/ar → right-to-left), and the site sends trip answers in that language too.
// The logo is referenced as cid:masia-logo; app/api/lead/route.ts attaches it (kept out of this file because the
// contact form imports STR from here, and the logo bytes don't belong in the browser bundle).
import { t } from "@/lib/i18n";
import { DEST_OPTS } from "@/lib/destinations";
import { WHATSAPP, PHONE, EMAIL, SITE_URL } from "@/lib/config";

// The trip planner fills the first six; the trip finder quiz also sends match … passport.
export type Trip = {
  src?: string; type?: string; dest?: string; from?: string; dates?: string; travellers?: string; budget?: string;
  match?: string; region?: string; interests?: string; length?: string; stay?: string; passport?: string;
  // Hotels / transfers tabs of the search box
  rooms?: string; pickup?: string; drop?: string; time?: string; bags?: string; vehicle?: string;
};
// Every lead carries a reference number (shown to Masia and to the customer), when it arrived and where on the site it came from.
type Meta = { ref?: string; at?: Date; page?: string; src?: string; landing?: string };
export type Lead =
  | ({ kind: "trip"; name: string; email: string; phone: string; destination?: string; message?: string; lang?: string; trip?: Trip } & Meta)
  | ({ kind: "newsletter"; email: string; lang?: string } & Meta);

export const LOGO_CID = "masia-logo";
const NAVY = "#0B1733", GOLD = "#C9A464", GOLD_DEEP = "#8C6A33", BG = "#F4F2EE", CREAM = "#F6EFE1", INK = "#1A2238", SOFT = "#6B7285", LINE = "#E8E4DC", WA = "#1FAF54";
const FONT = "-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";
type L = "en" | "he" | "ar";
export const STR = {
  langName: { en: { en: "English", he: "Hebrew", ar: "Arabic" }, he: { en: "אנגלית", he: "עברית", ar: "ערבית" }, ar: { en: "الإنجليزية", he: "العبرية", ar: "العربية" } },
  tripLead: { en: "New trip request", he: "בקשה חדשה לטיול", ar: "طلب رحلة جديد" },
  quizLead: { en: "Trip finder lead", he: "ליד ממאתר הטיולים", ar: "طلب من مكتشف الرحلات" },
  subLead: { en: "New subscriber", he: "מנוי חדש", ar: "مشترك جديد" },
  subSubject: { en: "New offers signup", he: "הרשמה חדשה למבצעים", ar: "اشتراك جديد في العروض" },
  subIntro: { en: "A visitor joined the <b>exclusive offers</b> list on the website.", he: "גולש הצטרף לרשימת <b>המבצעים הבלעדיים</b> באתר.", ar: "انضم زائر إلى قائمة <b>العروض الحصرية</b> على الموقع." },
  subscriber: { en: "Subscriber", he: "פרטי המנוי", ar: "المشترك" },
  sent: { en: "sent a trip request", he: "שלח/ה בקשה לטיול", ar: "أرسل طلب رحلة" },
  wa: { en: "Reply on WhatsApp", he: "מענה בוואטסאפ", ar: "الرد عبر واتساب" },
  call: { en: "Call", he: "התקשרו", ar: "اتصال" },
  mail: { en: "Reply by e-mail", he: "מענה במייל", ar: "الرد بالبريد" },
  tripDetails: { en: "Trip details", he: "פרטי הטיול", ar: "تفاصيل الرحلة" },
  contact: { en: "Contact", he: "פרטי קשר", ar: "معلومات التواصل" },
  message: { en: "Message", he: "הודעה", ar: "الرسالة" },
  footer: { en: "Lead from the masiaofficials.com website<br>Reply to this e-mail to answer the client directly.", he: "ליד מאתר masiaofficials.com<br>השיבו למייל הזה כדי לענות ישירות ללקוח.", ar: "طلب من موقع masiaofficials.com<br>ردّ على هذا البريد للتواصل مع العميل مباشرة." },
  israel: { en: "Israel time", he: "שעון ישראל", ar: "بتوقيت إسرائيل" },
  dest: { en: "Destination", he: "יעד", ar: "الوجهة" },
  suggested: { en: "Suggested destination", he: "היעד המומלץ", ar: "الوجهة المقترحة" },
  match: { en: "Match", he: "התאמה", ar: "التطابق" },
  who: { en: "Who's travelling", he: "מי נוסע", ar: "المسافرون" },
  region: { en: "Region", he: "אזור", ar: "المنطقة" },
  interests: { en: "Interests", he: "תחומי עניין", ar: "الاهتمامات" },
  length: { en: "Trip length", he: "משך הטיול", ar: "مدة الرحلة" },
  stay: { en: "Stay", he: "לינה", ar: "الإقامة" },
  budgetPP: { en: "Budget per person", he: "תקציב לאדם", ar: "الميزانية للشخص" },
  budget: { en: "Budget", he: "תקציב", ar: "الميزانية" },
  when: { en: "When", he: "מתי", ar: "الموعد" },
  passport: { en: "Passport", he: "דרכון", ar: "جواز السفر" },
  dates: { en: "Dates", he: "תאריכים", ar: "التواريخ" },
  travellers: { en: "Travellers", he: "נוסעים", ar: "المسافرون" },
  from: { en: "Flying from", he: "טיסה מ", ar: "السفر من" },
  type: { en: "Trip type", he: "סוג הטיול", ar: "نوع الرحلة" },
  name: { en: "Name", he: "שם", ar: "الاسم" },
  phone: { en: "Phone", he: "טלפון", ar: "الهاتف" },
  email: { en: "E-mail", he: "מייל", ar: "البريد" },
  language: { en: "Language", he: "שפה", ar: "اللغة" },
  rooms: { en: "Rooms", he: "חדרים", ar: "الغرف" },
  hotelType: { en: "Hotel type", he: "סוג מלון", ar: "نوع الفندق" },
  pickup: { en: "Pick-up", he: "איסוף מ", ar: "الاستلام من" },
  drop: { en: "Drop-off", he: "הורדה ב", ar: "التوصيل إلى" },
  time: { en: "Pick-up time", he: "שעת איסוף", ar: "وقت الاستلام" },
  bags: { en: "Suitcases", he: "מזוודות", ar: "الحقائب" },
  vehicle: { en: "Vehicle", he: "רכב", ar: "المركبة" },
  inquiry: { en: "Inquiry", he: "פרטי הפנייה", ar: "تفاصيل الطلب" },
  ref: { en: "Reference", he: "מספר פנייה", ar: "رقم الطلب" },
  received: { en: "Received", he: "התקבל", ar: "وقت الاستلام" },
  source: { en: "Source", he: "מקור", ar: "المصدر" },
  page: { en: "Page", he: "עמוד", ar: "الصفحة" },
  cameFrom: { en: "Arrived from", he: "הגיע/ה מעמוד", ar: "وصل من صفحة" },
} satisfies Record<string, Record<L, unknown>>;

// Customer confirmation e-mail. Addressed in the plural, like the rest of the Hebrew site.
const CONF = {
  subject: { en: "We received your request", he: "קיבלנו את הבקשה שלכם", ar: "استلمنا طلبك" },
  pre: { en: "Thank you! Your request reached our travel team.", he: "תודה! הבקשה שלכם הגיעה לצוות הטיולים שלנו.", ar: "شكراً! وصل طلبك إلى فريق السفر لدينا." },
  hi: { en: "Hi", he: "שלום", ar: "مرحباً" },
  body: {
    en: "Thank you for contacting Masia! We've received your request, and one of our travel experts will get back to you shortly with an offer tailored to you.",
    he: "תודה שפניתם אל Masia! קיבלנו את הבקשה שלכם, ואחד ממומחי הטיולים שלנו יחזור אליכם בהקדם עם הצעה מותאמת אישית.",
    ar: "شكراً لتواصلك مع Masia! استلمنا طلبك، وسيتواصل معك أحد خبراء السفر لدينا قريباً بعرض مصمم خصيصاً لك.",
  },
  refHint: { en: "Please keep this number and mention it whenever you contact us.", he: "שמרו את המספר וציינו אותו בכל פנייה אלינו.", ar: "يرجى الاحتفاظ بهذا الرقم وذكره عند التواصل معنا." },
  summary: { en: "Your request", he: "סיכום הבקשה", ar: "ملخص طلبك" },
  yourMsg: { en: "Your message", he: "ההודעה שלכם", ar: "رسالتك" },
  details: { en: "Your details", he: "הפרטים שלכם", ar: "بياناتك" },
  talk: { en: "Want to talk to us?", he: "רוצים לדבר איתנו?", ar: "تريد التحدث إلينا؟" },
  wa: { en: "WhatsApp", he: "וואטסאפ", ar: "واتساب" },
  call: { en: "Call us", he: "חייגו אלינו", ar: "اتصل بنا" },
  waMsg: { en: "Hi Masia, about my request", he: "היי Masia, לגבי הבקשה שלי", ar: "مرحباً Masia، بخصوص طلبي" },
  footer: {
    en: "This automatic e-mail was sent because a request was submitted with this address on masiaofficials.com.<br>If it wasn't you, you can simply ignore it.",
    he: "הודעה זו נשלחה אוטומטית כי נשלחה בקשה עם כתובת המייל הזו באתר masiaofficials.com.<br>אם לא אתם שלחתם אותה, אפשר פשוט להתעלם ממנה.",
    ar: "أُرسلت هذه الرسالة تلقائياً لأن طلباً أُرسل بهذا العنوان على موقع masiaofficials.com.<br>إذا لم تكن أنت، يمكنك تجاهلها ببساطة.",
  },
  tagline: { en: "Global journey", he: "Global journey", ar: "Global journey" },
} satisfies Record<string, Record<L, string>>;

// Where on the site the request started (the contact form records which section filled it in).
const SOURCES: Record<string, Record<L, string>> = {
  contact: { en: "Contact form", he: "טופס יצירת קשר", ar: "نموذج التواصل" },
  search: { en: "Search box (hero)", he: "תיבת החיפוש בראש העמוד", ar: "مربع البحث" },
  quiz: { en: "Trip finder quiz", he: "שאלון מאתר הטיולים", ar: "اختبار مكتشف الرحلات" },
  destinations: { en: "Destinations", he: "יעדים", ar: "الوجهات" },
  package: { en: "Package details", he: "פרטי חבילה", ar: "تفاصيل الباقة" },
  visa: { en: "Visa check", he: "בדיקת ויזה", ar: "فحص التأشيرة" },
  jewish: { en: "Jewish travel", he: "טיולים יהודיים", ar: "السفر اليهودي" },
  styles: { en: "Travel styles", he: "סגנונות טיול", ar: "أنماط السفر" },
  besttime: { en: "Best time to go", he: "מתי הכי כדאי לטוס", ar: "أفضل وقت للسفر" },
  newsletter: { en: "Offers signup", he: "הרשמה למבצעים", ar: "الاشتراك في العروض" },
  exclusive: { en: "Exclusive offers banner", he: "באנר מבצעים בלעדיים", ar: "شريط العروض الحصرية" },
};
const sourceName = (src: string | undefined, l: L) =>
  (src || "").split(">").map((k) => SOURCES[k.trim()]?.[l] || k.trim()).filter(Boolean).join(" › ");

export const esc = (s = "") => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
// Text with Hebrew/Arabic letters reads right-to-left; anything else (prices, dates, "Tel Aviv (TLV)") stays left-to-right, even inside a Hebrew e-mail.
const bidi = (s = "") => `<span dir="${/[֐-ۿ]/.test(s) ? "rtl" : "ltr"}">${esc(s)}</span>`;

// "055-123-4567" → "972551234567" for wa.me links (assumes Israel when the number starts with a single 0).
export function waNumber(phone: string) {
  let d = phone.replace(/\D/g, "");
  if (d.startsWith("00")) d = d.slice(2);
  else if (d.startsWith("0")) d = "972" + d.slice(1);
  return d;
}

function travellersText(v: string | undefined, l: L) {
  if (!v || !/^\d+$/.test(v)) return v;
  const one = v === "1";
  return l === "he" ? (one ? "נוסע אחד" : `${v} נוסעים`) : l === "ar" ? (one ? "مسافر واحد" : `${v} مسافرين`) : `${v} ${one ? "traveller" : "travellers"}`;
}
// The contact form's own destination list sends the English value; show it in the visitor's language.
const destName = (v: string | undefined, l: L) => (v && DEST_OPTS.find((o) => o.en === v)?.[l]) || v;
const langOf = (lang?: string): L => (lang === "he" || lang === "ar" ? lang : "en");
const fmtWhen = (d: Date, l: L) => d.toLocaleString(l === "he" ? "he-IL" : l === "ar" ? "ar-EG" : "en-GB", { timeZone: "Asia/Jerusalem", day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
// Layout direction: "start" is left in English, right in Hebrew/Arabic. Set at the top of each render function.
let RTL = false;
const start = () => (RTL ? "right" : "left"), end = () => (RTL ? "left" : "right");

// Table-cell buttons: the only kind that keeps its background in Outlook.
function button(href: string, label: string, bg: string, color: string, border = bg) {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" bgcolor="${bg}" style="background:${bg};border:1px solid ${border};border-radius:10px">
    <a href="${esc(href)}" target="_blank" style="display:block;padding:13px 10px;font:600 14px/1 ${FONT};color:${color};text-decoration:none">${label}</a></td></tr></table>`;
}

// Uppercase + letter-spacing is for Latin only; it breaks Hebrew/Arabic letter joining.
const caps = (em: number) => (RTL ? "" : `letter-spacing:${em}em;text-transform:uppercase;`);
const label = (s: string) => `<div style="font:600 ${RTL ? 12 : 11}px/1 ${FONT};${caps(0.09)}color:${SOFT}">${s}</div>`;
const heading = (s: string) => `<tr><td align="${start()}" class="px" style="padding:22px 32px 10px;font:700 ${RTL ? 13 : 11}px/1 ${FONT};${caps(0.14)}color:${GOLD_DEEP}">${s}</td></tr>`;

// Grid of facts (cols per row) with hairline dividers. A third item element is ready-made HTML (links).
// On phones, grids of 3+ columns stack into one column (see RESPONSIVE).
function facts(items: [string, string | undefined, string?][], cols = 3) {
  const w = `${Math.floor(100 / cols)}%`;
  // Phones: "fact" cells stack (each gets a top divider except the first; empty fillers disappear).
  const cell = (i: number, inner: string) => `<td width="${w}" valign="top" class="${cols > 2 ? `fact${i === 0 ? " f0" : ""}${inner ? "" : " fx"}` : ""}" style="padding:13px 16px;${i >= cols ? `border-top:1px solid ${LINE};` : ""}${i % cols ? `border-${start()}:1px solid ${LINE}` : ""}" align="${start()}">${inner}</td>`;
  const cells = items.filter(([, v]) => v).map(([l, v, html], i) =>
    cell(i, `${label(l)}<div style="margin-top:7px;font:600 14px/1.35 ${FONT};color:${INK};word-break:break-word">${html ?? bidi(v)}</div>`));
  if (!cells.length) return "";
  while (cells.length % cols) cells.push(cell(cells.length, ""));
  const rows: string[] = [];
  for (let k = 0; k < cells.length; k += cols) rows.push(`<tr>${cells.slice(k, k + cols).join("")}</tr>`);
  return `<tr><td class="px" style="padding:0 32px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid ${LINE};border-radius:12px;border-collapse:separate">${rows.join("")}</table></td></tr>`;
}

const link = (href: string, text: string) => `<a href="${esc(href)}" style="color:${INK};text-decoration:none">${esc(text)}</a>`;
const ltr = (html: string) => `<span dir="ltr">${html}</span>`;
const messageBox = (msg: string) =>
  `<tr><td class="px" style="padding:0 32px"><div dir="auto" style="background:#FAF8F4;border-${start()}:3px solid ${GOLD};border-radius:${RTL ? "10px 4px 4px 10px" : "4px 10px 10px 4px"};text-align:${start()};padding:16px 18px;font:400 15px/1.6 ${FONT};color:${INK};word-break:break-word">${esc(msg).replace(/\r?\n/g, "<br>")}</div></td></tr>`;

// Phones: side-by-side columns (the action buttons, fact grids) stack, and the side padding shrinks.
// Gmail, Apple Mail and Outlook apps honour this; a client that drops <style> just keeps the desktop layout.
const RESPONSIVE = `<style>
@media only screen and (max-width:620px){
  .stack{display:block!important;width:100%!important;padding:18px 0 0!important}
  .stack0{display:block!important;width:100%!important}
  .px{padding-left:18px!important;padding-right:18px!important}
  .fact{display:block!important;width:auto!important;border-left:0!important;border-right:0!important;border-top:1px solid ${LINE}!important}
  .f0{border-top:0!important}
  .fx{display:none!important}
  .h1{font-size:23px!important}
  .outer{padding:16px 8px!important}
}
</style>`;
const head = (title: string) => `<!doctype html><html dir="${RTL ? "rtl" : "ltr"}" lang="${RTL ? "he" : "en"}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light only"><meta name="supported-color-schemes" content="light"><title>${esc(title)}</title>${RESPONSIVE}</head>`;
const preheader = (s: string) => `<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent">${esc(s)}&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;</div>`;

function shell(o: { preheader: string; eyebrow: string; refChip?: string; title: string; summary: string; actions?: string; rows: string; when: string; footer: string }) {
  return `${head(o.eyebrow)}
<body dir="${RTL ? "rtl" : "ltr"}" style="margin:0;padding:0;background:${BG};-webkit-text-size-adjust:100%">
${preheader(o.preheader)}
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="${BG}" style="background:${BG}"><tr><td align="center" class="outer" style="padding:32px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" dir="${RTL ? "rtl" : "ltr"}" style="max-width:820px">
  <tr><td style="padding:0 4px 14px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
    <td align="${start()}" dir="ltr" style="font:500 15px/1 ${FONT};letter-spacing:.42em;color:${NAVY}">MASIA</td>
    <td align="${end()}" style="font:500 12px/1.4 ${FONT};color:${SOFT}">${esc(o.when)}</td>
  </tr></table></td></tr>
  <tr><td bgcolor="#FFFFFF" style="background:#FFFFFF;border-radius:16px;border:1px solid ${LINE};border-top:4px solid ${NAVY}">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
      <tr><td class="px" style="padding:26px 32px 0"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="${start()}" valign="middle" class="${o.actions ? "stack0" : ""}">
        <span style="display:inline-block;background:${CREAM};color:${GOLD_DEEP};border-radius:6px;padding:6px 10px;font:700 ${RTL ? 12 : 11}px/1 ${FONT};${caps(0.1)}">${esc(o.eyebrow)}</span>
        ${o.refChip ? `<span dir="ltr" style="display:inline-block;margin-${start()}:6px;background:${NAVY};color:#FFFFFF;border-radius:6px;padding:6px 10px;font:700 11px/1 ${FONT};letter-spacing:.06em">${esc(o.refChip)}</span>` : ""}
        <div class="h1" style="margin-top:14px;font:700 28px/1.2 ${FONT};color:${NAVY}">${o.title}</div>
        ${o.summary ? `<div style="margin-top:8px;font:400 15px/1.5 ${FONT};color:${SOFT}">${o.summary}</div>` : ""}
      </td>${o.actions ? `<td width="300" align="${end()}" valign="middle" class="stack" style="padding-${start()}:20px">${o.actions}</td>` : ""}</tr></table></td></tr>
      ${o.rows}
      <tr><td style="height:28px;line-height:28px;font-size:0">&nbsp;</td></tr>
    </table>
  </td></tr>
  <tr><td align="center" style="padding:20px 16px;font:400 12px/1.6 ${FONT};color:${SOFT}">${o.footer}</td></tr>
</table></td></tr></table></body></html>`;
}

// Shared by both e-mails: the trip facts in the visitor's language.
function tripFacts(lead: Extract<Lead, { kind: "trip" }>, l: L, cols: number) {
  const T = (k: Exclude<keyof typeof STR, "langName">) => STR[k][l];
  const trip = lead.trip || {};
  const dest = trip.dest || destName(lead.destination, l);
  const travellers = travellersText(trip.travellers, l);
  const quiz = trip.src === "quiz" || trip.type === "Trip finder";
  const items: [string, string | undefined][] = quiz
    ? [
      [T("suggested"), dest], [T("match"), trip.match], [T("who"), trip.travellers], [T("region"), trip.region],
      [T("interests"), trip.interests], [T("length"), trip.length], [T("stay"), trip.stay], [T("budgetPP"), trip.budget],
      [T("when"), trip.dates], [T("passport"), trip.passport],
    ]
    : [
      // Empty fields are skipped, so each search-box tab (packages / hotels / transfers / honeymoon) shows only what it asked.
      [T("type"), trip.type], [T("pickup"), trip.pickup], [T("drop"), trip.drop], [T("dest"), dest], [T("dates"), trip.dates], [T("time"), trip.time],
      [T("travellers"), travellers], [T("rooms"), trip.rooms], [T("bags"), trip.bags], [T("vehicle"), trip.vehicle],
      [T("hotelType"), trip.stay], [T("budget"), trip.budget], [T("from"), trip.from],
    ];
  return { html: facts(items, cols), dest, travellers, quiz };
}

export function renderLead(lead: Lead, now = lead.at || new Date()) {
  const l = langOf(lead.lang);
  const T = (k: Exclude<keyof typeof STR, "langName">) => STR[k][l];
  RTL = l !== "en";
  const when = fmtWhen(now, l);
  const lang = lead.lang === "he" || lead.lang === "ar" || lead.lang === "en" ? STR.langName[l][lead.lang] : "";
  const footer = T("footer");
  const ref = lead.ref || "";
  const refTag = ref ? ` · ${ref}` : "";
  // Inquiry block: reference, time, where it came from. The page link is clickable so Masia sees what the visitor saw.
  const pageUrl = lead.page ? SITE_URL.replace(/\/$/, "") + lead.page : "";
  const inquiry = (cols: number) => facts([
    [T("ref"), ref, ltr(`<b>${esc(ref)}</b>`)], [T("received"), `${when} (${T("israel")})`],
    [T("source"), sourceName(lead.src, l)], [T("page"), lead.page, pageUrl ? ltr(link(pageUrl, lead.page!)) : undefined],
    [T("cameFrom"), lead.landing, lead.landing ? ltr(esc(lead.landing)) : undefined], [T("language"), lang],
  ], cols);

  if (lead.kind === "newsletter") {
    const rows = `<tr><td align="${start()}" class="px" style="padding:14px 32px 0;font:400 15px/1.6 ${FONT};color:${INK}">${T("subIntro")}</td></tr>
      ${heading(T("subscriber"))}${facts([[T("email"), lead.email, ltr(link(`mailto:${lead.email}`, lead.email))]], 2)}
      ${heading(T("inquiry"))}${inquiry(3)}`;
    return {
      subject: `${T("subSubject")} · ${lead.email}${refTag}`,
      html: shell({ preheader: `${T("subSubject")} · ${lead.email}`, eyebrow: T("subLead"), refChip: ref, title: ltr(esc(lead.email)), summary: "", rows, when, footer }),
      text: [`${T("subSubject")}`, `${T("email")}: ${lead.email}`, ref && `${T("ref")}: ${ref}`, lang && `${T("language")}: ${lang}`,
        lead.src && `${T("source")}: ${sourceName(lead.src, l)}`, lead.page && `${T("page")}: ${pageUrl}`, `${when} (${T("israel")})`].filter(Boolean).join("\n"),
    };
  }

  const { name, email, phone, trip = {} } = lead;
  const { html: tripRows, dest, travellers, quiz } = tripFacts(lead, l, quiz4(lead) ? 4 : 3);
  const first = name.trim().split(/\s+/)[0];
  const wa = waNumber(phone);
  const tel = phone.replace(/[^\d+]/g, "");
  const greet = encodeURIComponent({
    en: `Hi ${first}! This is Masia. Thanks for your trip request${dest ? ` for ${dest}` : ""}${ref ? ` (${ref})` : ""}.`,
    he: `היי ${first}! כאן Masia. תודה על הבקשה לטיול${dest ? ` ל${dest}` : ""}${ref ? ` (${ref})` : ""}.`,
    ar: `مرحباً ${first}! معك Masia. شكراً على طلب رحلتك${dest ? ` إلى ${dest}` : ""}${ref ? ` (${ref})` : ""}.`,
  }[l]);
  const mailSubject = { en: `Your Masia trip${dest ? ` to ${dest}` : ""}`, he: `הטיול שלך עם Masia${dest ? ` ל${dest}` : ""}`, ar: `رحلتك مع Masia${dest ? ` إلى ${dest}` : ""}` }[l] + refTag;
  // Transfers have no destination: show "pick-up → drop-off" instead.
  const route = !dest && trip.pickup && trip.drop ? `${bidi(trip.pickup)} ${RTL ? "←" : "→"} ${bidi(trip.drop)}` : "";
  const summary = [dest ? `<b style="color:${INK};font-weight:600">${bidi(dest)}</b>` : route && `<b style="color:${INK};font-weight:600">${route}</b>`, trip.time && bidi(trip.time), trip.dates && bidi(trip.dates), travellers && bidi(travellers)].filter(Boolean).map((x) => `<span style="white-space:nowrap">${x}</span>`).join(" &nbsp;·&nbsp; ");

  const actions = `
    ${wa ? `${button(`https://wa.me/${wa}?text=${greet}`, T("wa"), WA, "#FFFFFF")}<div style="height:8px;line-height:8px;font-size:0">&nbsp;</div>` : ""}
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
      <td width="50%" style="padding-${end()}:4px">${button(`tel:${tel}`, T("call"), "#FFFFFF", NAVY, "#D5D0C6")}</td>
      <td width="50%" style="padding-${start()}:4px">${button(`mailto:${email}?subject=${encodeURIComponent(mailSubject)}`, T("mail"), "#FFFFFF", NAVY, "#D5D0C6")}</td>
    </tr></table>`;

  const contact = facts([
    [T("name"), name], [T("phone"), phone, ltr(link(`tel:${tel}`, phone))],
    [T("email"), email, `<a dir="ltr" href="mailto:${esc(email)}" style="color:${NAVY};text-decoration:underline;word-break:break-all">${esc(email)}</a>`],
  ], 3);

  const msg = lead.message?.trim();
  const message = msg ? heading(T("message")) + messageBox(msg) : "";
  const rows = `${tripRows ? heading(T("tripDetails")) + tripRows : ""}${heading(T("contact"))}${contact}${message}${heading(T("inquiry"))}${inquiry(3)}`;

  const kindLabel = quiz ? T("quizLead") : T("tripLead");
  return {
    subject: `${kindLabel} · ${name}${dest ? ` · ${dest}` : trip.pickup && trip.drop ? ` · ${trip.pickup} → ${trip.drop}` : ""}${refTag}`,
    html: shell({
      preheader: [dest ? `${name} · ${dest}` : `${name} ${T("sent")}`, trip.dates, travellers].filter(Boolean).join(" · "),
      eyebrow: kindLabel, refChip: ref, title: bidi(name), summary, actions, rows, when: `${when} · ${T("israel")}`, footer,
    }),
    text: [
      `${kindLabel}: ${name}`, ref && `${T("ref")}: ${ref}`, `${T("phone")}: ${phone}`, `${T("email")}: ${email}`, lang && `${T("language")}: ${lang}`,
      dest && `${quiz ? T("suggested") : T("dest")}: ${dest}`, trip.match && `${T("match")}: ${trip.match}`, trip.dates && `${quiz ? T("when") : T("dates")}: ${trip.dates}`,
      travellers && `${quiz ? T("who") : T("travellers")}: ${travellers}`, trip.region && `${T("region")}: ${trip.region}`, trip.interests && `${T("interests")}: ${trip.interests}`,
      trip.length && `${T("length")}: ${trip.length}`, trip.stay && `${T("stay")}: ${trip.stay}`, trip.budget && `${quiz ? T("budgetPP") : T("budget")}: ${trip.budget}`,
      trip.pickup && `${T("pickup")}: ${trip.pickup}`, trip.drop && `${T("drop")}: ${trip.drop}`, trip.time && `${T("time")}: ${trip.time}`,
      trip.rooms && `${T("rooms")}: ${trip.rooms}`, trip.bags && `${T("bags")}: ${trip.bags}`, trip.vehicle && `${T("vehicle")}: ${trip.vehicle}`,
      trip.from && `${T("from")}: ${trip.from}`, trip.passport && `${T("passport")}: ${trip.passport}`, !quiz && trip.type && `${T("type")}: ${trip.type}`,
      msg && `\n${T("message")}:\n${msg}`,
      `\n${T("source")}: ${sourceName(lead.src, l) || "-"}`, lead.page && `${T("page")}: ${pageUrl}`, lead.landing && `${T("cameFrom")}: ${lead.landing}`,
      `${when} (${T("israel")})`,
    ].filter(Boolean).join("\n"),
  };
}
const quiz4 = (lead: Extract<Lead, { kind: "trip" }>) => lead.trip?.src === "quiz" || lead.trip?.type === "Trip finder";

// The automatic confirmation the customer receives: navy header with the logo, cream page, gold accents,
// reference number, a summary of what they sent, what happens next, and how to reach Masia.
export function renderConfirmation(lead: Extract<Lead, { kind: "trip" }>) {
  const l = langOf(lead.lang);
  const C = (k: keyof typeof CONF) => CONF[k][l];
  const T = (k: Exclude<keyof typeof STR, "langName">) => STR[k][l];
  RTL = l !== "en";
  const ref = lead.ref || "";
  const first = lead.name.trim().split(/\s+/)[0];
  const { html: tripRows, dest } = tripFacts(lead, l, 2);
  const msg = lead.message?.trim();
  const site = SITE_URL.replace(/^https?:\/\//, "").replace(/\/$/, "");
  const waText = encodeURIComponent(`${C("waMsg")}${ref ? ` ${ref}` : ""}`);
  const comma = l === "ar" ? "،" : ",";
  const steps = t.cNext.map((s, i) => `<tr>
      <td width="34" valign="top" style="padding:6px 0"><div dir="ltr" style="width:26px;height:26px;border-radius:13px;background:${CREAM};color:${GOLD_DEEP};font:700 13px/26px ${FONT};text-align:center">${i + 1}</div></td>
      <td align="${start()}" valign="middle" style="padding:6px 0;font:500 15px/1.5 ${FONT};color:${INK}">${esc(s[l])}</td></tr>`).join("");
  const contactBtns = `<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
      <td width="33%" class="stack" style="padding-${end()}:6px">${button(`https://wa.me/${WHATSAPP}?text=${waText}`, C("wa"), WA, "#FFFFFF")}</td>
      <td width="33%" class="stack" style="padding:0 3px">${button(`tel:+${WHATSAPP}`, C("call"), "#FFFFFF", NAVY, "#D5D0C6")}</td>
      <td width="33%" class="stack" style="padding-${start()}:6px">${button(`mailto:${EMAIL}?subject=${encodeURIComponent(ref)}`, ltr(EMAIL), "#FFFFFF", NAVY, "#D5D0C6")}</td>
    </tr></table>`;

  const html = `${head(C("subject"))}
<body dir="${RTL ? "rtl" : "ltr"}" style="margin:0;padding:0;background:${BG};-webkit-text-size-adjust:100%">
${preheader(`${C("pre")} ${T("ref")}: ${ref}`)}
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="${BG}" style="background:${BG}"><tr><td align="center" class="outer" style="padding:32px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" dir="${RTL ? "rtl" : "ltr"}" style="max-width:600px">
  <tr><td align="center" bgcolor="${NAVY}" style="background:${NAVY};border-radius:16px 16px 0 0;padding:30px 24px 26px;border-bottom:3px solid ${GOLD}">
    <img src="cid:${LOGO_CID}" width="180" alt="Masia · Global journey" style="display:block;width:180px;max-width:60%;height:auto;border:0;outline:none;color:#F3E6C9;font:600 22px ${FONT}">
  </td></tr>
  <tr><td bgcolor="#FFFFFF" style="background:#FFFFFF;border:1px solid ${LINE};border-top:0;border-radius:0 0 16px 16px">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
      <tr><td align="${start()}" class="px" style="padding:30px 32px 0">
        <div class="h1" style="font:700 26px/1.25 ${FONT};color:${NAVY}">${esc(C("hi"))} ${bidi(first)}${comma}</div>
        <div style="margin-top:12px;font:400 16px/1.65 ${FONT};color:${INK}">${esc(C("body"))}</div>
      </td></tr>
      ${ref ? `<tr><td class="px" style="padding:22px 32px 0"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="${CREAM}" style="background:${CREAM};border:1px solid #E9D9B8;border-radius:12px"><tr><td align="center" style="padding:16px 14px">
        <div style="font:600 ${RTL ? 13 : 11}px/1 ${FONT};${caps(0.12)}color:${GOLD_DEEP}">${esc(T("ref"))}</div>
        <div dir="ltr" style="margin-top:8px;font:700 24px/1 ${FONT};letter-spacing:.08em;color:${NAVY}">${esc(ref)}</div>
        <div style="margin-top:8px;font:400 13px/1.5 ${FONT};color:${SOFT}">${esc(C("refHint"))}</div>
      </td></tr></table></td></tr>` : ""}
      ${tripRows || dest ? heading(C("summary")) + (tripRows || facts([[T("dest"), dest]], 2)) : ""}
      ${msg ? heading(C("yourMsg")) + messageBox(msg) : ""}
      ${heading(C("details"))}${facts([[T("name"), lead.name], [T("phone"), lead.phone, ltr(esc(lead.phone))], [T("email"), lead.email, ltr(esc(lead.email))]], 2)}
      ${heading(esc(t.cNextH[l]))}
      <tr><td class="px" style="padding:0 32px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0">${steps}</table></td></tr>
      ${heading(C("talk"))}
      <tr><td class="px" style="padding:0 32px">${contactBtns}</td></tr>
      <tr><td align="center" class="px" style="padding:18px 32px 30px;font:400 13px/1.7 ${FONT};color:${SOFT}">
        ${ltr(`${link(`tel:+${WHATSAPP}`, PHONE)} &nbsp;·&nbsp; ${link(`mailto:${EMAIL}`, EMAIL)} &nbsp;·&nbsp; ${link(SITE_URL, site)}`)}
      </td></tr>
    </table>
  </td></tr>
  <tr><td align="center" style="padding:20px 16px;font:400 12px/1.6 ${FONT};color:${SOFT}">${C("footer")}</td></tr>
</table></td></tr></table></body></html>`;

  const T2 = tripFacts(lead, l, 2);
  return {
    subject: `${C("subject")} · Masia${ref ? ` · ${ref}` : ""}`,
    html,
    text: [
      `${C("hi")} ${first}${comma}`, "", C("body"), "", ref && `${T("ref")}: ${ref}`, C("refHint"), "",
      T2.dest && `${T("dest")}: ${T2.dest}`, lead.trip?.dates && `${T("dates")}: ${lead.trip.dates}`, T2.travellers && `${T("travellers")}: ${T2.travellers}`,
      msg && `\n${C("yourMsg")}:\n${msg}`, "",
      `${C("talk")}`, `WhatsApp / ${T("phone")}: ${PHONE}`, `${T("email")}: ${EMAIL}`, SITE_URL, "",
      C("footer").replace(/<br>/g, " "),
    ].filter((x) => typeof x === "string").join("\n").replace(/\n{3,}/g, "\n\n"),
  };
}
