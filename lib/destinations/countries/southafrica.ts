import { p } from "@/lib/i18n";
import type { CountryEntry } from "../types";
import { CHECKED, DOC_PASSPORT, DOC_RETURN, DOC_HOTEL, fcdo } from "./shared";

const CPT = p("Cape Town", "كيب تاون", "קייפטאון");
const JNB = p("Johannesburg", "جوهانسبرغ", "יוהנסבורג");
const DUR = p("Durban", "ديربان", "דרבן");
const KRUGER = p("Kruger National Park", "منتزه كروغر الوطني", "פארק קרוגר");

const STAY90 = p("Up to 90 days", "حتى 90 يوماً", "עד 90 יום");

export const southafrica: CountryEntry = {
  iso: "za",
  name: p("South Africa", "جنوب أفريقيا", "דרום אפריקה"),
  dest: {
    k: "south-africa", country: "za", r: "africa", img: "dest/southafrica", form: "Cape Town, South Africa", tz: "UTC+2", zone: "Africa/Johannesburg",
    n: p("South Africa", "جنوب أفريقيا", "דרום אפריקה"),
    c: p("Cape Town · Kruger · Garden Route", "كيب تاون · كروغر · طريق الحدائق", "קייפטאון · קרוגר · דרך הגנים"),
    b: p("Oct – Apr (Cape) · May – Sep (safari)", "أكتوبر – أبريل (الكيب) · مايو – سبتمبر (سفاري)", "אוק׳ – אפר׳ (הכף) · מאי – ספט׳ (ספארי)"),
    d: p("Table Mountain and the beaches of Cape Town, wine country, the Garden Route road trip and Big Five safaris in Kruger.",
      "جبل الطاولة وشواطئ كيب تاون، ومزارع الكروم، ورحلة طريق الحدائق، وسفاري الخمسة الكبار في كروغر.",
      "הר השולחן והחופים של קייפטאון, ארץ היין, טיול דרך הגנים וספארי החמישייה הגדולה בקרוגר."),
    intro: p("One trip, two worlds: Cape Town's mountains, penguins and vineyards, then a private game lodge near Kruger for lions, elephants and leopards. The rand is weak, so luxury lodges and fine dining are good value.",
      "رحلة واحدة وعالمان: جبال كيب تاون وطيور البطريق ومزارع الكروم، ثم نُزل سفاري خاص قرب كروغر لمشاهدة الأسود والفيلة والفهود. الراند ضعيف، لذا النُزل الفاخرة والمطاعم الراقية بأسعار جيدة.",
      "טיול אחד, שני עולמות: ההרים, הפינגווינים והכרמים של קייפטאון, ואז לודג׳ ספארי פרטי ליד קרוגר לאריות, פילים ונמרים. הראנד חלש, אז לודג׳ים יוקרתיים ומסעדות טובות משתלמים."),
    cur: p("South African rand (ZAR)", "الراند الجنوب أفريقي (ZAR)", "ראנד דרום אפריקני (ZAR)"),
    cities: [CPT, JNB, KRUGER, p("Stellenbosch", "ستيلينبوش", "סטלנבוש"), DUR],
    hotels: ["One&Only Cape Town", "The Silo Hotel", "Ellerman House", "Singita Kruger National Park", "Sabi Sabi Private Game Reserve"],
    sights: [
      p("Table Mountain cable car", "تلفريك جبل الطاولة", "הרכבל להר השולחן"),
      p("Cape of Good Hope & Chapman's Peak", "رأس الرجاء الصالح وطريق تشابمان", "כף התקווה הטובה וצ׳פמנ׳ס פיק"),
      p("Boulders Beach penguins", "طيور البطريق في شاطئ بولدرز", "הפינגווינים בחוף בולדרס"),
      p("Stellenbosch & Franschhoek wine farms", "مزارع الكروم في ستيلينبوش وفرانشهوك", "חוות היין בסטלנבוש ופרנשהוק"),
      p("Big Five safari, Kruger", "سفاري الخمسة الكبار، كروغر", "ספארי החמישייה הגדולה, קרוגר"),
      p("Garden Route road trip", "رحلة طريق الحدائق بالسيارة", "טיול דרך הגנים ברכב"),
    ],
    airport: "Johannesburg (JNB) · Cape Town (CPT) · Durban (DUR) · Kruger Mpumalanga (MQP)",
    airports: [{ code: "JNB", city: JNB }, { code: "CPT", city: CPT }, { code: "DUR", city: DUR }],
    around: p("Fly between Cape Town, Johannesburg and Kruger; rent a car for the Cape Peninsula and the Garden Route (they drive on the left). Use Uber in the cities.",
      "سافر جواً بين كيب تاون وجوهانسبرغ وكروغر؛ واستأجر سيارة لشبه جزيرة الكيب وطريق الحدائق (القيادة على اليسار). استخدم Uber في المدن.",
      "טסים בין קייפטאון, יוהנסבורג וקרוגר; שוכרים רכב לחצי האי של הכף ולדרך הגנים (נוהגים בצד שמאל). בערים משתמשים ב-Uber."),
    tip: p("Book safari lodges early for July–October, the dry season when animals gather at the waterholes.", "احجز نُزل السفاري مبكراً ليوليو–أكتوبر، موسم الجفاف حين تتجمع الحيوانات عند موارد المياه.", "הזמינו לודג׳ים לספארי מוקדם ליולי–אוקטובר, העונה היבשה שבה החיות מתקבצות ליד מקווי המים."),
    tips: [
      p("Stay alert in the cities: use Uber at night and don't leave valuables in the car.", "كن يقظاً في المدن: استخدم Uber ليلاً ولا تترك أغراضاً ثمينة في السيارة.", "היו ערניים בערים: השתמשו ב-Uber בלילה ואל תשאירו חפצי ערך ברכב."),
      p("Cape Town and Johannesburg have Jewish communities with kosher restaurants and shops.", "في كيب تاون وجوهانسبرغ جاليات يهودية فيها مطاعم ومتاجر كوشير.", "בקייפטאון וביוהנסבורג יש קהילות יהודיות עם מסעדות וחנויות כשרות."),
      p("Children under 18 should carry a full birth certificate in English.", "يُنصح بأن يحمل الأطفال دون 18 عاماً شهادة ميلاد كاملة بالإنجليزية.", "מומלץ שילדים מתחת לגיל 18 יחזיקו תעודת לידה מלאה באנגלית."),
    ],
    flags: ["za"], visa: "south-africa", checked: CHECKED, isNew: true,
    travel: { direct: "no", hours: "12–15", airlines: [], via: "ADD / IST / DXB / AUH", meal: "50–110", taxi: "25–60", hotel: "450–1,100",
      note: p("El Al's direct Tel Aviv–Johannesburg flights have stopped; the quickest connection is usually via Addis Ababa with Ethiopian Airlines.", "توقفت رحلات العال المباشرة تل أبيب–جوهانسبرغ؛ وأسرع رحلة متصلة عادةً عبر أديس أبابا مع الخطوط الإثيوبية.", "הטיסות הישירות של אל על לתל אביב–יוהנסבורג הופסקו; הקונקשן המהיר ביותר הוא בדרך כלל דרך אדיס אבבה עם אתיופיאן.") },
    good: { plug: "M · N · C · 230V", adapter: true,
      lang: p("English widely spoken (11 official languages)", "الإنجليزية منتشرة (11 لغة رسمية)", "אנגלית מדוברת בכל מקום (11 שפות רשמיות)"),
      tip: p("10–15% in restaurants; tip car guards and petrol attendants a few rand", "10–15% في المطاعم؛ وبضعة راندات لحراس السيارات وعمال محطات الوقود", "10–15% במסעדות; כמה ראנד לשומרי חניה ולמתדלקים") },
    fit: { who: [3, 3, 2, 3, 2, 3], vibe: [2, 2, 1, 3, 3, 1], len: [0, 1, 3, 3], stay: [1, 3, 3, 3], minBudget: 2 },
    seasons: "bbbgggggggbb",
  },
  visa: {
    k: "south-africa", img: "dest/southafrica", flag: "za", form: "Cape Town, South Africa", r: "africa",
    n: p("South Africa", "جنوب أفريقيا", "דרום אפריקה"),
    links: [{ l: "Department of Home Affairs", href: "https://www.dha.gov.za/index.php/immigration-services/exempt-countries" }],
    extra: p("Visa-free for Israeli passport holders for up to 90 days. Your passport needs at least two blank pages.",
      "بدون تأشيرة لحاملي الجواز الإسرائيلي حتى 90 يوماً. يجب أن يحتوي جوازك على صفحتين فارغتين على الأقل.",
      "פטור מוויזה לבעלי דרכון ישראלי עד 90 יום. בדרכון צריכים להיות לפחות שני עמודים ריקים."),
    rules: {
      il: { s: "free", stay: STAY90 },
      us: { s: "free", stay: STAY90 }, gb: { s: "free", stay: STAY90 }, de: { s: "free", stay: STAY90 }, fr: { s: "free", stay: STAY90 },
      ru: { s: "free", stay: STAY90 },
    },
    il: {
      checked: CHECKED, level: "secondary",
      stay: p("Up to 90 days per visit", "حتى 90 يوماً في كل زيارة", "עד 90 יום בכל ביקור"),
      passport: p("Valid at least 30 days after you leave, with at least two blank pages.", "صالح لمدة 30 يوماً على الأقل بعد المغادرة، مع صفحتين فارغتين على الأقل.", "בתוקף לפחות 30 יום אחרי היציאה, עם לפחות שני עמודים ריקים."),
      docs: [DOC_PASSPORT, DOC_RETURN, DOC_HOTEL],
      processing: p("Nothing to apply for in advance.", "لا حاجة لأي طلب مسبق.", "אין צורך להגיש דבר מראש."),
      restrictions: [
        p("Arriving from a yellow-fever country (e.g. via Ethiopia or Kenya with a long stop) may require a vaccination certificate.", "القادمون من دولة فيها الحمى الصفراء (مثلاً عبر إثيوبيا أو كينيا مع توقف طويل) قد يحتاجون شهادة تطعيم.", "מי שמגיע ממדינה עם קדחת צהובה (למשל דרך אתיופיה או קניה עם עצירה ארוכה) עשוי להידרש לתעודת חיסון."),
      ],
      sources: [
        { l: "South Africa Home Affairs · Exempt countries", href: "https://www.dha.gov.za/index.php/immigration-services/exempt-countries" },
        fcdo("south-africa/entry-requirements", "South Africa"),
      ],
    },
  },
  search: {
    airports: [
      { code: "JNB", city: JNB, name: p("O. R. Tambo International", "مطار أو. آر. تامبو الدولي", "נמל התעופה או. אר. טמבו") },
      { code: "CPT", city: CPT, name: p("Cape Town International", "مطار كيب تاون الدولي", "נמל התעופה קייפטאון") },
      { code: "DUR", city: DUR, name: p("King Shaka International", "مطار الملك شاكا الدولي", "נמל התעופה קינג שאקה") },
    ],
    cities: [KRUGER, p("Stellenbosch", "ستيلينبوش", "סטלנבוש"), p("Garden Route", "طريق الحدائق", "דרך הגנים")],
  },
};
