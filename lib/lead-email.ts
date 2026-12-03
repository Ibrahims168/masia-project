// Builds the HTML e-mail Masia receives for every website lead.
// E-mail clients (Gmail, Outlook, Apple Mail) only render table layouts with inline styles, so that's what this uses.
// No emoji icons in the body: they render inconsistently (Windows shows flags as letters) and look cheap.
// The whole e-mail follows the visitor's language (he/ar → right-to-left), and the site sends trip answers in that language too.
import { t } from "@/lib/i18n";

// The trip planner fills the first six; the trip finder quiz also sends match … passport.
export type Trip = {
  src?: string; type?: string; dest?: string; from?: string; dates?: string; travellers?: string; budget?: string;
  match?: string; region?: string; interests?: string; length?: string; stay?: string; passport?: string;
  // Hotels / transfers tabs of the search box
  rooms?: string; pickup?: string; drop?: string; time?: string; bags?: string; vehicle?: string;
};
export type Lead =
  | { kind: "trip"; name: string; email: string; phone: string; destination?: string; message?: string; lang?: string; trip?: Trip }
  | { kind: "newsletter"; email: string; lang?: string };

const NAVY = "#0B1733", GOLD = "#C9A464", GOLD_DEEP = "#8C6A33", BG = "#F4F2EE", INK = "#1A2238", SOFT = "#6B7285", LINE = "#E8E4DC", WA = "#1FAF54";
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
  mail: { en: "Send e-mail", he: "שליחת מייל", ar: "إرسال بريد" },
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
} satisfies Record<string, Record<L, unknown>>;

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
const destName = (v: string | undefined, l: L) => (v && t.destOpts.find((o) => o.en === v)?.[l]) || v;
// Layout direction: "start" is left in English, right in Hebrew/Arabic. Set at the top of renderLead.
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
const heading = (s: string) => `<tr><td align="${start()}" style="padding:22px 32px 10px;font:700 ${RTL ? 13 : 11}px/1 ${FONT};${caps(0.14)}color:${GOLD_DEEP}">${s}</td></tr>`;

// Grid of facts (cols per row) with hairline dividers. A third item element is ready-made HTML (links).
function facts(items: [string, string | undefined, string?][], cols = 3) {
  const w = `${Math.floor(100 / cols)}%`;
  const cell = (i: number, inner: string) => `<td width="${w}" valign="top" style="padding:13px 16px;${i >= cols ? `border-top:1px solid ${LINE};` : ""}${i % cols ? `border-${start()}:1px solid ${LINE}` : ""}" align="${start()}">${inner}</td>`;
  const cells = items.filter(([, v]) => v).map(([l, v, html], i) =>
    cell(i, `${label(l)}<div style="margin-top:7px;font:600 14px/1.35 ${FONT};color:${INK}">${html ?? bidi(v)}</div>`));
  if (!cells.length) return "";
  while (cells.length % cols) cells.push(cell(cells.length, ""));
  const rows: string[] = [];
  for (let k = 0; k < cells.length; k += cols) rows.push(`<tr>${cells.slice(k, k + cols).join("")}</tr>`);
  return `<tr><td style="padding:0 32px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid ${LINE};border-radius:12px;border-collapse:separate">${rows.join("")}</table></td></tr>`;
}

const link = (href: string, text: string) => `<a href="${esc(href)}" style="color:${INK};text-decoration:none">${esc(text)}</a>`;

function shell(o: { preheader: string; eyebrow: string; title: string; summary: string; actions?: string; rows: string; when: string; footer: string }) {
  return `<!doctype html><html dir="${RTL ? "rtl" : "ltr"}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light only"><meta name="supported-color-schemes" content="light"><title>${esc(o.eyebrow)}</title></head>
<body dir="${RTL ? "rtl" : "ltr"}" style="margin:0;padding:0;background:${BG};-webkit-text-size-adjust:100%">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent">${esc(o.preheader)}&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="${BG}" style="background:${BG}"><tr><td align="center" style="padding:32px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" dir="${RTL ? "rtl" : "ltr"}" style="max-width:820px">
  <tr><td style="padding:0 4px 14px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
    <td align="${start()}" dir="ltr" style="font:500 15px/1 ${FONT};letter-spacing:.42em;color:${NAVY}">MASIA</td>
    <td align="${end()}" style="font:500 12px/1 ${FONT};color:${SOFT}">${esc(o.when)}</td>
  </tr></table></td></tr>
  <tr><td bgcolor="#FFFFFF" style="background:#FFFFFF;border-radius:16px;border:1px solid ${LINE};border-top:4px solid ${NAVY}">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
      <tr><td style="padding:26px 32px 0"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="${start()}" valign="middle">
        <span style="display:inline-block;background:#F6EFE1;color:${GOLD_DEEP};border-radius:6px;padding:6px 10px;font:700 ${RTL ? 12 : 11}px/1 ${FONT};${caps(0.1)}">${esc(o.eyebrow)}</span>
        <div style="margin-top:14px;font:700 28px/1.2 ${FONT};color:${NAVY}">${o.title}</div>
        ${o.summary ? `<div style="margin-top:8px;font:400 15px/1.5 ${FONT};color:${SOFT}">${o.summary}</div>` : ""}
      </td>${o.actions ? `<td width="300" align="${end()}" valign="middle" style="padding-${start()}:20px">${o.actions}</td>` : ""}</tr></table></td></tr>
      ${o.rows}
      <tr><td style="height:28px;line-height:28px;font-size:0">&nbsp;</td></tr>
    </table>
  </td></tr>
  <tr><td align="center" style="padding:20px 16px;font:400 12px/1.6 ${FONT};color:${SOFT}">${o.footer}</td></tr>
</table></td></tr></table></body></html>`;
}

export function renderLead(lead: Lead, now = new Date()) {
  const l: L = lead.lang === "he" || lead.lang === "ar" ? lead.lang : "en";
  const T = (k: Exclude<keyof typeof STR, "langName">) => STR[k][l];
  RTL = l !== "en";
  const when = now.toLocaleString(l === "he" ? "he-IL" : l === "ar" ? "ar-EG" : "en-GB", { timeZone: "Asia/Jerusalem", day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
  const lang = lead.lang === "he" || lead.lang === "ar" || lead.lang === "en" ? STR.langName[l][lead.lang] : "";
  const footer = T("footer");

  if (lead.kind === "newsletter") {
    const rows = `<tr><td align="${start()}" style="padding:14px 32px 0;font:400 15px/1.6 ${FONT};color:${INK}">${T("subIntro")}</td></tr>
      ${heading(T("subscriber"))}${facts([[T("email"), lead.email, `<span dir="ltr">${link(`mailto:${lead.email}`, lead.email)}</span>`], [T("language"), lang]], 2)}`;
    return {
      subject: `${T("subSubject")} · ${lead.email}`,
      html: shell({ preheader: `${T("subSubject")} · ${lead.email}`, eyebrow: T("subLead"), title: `<span dir="ltr">${esc(lead.email)}</span>`, summary: "", rows, when, footer }),
      text: `${T("subSubject")}\n${T("email")}: ${lead.email}${lang ? `\n${T("language")}: ${lang}` : ""}\n${when}`,
    };
  }

  const { name, email, phone, trip = {} } = lead;
  const dest = trip.dest || destName(lead.destination, l);
  const travellers = travellersText(trip.travellers, l);
  const first = name.trim().split(/\s+/)[0];
  const wa = waNumber(phone);
  const tel = phone.replace(/[^\d+]/g, "");
  const greet = encodeURIComponent({
    en: `Hi ${first}! This is Masia. Thanks for your trip request${dest ? ` for ${dest}` : ""}.`,
    he: `היי ${first}! כאן Masia. תודה על הבקשה לטיול${dest ? ` ל${dest}` : ""}.`,
    ar: `مرحباً ${first}! معك Masia. شكراً على طلب رحلتك${dest ? ` إلى ${dest}` : ""}.`,
  }[l]);
  const mailSubject = { en: `Your Masia trip${dest ? ` to ${dest}` : ""}`, he: `הטיול שלך עם Masia${dest ? ` ל${dest}` : ""}`, ar: `رحلتك مع Masia${dest ? ` إلى ${dest}` : ""}` }[l];
  // Transfers have no destination: show "pick-up → drop-off" instead.
  const route = !dest && trip.pickup && trip.drop ? `${bidi(trip.pickup)} ${RTL ? "←" : "→"} ${bidi(trip.drop)}` : "";
  const summary = [dest ? `<b style="color:${INK};font-weight:600">${bidi(dest)}</b>` : route && `<b style="color:${INK};font-weight:600">${route}</b>`, trip.time && bidi(trip.time), trip.dates && bidi(trip.dates), travellers && bidi(travellers)].filter(Boolean).map((x) => `<span style="white-space:nowrap">${x}</span>`).join(" &nbsp;·&nbsp; ");

  const actions = `
    ${wa ? `${button(`https://wa.me/${wa}?text=${greet}`, T("wa"), WA, "#FFFFFF")}<div style="height:8px;line-height:8px;font-size:0">&nbsp;</div>` : ""}
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
      <td width="50%" style="padding-${end()}:4px">${button(`tel:${tel}`, T("call"), "#FFFFFF", NAVY, "#D5D0C6")}</td>
      <td width="50%" style="padding-${start()}:4px">${button(`mailto:${email}?subject=${encodeURIComponent(mailSubject)}`, T("mail"), "#FFFFFF", NAVY, "#D5D0C6")}</td>
    </tr></table>`;

  const quiz = trip.src === "quiz" || trip.type === "Trip finder";
  const tripRows = quiz
    ? facts([
      [T("suggested"), dest], [T("match"), trip.match], [T("who"), trip.travellers], [T("region"), trip.region],
      [T("interests"), trip.interests], [T("length"), trip.length], [T("stay"), trip.stay], [T("budgetPP"), trip.budget],
      [T("when"), trip.dates], [T("passport"), trip.passport],
    ], 4)
    : facts([
      // Empty fields are skipped, so each search-box tab (packages / hotels / transfers / honeymoon) shows only what it asked.
      [T("type"), trip.type], [T("pickup"), trip.pickup], [T("drop"), trip.drop], [T("dest"), dest], [T("dates"), trip.dates], [T("time"), trip.time],
      [T("travellers"), travellers], [T("rooms"), trip.rooms], [T("bags"), trip.bags], [T("vehicle"), trip.vehicle],
      [T("hotelType"), trip.stay], [T("budget"), trip.budget], [T("from"), trip.from],
    ]);

  const contact = facts([
    [T("name"), name], [T("phone"), phone, `<span dir="ltr">${link(`tel:${tel}`, phone)}</span>`],
    [T("email"), email, `<a dir="ltr" href="mailto:${esc(email)}" style="color:${NAVY};text-decoration:underline;word-break:break-all">${esc(email)}</a>`],
    [T("language"), lang],
  ], lang ? 4 : 3);

  const msg = lead.message?.trim();
  const message = msg
    ? `${heading(T("message"))}<tr><td style="padding:0 32px"><div dir="auto" style="background:#FAF8F4;border-${start()}:3px solid ${GOLD};border-radius:${RTL ? "10px 4px 4px 10px" : "4px 10px 10px 4px"};text-align:${start()};padding:16px 18px;font:400 15px/1.6 ${FONT};color:${INK}">${esc(msg).replace(/\r?\n/g, "<br>")}</div></td></tr>`
    : "";

  const rows = `${tripRows ? heading(T("tripDetails")) + tripRows : ""}${heading(T("contact"))}${contact}${message}`;

  const kindLabel = quiz ? T("quizLead") : T("tripLead");
  return {
    subject: `${kindLabel} · ${name}${dest ? ` · ${dest}` : trip.pickup && trip.drop ? ` · ${trip.pickup} → ${trip.drop}` : ""}`,
    html: shell({
      preheader: [dest ? `${name} · ${dest}` : `${name} ${T("sent")}`, trip.dates, travellers].filter(Boolean).join(" · "),
      eyebrow: kindLabel, title: bidi(name), summary, actions, rows, when: `${when} · ${T("israel")}`, footer,
    }),
    text: [
      `${kindLabel}: ${name}`, `${T("phone")}: ${phone}`, `${T("email")}: ${email}`, lang && `${T("language")}: ${lang}`,
      dest && `${quiz ? T("suggested") : T("dest")}: ${dest}`, trip.match && `${T("match")}: ${trip.match}`, trip.dates && `${quiz ? T("when") : T("dates")}: ${trip.dates}`,
      travellers && `${quiz ? T("who") : T("travellers")}: ${travellers}`, trip.region && `${T("region")}: ${trip.region}`, trip.interests && `${T("interests")}: ${trip.interests}`,
      trip.length && `${T("length")}: ${trip.length}`, trip.stay && `${T("stay")}: ${trip.stay}`, trip.budget && `${quiz ? T("budgetPP") : T("budget")}: ${trip.budget}`,
      trip.pickup && `${T("pickup")}: ${trip.pickup}`, trip.drop && `${T("drop")}: ${trip.drop}`, trip.time && `${T("time")}: ${trip.time}`,
      trip.rooms && `${T("rooms")}: ${trip.rooms}`, trip.bags && `${T("bags")}: ${trip.bags}`, trip.vehicle && `${T("vehicle")}: ${trip.vehicle}`,
      trip.from && `${T("from")}: ${trip.from}`, trip.passport && `${T("passport")}: ${trip.passport}`, !quiz && trip.type && `${T("type")}: ${trip.type}`,
      msg && `\n${T("message")}:\n${msg}`, `\n${when} (${T("israel")})`,
    ].filter(Boolean).join("\n"),
  };
}
