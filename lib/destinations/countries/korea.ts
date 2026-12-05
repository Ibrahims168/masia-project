import { p } from "@/lib/i18n";
import type { CountryEntry } from "../types";
import { CHECKED, PASS_6M, DOC_PASSPORT, DOC_RETURN, DOC_HOTEL, fcdo } from "./shared";

const SEL = p("Seoul", "سيول", "סיאול");
const PUS = p("Busan", "بوسان", "בוסאן");
const CJU = p("Jeju", "جيجو", "ג׳ג׳ו");

const STAY90 = p("Up to 90 days", "حتى 90 يوماً", "עד 90 יום");
const KETA_FREE = p("No K-ETA needed until 31 Dec 2026; fill in the free e-Arrival Card.", "لا حاجة إلى K-ETA حتى 31 ديسمبر 2026؛ املأ بطاقة الوصول الإلكترونية المجانية.", "אין צורך ב-K-ETA עד 31 בדצמבר 2026; ממלאים כרטיס הגעה דיגיטלי בחינם.");

export const korea: CountryEntry = {
  iso: "kr",
  name: p("South Korea", "كوريا الجنوبية", "דרום קוריאה"),
  dest: {
    k: "korea", country: "kr", r: "asia", img: "dest/korea", form: "Seoul, South Korea", tz: "UTC+9", zone: "Asia/Seoul",
    n: p("South Korea", "كوريا الجنوبية", "דרום קוריאה"),
    c: p("Seoul · Busan · Jeju", "سيول · بوسان · جيجو", "סיאול · בוסאן · ג׳ג׳ו"),
    b: p("Apr – May · Sep – Nov", "أبريل – مايو · سبتمبر – نوفمبر", "אפר׳ – מאי · ספט׳ – נוב׳"),
    d: p("Royal palaces and neon streets in Seoul, beaches and seafood in Busan, and the volcanic island of Jeju, linked by fast KTX trains.",
      "قصور ملكية وشوارع مضيئة في سيول، وشواطئ ومأكولات بحرية في بوسان، وجزيرة جيجو البركانية، تربطها قطارات KTX السريعة.",
      "ארמונות מלכותיים ורחובות ניאון בסיאול, חופים ופירות ים בבוסאן, והאי הוולקני ג׳ג׳ו, מחוברים ברכבות KTX מהירות."),
    intro: p("Seoul mixes 600-year-old palaces with K-pop, street food and some of the best shopping in Asia; add Busan's coast or Jeju's craters for a complete trip.",
      "تمزج سيول بين قصور عمرها 600 عام وثقافة الكيبوب وطعام الشارع وبعض أفضل أماكن التسوق في آسيا؛ أضف ساحل بوسان أو فوهات جيجو لرحلة متكاملة.",
      "סיאול משלבת ארמונות בני 600 שנה עם קיי-פופ, אוכל רחוב וחלק מהשופינג הטוב באסיה; הוסיפו את חוף בוסאן או את המכתשים של ג׳ג׳ו לטיול שלם."),
    cur: p("South Korean won (KRW)", "الوون الكوري (KRW)", "וון דרום קוריאני (KRW)"),
    cities: [SEL, PUS, CJU, p("Gyeongju", "غيونغجو", "גיונג׳ו")],
    hotels: ["Signiel Seoul", "Four Seasons Seoul", "Josun Palace Seoul", "Park Hyatt Busan", "Grand Hyatt Jeju"],
    sights: [
      p("Gyeongbokgung Palace", "قصر غيونغبوكغونغ", "ארמון גיונגבוקגונג"),
      p("Bukchon Hanok Village", "قرية بوكتشون هانوك", "כפר הבתים המסורתיים בוקצ׳ון"),
      p("Myeongdong & Hongdae", "ميونغدونغ وهونغداي", "מיונגדונג והונגדה"),
      p("N Seoul Tower, Namsan", "برج N سيول، نامسان", "מגדל N סיאול, נמסאן"),
      p("Gamcheon Culture Village, Busan", "قرية غامتشون الثقافية، بوسان", "כפר התרבות גמצ׳ון, בוסאן"),
      p("Seongsan Ilchulbong, Jeju", "سونغسان إيلتشولبونغ، جيجو", "סונגסאן אילצ׳ולבונג, ג׳ג׳ו"),
    ],
    airport: "Seoul Incheon (ICN) · Seoul Gimpo (GMP) · Busan (PUS) · Jeju (CJU)",
    airports: [{ code: "ICN", city: SEL }, { code: "PUS", city: PUS }, { code: "CJU", city: CJU }],
    around: p("Seoul's metro is clean, cheap and signposted in English; get a T-money card. KTX trains reach Busan in about 2.5 hours, and Jeju is a one-hour flight.",
      "مترو سيول نظيف ورخيص ولافتاته بالإنجليزية؛ احصل على بطاقة T-money. قطارات KTX تصل إلى بوسان في نحو ساعتين ونصف، وجيجو على بعد ساعة طيران.",
      "המטרו של סיאול נקי, זול ומשולט באנגלית; קחו כרטיס T-money. רכבות KTX מגיעות לבוסאן בכשעתיים וחצי, וג׳ג׳ו במרחק טיסה של שעה."),
    tip: p("Google Maps works poorly in Korea: use Naver Map or KakaoMap for walking and transit directions.", "خرائط Google لا تعمل جيداً في كوريا: استخدم Naver Map أو KakaoMap للمشي والمواصلات.", "Google Maps עובד גרוע בקוריאה: השתמשו ב-Naver Map או ב-KakaoMap להליכה ולתחבורה ציבורית."),
    tips: [
      p("Spring cherry blossoms (early April) and autumn leaves (late October) are the most beautiful, and the busiest, times.", "أزهار الكرز في الربيع (أوائل أبريل) وأوراق الخريف (أواخر أكتوبر) هي أجمل الأوقات وأكثرها ازدحاماً.", "פריחת הדובדבן באביב (תחילת אפריל) ועלי השלכת (סוף אוקטובר) הם הזמנים היפים ביותר, וגם העמוסים ביותר."),
      p("July and August bring monsoon rain and humid heat; winter is cold but dry and good for skiing.", "يوليو وأغسطس موسم أمطار ورطوبة؛ الشتاء بارد لكنه جاف ومناسب للتزلج.", "ביולי ובאוגוסט יש גשמי מונסון וחום לח; החורף קר אבל יבש וטוב לסקי."),
      p("Cards are accepted almost everywhere, even in taxis and markets.", "البطاقات مقبولة في كل مكان تقريباً، حتى في سيارات الأجرة والأسواق.", "כרטיסי אשראי מתקבלים כמעט בכל מקום, גם במוניות ובשווקים."),
    ],
    flags: ["kr"], visa: "korea", checked: CHECKED, isNew: true,
    travel: { direct: "no", hours: "14–17", airlines: [], via: "DXB / AUH / IST", meal: "50–110", taxi: "25–60", transit: "5–6", hotel: "550–1,200",
      note: p("Korean Air plans to restart direct Tel Aviv–Seoul flights (about 11 hours) at the end of 2026; we confirm current routes when quoting.", "تخطط Korean Air لاستئناف الرحلات المباشرة تل أبيب–سيول (نحو 11 ساعة) في نهاية 2026؛ نؤكد المسارات الحالية عند التسعير.", "קוריאן אייר מתכננת לחדש טיסות ישירות תל אביב–סיאול (כ-11 שעות) בסוף 2026; אנחנו מאשרים את המסלולים העדכניים בהצעת המחיר.") },
    good: { plug: "C · F · 220V", adapter: false,
      lang: p("Korean (English signs in cities and the metro)", "الكورية (لافتات إنجليزية في المدن والمترو)", "קוריאנית (שילוט באנגלית בערים ובמטרו)"),
      tip: p("Not expected, and not part of the culture", "غير متوقعة وليست جزءاً من الثقافة", "לא נהוג ולא חלק מהתרבות") },
    fit: { who: [3, 2, 2, 3, 3, 2], vibe: [1, 3, 3, 2, 2, 3], len: [1, 2, 3, 3], stay: [2, 3, 3, 1], minBudget: 1 },
    seasons: "llgbbglgbbbl",
  },
  visa: {
    k: "korea", img: "dest/korea", flag: "kr", form: "Seoul, South Korea", r: "asia",
    n: p("South Korea", "كوريا الجنوبية", "דרום קוריאה"),
    links: [{ l: "K-ETA (official)", href: "https://www.k-eta.go.kr/" }, { l: "Korea e-Arrival Card", href: "https://www.e-arrivalcard.go.kr/" }],
    extra: p("Visa-free for Israelis for up to 90 days. Israel is one of the countries exempt from the K-ETA until 31 December 2026; after that, check whether the exemption was extended or apply for a K-ETA (about ₩10,000) at least 72 hours before the flight.",
      "بدون تأشيرة للإسرائيليين حتى 90 يوماً. إسرائيل من الدول المعفاة من K-ETA حتى 31 ديسمبر 2026؛ بعد ذلك تحقق من تمديد الإعفاء أو قدّم طلب K-ETA (نحو 10,000 وون) قبل الرحلة بـ72 ساعة على الأقل.",
      "פטור מוויזה לישראלים עד 90 יום. ישראל היא אחת המדינות הפטורות מ-K-ETA עד 31 בדצמבר 2026; לאחר מכן בדקו אם הפטור הוארך, או הגישו בקשת K-ETA (כ-10,000 וון) לפחות 72 שעות לפני הטיסה."),
    rules: {
      il: { s: "free", stay: STAY90, note: KETA_FREE },
      us: { s: "free", stay: STAY90, note: KETA_FREE },
      gb: { s: "free", stay: STAY90, note: KETA_FREE },
      de: { s: "free", stay: STAY90, note: KETA_FREE },
      fr: { s: "free", stay: STAY90, note: KETA_FREE },
      tr: { s: "evisa", stay: STAY90, note: p("Visa-free, but a K-ETA is required before the flight.", "بدون تأشيرة، لكن يلزم K-ETA قبل الرحلة.", "פטור מוויזה, אבל נדרש K-ETA לפני הטיסה.") },
      ru: { s: "evisa", stay: p("Up to 60 days", "حتى 60 يوماً", "עד 60 יום"), note: p("Visa-free, but a K-ETA is required before the flight.", "بدون تأشيرة، لكن يلزم K-ETA قبل الرحلة.", "פטור מוויזה, אבל נדרש K-ETA לפני הטיסה.") },
      jo: { s: "visa" },
      eg: { s: "visa" },
    },
    il: {
      checked: CHECKED, level: "official",
      stay: p("Up to 90 days per visit (tourism, visiting, short business)", "حتى 90 يوماً في كل زيارة (سياحة، زيارة، أعمال قصيرة)", "עד 90 יום בכל ביקור (תיירות, ביקור, עסקים קצרים)"),
      passport: PASS_6M,
      docs: [DOC_PASSPORT, p("e-Arrival Card (free, online up to 3 days before landing)", "بطاقة الوصول الإلكترونية (مجانية، عبر الإنترنت حتى 3 أيام قبل الهبوط)", "כרטיס הגעה דיגיטלי (בחינם, באתר עד 3 ימים לפני הנחיתה)"), DOC_RETURN, DOC_HOTEL],
      processing: p("Nothing to apply for in advance until 31 Dec 2026. From 2027, if the exemption is not extended, a K-ETA usually takes up to 72 hours.", "لا حاجة لأي طلب مسبق حتى 31 ديسمبر 2026. ابتداءً من 2027، إن لم يُمدد الإعفاء، يستغرق K-ETA عادةً حتى 72 ساعة.", "אין צורך להגיש דבר מראש עד 31 בדצמבר 2026. מ-2027, אם הפטור לא יוארך, אישור K-ETA לוקח בדרך כלל עד 72 שעות."),
      restrictions: [
        p("Ignore unofficial K-ETA sites that charge extra fees: the only official site is k-eta.go.kr.", "تجاهل مواقع K-ETA غير الرسمية التي تفرض رسوماً إضافية: الموقع الرسمي الوحيد هو k-eta.go.kr.", "התעלמו מאתרי K-ETA לא רשמיים שגובים עמלות: האתר הרשמי היחיד הוא k-eta.go.kr."),
      ],
      sources: [
        { l: "Embassy of Israel in Seoul · K-ETA exemption", href: "https://embassies.gov.il/seoul/en/announcements/israelis-exempt-keta" },
        { l: "K-ETA (official)", href: "https://www.k-eta.go.kr/" },
        fcdo("south-korea/entry-requirements", "South Korea"),
      ],
    },
  },
  search: {
    airports: [
      { code: "GMP", city: SEL, name: p("Gimpo International", "مطار غيمبو الدولي", "נמל התעופה גימפו") },
      { code: "PUS", city: PUS, name: p("Gimhae International", "مطار غيمهاي الدولي", "נמל התעופה גימהה") },
      { code: "CJU", city: CJU, name: p("Jeju International", "مطار جيجو الدولي", "נמל התעופה ג׳ג׳ו") },
    ],
    cities: [p("Gyeongju", "غيونغجو", "גיונג׳ו")],
  },
};
