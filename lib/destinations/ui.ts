import { p, type Lang } from "@/lib/i18n";

// Interface texts for the destination browser, guide pop-up and destination pages.
export const dui = {
  all: p("All destinations", "كل الوجهات", "כל היעדים"),
  regions: p("Regions", "المناطق", "אזורים"),
  search: p("Search a country, city or airport", "ابحث عن دولة أو مدينة أو مطار", "חיפוש מדינה, עיר או שדה תעופה"),
  clearSearch: p("Clear search", "مسح البحث", "ניקוי החיפוש"),
  popular: p("Popular", "الأكثر طلباً", "פופולריים"),
  jewish: p("Jewish heritage", "تراث يهودي", "מורשת יהודית"),
  az: p("A–Z", "أ–ي", "א–ת"),
  sortAz: p("Sort alphabetically", "ترتيب أبجدي", "מיון לפי א–ב"),
  recent: p("Recently viewed", "شاهدتها مؤخراً", "צפיתם לאחרונה"),
  results: p("results", "نتيجة", "תוצאות"),
  empty: p("No destination matches your search", "لا توجد وجهة تطابق بحثك", "לא נמצא יעד שמתאים לחיפוש"),
  emptyHint: p("Try another spelling or a city name. Not on the list? We plan trips to many more places: just ask.",
    "جرّب تهجئة أخرى أو اسم مدينة. ليست في القائمة؟ ننظم رحلات إلى أماكن أخرى كثيرة: اسألنا فقط.",
    "נסו איות אחר או שם של עיר. היעד לא ברשימה? אנחנו מתכננים טיולים להרבה מקומות נוספים: פשוט שאלו."),
  reset: p("Clear filters", "مسح الفلاتر", "ניקוי הסינון"),
  ask: p("Ask us about it", "اسألنا عنها", "שאלו אותנו"),
  matches: p("Matches", "يطابق", "נמצא ב"),
  isNew: p("New", "جديد", "חדש"),
  warning: p("Travel warning", "تحذير سفر", "אזהרת מסע"),
  caution: p("Check warnings", "تحقق من التحذيرات", "שימו לב לאזהרות"),
  cities: p("Major cities", "المدن الرئيسية", "ערים מרכזיות"),
  airports: p("Airports", "المطارات", "שדות תעופה"),
  kosher: p("Kosher food", "طعام كوشير", "אוכל כשר"),
  tips: p("Tips before you go", "نصائح قبل السفر", "טיפים לפני הנסיעה"),
  visa: p("Entry with an Israeli passport", "الدخول بجواز سفر إسرائيلي", "כניסה עם דרכון ישראלי"),
  visaMore: p("Full entry requirements", "متطلبات الدخول كاملة", "כל דרישות הכניסה"),
  jewishMore: p("Jewish heritage guide", "دليل التراث اليهودي", "מדריך מורשת יהודית"),
  transit: p("Public transport", "مواصلات عامة", "תחבורה ציבורית"),
  estimate: p("Estimate", "تقدير", "הערכה"),
  estimateNote: p("Flight times and prices are estimates for planning, not quotes. We confirm everything when we price your trip.",
    "أوقات الطيران والأسعار تقديرات للتخطيط وليست عروض أسعار. نؤكد كل شيء عند تسعير رحلتك.",
    "זמני הטיסה והמחירים הם הערכה לתכנון ולא הצעת מחיר. אנחנו מאשרים הכול כשמתמחרים את הטיול."),
  checked: p("Checked", "تاريخ التحقق", "נבדק"),
  kosherUnverified: p("Not yet checked against official sources: kosher supervision and synagogue times change, confirm before you travel.", "لم يتم التحقق منه بعد في المصادر الرسمية: إشراف الكشروت ومواعيد الكُنُس تتغير، تأكدوا قبل السفر.", "עדיין לא נבדק מול מקורות רשמיים: הכשרות וזמני בתי הכנסת משתנים, בדקו לפני הנסיעה."),
  live: p("Live", "مباشر", "בזמן אמת"),
  vsIsrael: p("h vs Israel", "س عن إسرائيل", "שע׳ מישראל"),
  sameAsIsrael: p("Same as Israel", "نفس توقيت إسرائيل", "כמו בישראל"),
  sources: p("Sources", "المصادر", "מקורות"),
  talkFirst: p("Talk to us first", "تحدث معنا أولاً", "דברו איתנו קודם"),
  close: p("Close", "إغلاق", "סגירה"),
  prev: p("Previous destination", "الوجهة السابقة", "היעד הקודם"),
  next: p("Next destination", "الوجهة التالية", "היעד הבא"),
  loading: p("Loading…", "جارٍ التحميل…", "טוען…"),
  count: (n: number, c: number, lang: Lang) =>
    lang === "he" ? `${n} יעדים ב-${c} מדינות` : lang === "ar" ? `${n} وجهة في ${c} دولة` : `${n} destinations in ${c} countries`,
  guideOf: p("Travel guide", "دليل السفر", "מדריך טיול"),
  back: p("Back to all destinations", "العودة إلى كل الوجهات", "חזרה לכל היעדים"),
  openGuide: p("Open the interactive guide", "افتح الدليل التفاعلي", "לפתיחת המדריך האינטראקטיבי"),
};

/** 2026-12-04 → 4.12.2026 (same on server and client: no locale data involved). */
export const fmtDate = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d}.${m}.${y}`;
};

const SUMMER = p("summer", "صيفاً", "בקיץ");

/** UTC offset of an IANA zone on a given date, e.g. 7, -4, 5.5. */
function utcOffset(zone: string, at: Date): number | null {
  try {
    const name = new Intl.DateTimeFormat("en-US", { timeZone: zone, timeZoneName: "shortOffset" }).formatToParts(at).find((x) => x.type === "timeZoneName")?.value ?? "";
    const m = /GMT(?:([+-])(\d{1,2})(?::(\d{2}))?)?$/.exec(name);
    if (!m) return null;
    return m[1] ? (m[1] === "-" ? -1 : 1) * (Number(m[2]) + Number(m[3] ?? 0) / 60) : 0;
  } catch { return null; }
}
const fmtOff = (h: number) => `${h < 0 ? "−" : "+"}${Math.floor(Math.abs(h))}${Math.abs(h) % 1 ? ":" + String(Math.round((Math.abs(h) % 1) * 60)).padStart(2, "0") : ""}`;

/**
 * Time-zone label computed from the destination's IANA zone, so daylight saving is never forgotten:
 * "UTC+7" where the clock never changes, "UTC−5 · summer −4" (localized) where it does.
 * Falls back to the hand-written label if the browser/runtime cannot resolve the zone.
 */
export function tzLabel(zone: string | undefined, fallback: string, lang: Lang): string {
  if (!zone) return fallback;
  const y = new Date().getUTCFullYear();
  const jan = utcOffset(zone, new Date(Date.UTC(y, 0, 15, 12))), jul = utcOffset(zone, new Date(Date.UTC(y, 6, 15, 12)));
  if (jan == null || jul == null) return fallback;
  if (jan === jul) return `UTC${fmtOff(jan)}`;
  const std = Math.min(jan, jul), dst = Math.max(jan, jul);
  return `UTC${fmtOff(std)} · ${SUMMER[lang]} ${fmtOff(dst)}`;
}
