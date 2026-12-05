import { p } from "@/lib/i18n";
import type { CountryEntry } from "../types";
import { CHECKED, DOC_PASSPORT, DOC_RETURN, DOC_HOTEL } from "./shared";

const LON = p("London", "لندن", "לונדון");

// The UK already had a visa-check entry ("uk") and a Jewish-travel city ("london"); this file links them
// to the new destination card and adds the detailed rules for Israeli passports.
export const uk: CountryEntry = {
  iso: "gb",
  name: p("United Kingdom", "المملكة المتحدة", "בריטניה"),
  dest: {
    k: "uk", country: "gb", r: "europe", img: "dest/uk", form: "London, United Kingdom", tz: "UTC+0", zone: "Europe/London",
    n: p("London & Britain", "لندن وبريطانيا", "לונדון ובריטניה"),
    c: p("London · Edinburgh · Manchester", "لندن · إدنبرة · مانشستر", "לונדון · אדינבורו · מנצ׳סטר"),
    b: p("May – Sep · Dec", "مايو – سبتمبر · ديسمبر", "מאי – ספט׳ · דצמ׳"),
    d: p("Royal palaces, free world-class museums, West End musicals and Scotland's castles a train ride away.",
      "قصور ملكية ومتاحف عالمية مجانية وعروض موسيقية في ويست إند، وقلاع اسكتلندا على بُعد رحلة قطار.",
      "ארמונות מלכותיים, מוזיאונים מהשורה הראשונה בחינם, מחזות זמר בווסט אנד והטירות של סקוטלנד במרחק נסיעת רכבת."),
    intro: p("London mixes royal history with markets, parks and the best theatre in Europe. Most big museums are free. Edinburgh is about 4.5 hours away by train.",
      "تجمع لندن بين التاريخ الملكي والأسواق والحدائق وأفضل المسارح في أوروبا. معظم المتاحف الكبرى مجانية. وإدنبرة على بعد نحو 4.5 ساعات بالقطار.",
      "לונדון משלבת היסטוריה מלכותית עם שווקים, פארקים והתיאטרון הטוב באירופה. רוב המוזיאונים הגדולים בחינם. אדינבורו נמצאת כ-4.5 שעות ברכבת."),
    cur: p("Pound sterling (GBP)", "الجنيه الإسترليني (GBP)", "לירה שטרלינג (GBP)"),
    cities: [LON, p("Edinburgh", "إدنبرة", "אדינבורו"), p("Manchester", "مانشستر", "מנצ׳סטר"), p("Oxford", "أكسفورد", "אוקספורד"), p("Bath", "باث", "באת׳")],
    hotels: ["The Savoy", "Claridge's", "The Ritz London", "The Langham, London", "Rosewood London"],
    sights: [
      p("Tower of London & Tower Bridge", "برج لندن وجسر البرج", "מצודת לונדון וגשר המצודה"),
      p("Buckingham Palace & the Changing of the Guard", "قصر باكنغهام وتبديل الحرس", "ארמון בקינגהאם וטקס החלפת המשמר"),
      p("British Museum & National Gallery (free)", "المتحف البريطاني والمعرض الوطني (مجاناً)", "המוזיאון הבריטי והגלריה הלאומית (בחינם)"),
      p("A West End musical", "عرض موسيقي في ويست إند", "מחזמר בווסט אנד"),
      p("Borough Market & the South Bank", "سوق بورو والضفة الجنوبية", "שוק בורו והגדה הדרומית"),
      p("Day trip to Oxford or Windsor Castle", "رحلة يومية إلى أكسفورد أو قلعة وندسور", "טיול יום לאוקספורד או לטירת וינדזור"),
    ],
    airport: "Heathrow (LHR) · Gatwick (LGW) · Luton (LTN) · Stansted (STN)",
    airports: [{ code: "LHR", city: LON }, { code: "LGW", city: LON }, { code: "LTN", city: LON }, { code: "STN", city: LON }],
    around: p("The Underground, buses and the Elizabeth line: tap in with a contactless card or phone (daily fare caps apply). Fast trains to Edinburgh, Oxford and Bath.",
      "المترو والحافلات وخط إليزابيث: ادفع بلمس البطاقة أو الهاتف (مع سقف يومي للأجرة). قطارات سريعة إلى إدنبرة وأكسفورد وباث.",
      "הרכבת התחתית, אוטובוסים וקו אליזבת: מצמידים כרטיס אשראי או טלפון (יש תקרת תשלום יומית). רכבות מהירות לאדינבורו, אוקספורד ובאת׳."),
    tip: p("The UK needs its own ETA, separate from Schengen: apply before you book flights.", "تحتاج بريطانيا تصريح ETA خاصاً بها منفصلاً عن شنغن: قدّم الطلب قبل حجز الرحلات.", "בריטניה דורשת ETA משלה, נפרד משנגן: הגישו בקשה לפני שמזמינים טיסות."),
    tips: [
      p("Cars drive on the left: look right before crossing.", "القيادة على اليسار: انظر يميناً قبل العبور.", "נוהגים בצד שמאל: הסתכלו ימינה לפני חציית כביש."),
      p("Pay with one card for the whole day on the Tube to get the daily cap.", "ادفع بالبطاقة نفسها طوال اليوم في المترو لتستفيد من السقف اليومي.", "שלמו באותו כרטיס כל היום ברכבת התחתית כדי ליהנות מהתקרה היומית."),
    ],
    flags: ["gb"], popular: true, jewish: ["london"], visa: "uk", checked: CHECKED, isNew: true,
    travel: { direct: "yes", hours: "5–5.5", airlines: ["El Al"], meal: "90–160", taxi: "70–140", transit: "12–20", hotel: "900–1,800" },
    good: { plug: "G · 230V", adapter: true, lang: p("English", "الإنجليزية", "אנגלית"),
      tip: p("Often a 12.5% service charge on the bill; otherwise ~10%", "غالباً رسوم خدمة 12.5% على الفاتورة؛ وإلا فنحو 10%", "לרוב דמי שירות 12.5% בחשבון; אחרת כ-10%") },
    fit: { who: [3, 2, 3, 3, 3, 3], vibe: [0, 3, 3, 1, 3, 3], len: [3, 3, 2, 1], stay: [1, 2, 3, 1], minBudget: 2 },
    seasons: "lllgbbbbbglg",
  },
  visaPatch: {
    r: "europe", img: "dest/uk", form: "London, United Kingdom",
    il: {
      checked: CHECKED, level: "official",
      auth: p("UK ETA (electronic travel authorisation), valid 2 years or until the passport expires", "تصريح السفر الإلكتروني البريطاني ETA، صالح لسنتين أو حتى انتهاء الجواز", "ETA בריטי (אישור נסיעה אלקטרוני), בתוקף לשנתיים או עד שתוקף הדרכון פג"),
      stay: p("Up to 6 months per visit", "حتى 6 أشهر في كل زيارة", "עד 6 חודשים בכל ביקור"),
      passport: p("The passport you used for the ETA, valid for the whole stay.", "الجواز الذي قدّمت به طلب ETA، صالحاً طوال الإقامة.", "הדרכון שאיתו הוגשה בקשת ה-ETA, בתוקף לכל תקופת השהייה."),
      docs: [DOC_PASSPORT, p("Approved ETA (linked to the passport digitally)", "تصريح ETA موافق عليه (مرتبط بالجواز رقمياً)", "ETA מאושר (מקושר לדרכון דיגיטלית)"), DOC_RETURN, DOC_HOTEL],
      processing: p("Usually within a day; can take up to 3 working days.", "عادةً خلال يوم واحد؛ وقد يستغرق حتى 3 أيام عمل.", "בדרך כלל תוך יום; עשוי לקחת עד 3 ימי עבודה."),
      fee: "£20",
      restrictions: [
        p("An ETA is not a visa: no work, and the border officer still decides on entry.", "تصريح ETA ليس تأشيرة: لا عمل، وضابط الحدود هو من يقرر الدخول.", "ETA אינו ויזה: אסור לעבוד, וקצין הגבולות הוא שמחליט על הכניסה."),
      ],
      sources: [{ l: "GOV.UK · ETA", href: "https://www.gov.uk/guidance/apply-for-an-electronic-travel-authorisation-eta" }, { l: "GOV.UK · Apply", href: "https://www.gov.uk/eta/apply" }],
    },
  },
  search: {
    airports: [
      { code: "LGW", city: LON, name: p("Gatwick Airport", "مطار غاتويك", "נמל התעופה גטוויק") },
      { code: "LTN", city: LON, name: p("Luton Airport", "مطار لوتون", "נמל התעופה לוטון") },
      { code: "STN", city: LON, name: p("Stansted Airport", "مطار ستانستد", "נמל התעופה סטנסטד") },
      { code: "EDI", city: p("Edinburgh", "إدنبرة", "אדינבורו"), name: p("Edinburgh Airport", "مطار إدنبرة", "נמל התעופה אדינבורו") },
      { code: "MAN", city: p("Manchester", "مانشستر", "מנצ׳סטר"), name: p("Manchester Airport", "مطار مانشستر", "נמל התעופה מנצ׳סטר") },
    ],
    cities: [p("Oxford", "أكسفورد", "אוקספורד"), p("Bath", "باث", "באת׳"), p("Windsor", "وندسور", "וינדזור")],
  },
};
