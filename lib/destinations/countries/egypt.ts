import { p } from "@/lib/i18n";
import type { Advisory, CountryEntry } from "../types";
import { CHECKED, PASS_6M, DOC_PASSPORT, DOC_HOTEL, DOC_INSURANCE, NSC, fcdo } from "./shared";

const CAI = p("Cairo", "القاهرة", "קהיר");
const SSH = p("Sharm el-Sheikh", "شرم الشيخ", "שארם א-שייח׳");
const HRG = p("Hurghada", "الغردقة", "הורגדה");
const LXR = p("Luxor", "الأقصر", "לוקסור");
const SINAI = p("Sinai", "سيناء", "סיני");

// Israel's National Security Council keeps its highest warning (level 4) for Egypt, Sinai included.
// recommend: false keeps it out of the trip finder; it stays listed for travellers who choose to go.
const advisory: Advisory = {
  level: "high", checked: CHECKED,
  t: p("Israeli travel warning: level 4", "تحذير سفر إسرائيلي: المستوى 4", "אזהרת מסע: רמה 4"),
  d: p("Israel's National Security Council has kept its highest travel warning (level 4) for Egypt, including Sinai, and advises Israelis not to travel there. Many still cross at Taba to the Sinai coast. Read the current warning before any plan, and travel with insurance that covers it.",
    "يُبقي مجلس الأمن القومي الإسرائيلي أعلى تحذير سفر (المستوى 4) لمصر، بما فيها سيناء، وينصح الإسرائيليين بعدم السفر إليها. ولا يزال كثيرون يعبرون من طابا إلى ساحل سيناء. اقرأ التحذير الحالي قبل أي خطة، وسافر بتأمين يغطي ذلك.",
    "המטה לביטחון לאומי שומר על אזהרת המסע הגבוהה ביותר (רמה 4) למצרים, כולל סיני, וממליץ לישראלים שלא לנסוע. רבים עדיין חוצים בטאבה לחוף סיני. קראו את האזהרה העדכנית לפני כל תכנון, וצאו עם ביטוח שמכסה זאת."),
  sources: [NSC, fcdo("egypt", "Egypt")],
};

export const egypt: CountryEntry = {
  iso: "eg",
  name: p("Egypt", "مصر", "מצרים"),
  dest: {
    k: "egypt", country: "eg", r: "africa", img: "dest/egypt", form: "Sinai, Egypt", tz: "UTC+2 / +3", zone: "Africa/Cairo",
    n: p("Egypt", "مصر", "מצרים"),
    c: p("Sinai · Cairo · Luxor · Hurghada", "سيناء · القاهرة · الأقصر · الغردقة", "סיני · קהיר · לוקסור · הורגדה"),
    b: p("Oct – Apr", "أكتوبر – أبريل", "אוק׳ – אפר׳"),
    d: p("Beach huts and coral reefs on the Sinai coast, the pyramids of Giza and the temples of Luxor along the Nile.",
      "أكواخ على الشاطئ وشعاب مرجانية على ساحل سيناء، وأهرامات الجيزة ومعابد الأقصر على ضفاف النيل.",
      "בקתות חוף ושוניות אלמוגים בחוף סיני, הפירמידות בגיזה והמקדשים של לוקסור לאורך הנילוס."),
    intro: p("The Sinai coast, from Taba to Nuweiba, Dahab and Sharm el-Sheikh, is a short drive from Eilat: simple beach camps, snorkelling and desert trips. Further south and west are Cairo's pyramids, Nile cruises from Luxor to Aswan, and the Red Sea resorts of Hurghada.",
      "ساحل سيناء، من طابا إلى نويبع ودهب وشرم الشيخ، على مسافة قصيرة بالسيارة من إيلات: مخيمات شاطئية بسيطة وغطس ورحلات صحراوية. وأبعد جنوباً وغرباً أهرامات القاهرة، ورحلات النيل من الأقصر إلى أسوان، ومنتجعات الغردقة على البحر الأحمر.",
      "חוף סיני, מטאבה דרך נואיבה ודהב ועד שארם א-שייח׳, נמצא במרחק נסיעה קצרה מאילת: קמפים פשוטים על החוף, שנורקלינג וטיולי מדבר. דרומה ומערבה יותר נמצאות הפירמידות של קהיר, שייט בנילוס מלוקסור לאסואן, ואתרי הנופש של הורגדה בים סוף."),
    cur: p("Egyptian pound (EGP)", "الجنيه المصري (EGP)", "לירה מצרית (EGP)"),
    cities: [SINAI, p("Dahab", "دهب", "דהב"), SSH, CAI, LXR, HRG],
    hotels: ["Mena House, Cairo", "Four Seasons Sharm el-Sheikh", "Sofitel Winter Palace Luxor", "Steigenberger Al Dau, Hurghada"],
    sights: [
      p("Pyramids of Giza & the Sphinx", "أهرامات الجيزة وأبو الهول", "הפירמידות בגיזה והספינקס"),
      p("Grand Egyptian Museum", "المتحف المصري الكبير", "המוזיאון המצרי הגדול"),
      p("Karnak & Valley of the Kings, Luxor", "الكرنك ووادي الملوك، الأقصر", "קרנק ועמק המלכים, לוקסור"),
      p("Blue Hole, Dahab", "الثقب الأزرق، دهب", "החור הכחול, דהב"),
      p("Ras Mohammed National Park", "محمية رأس محمد", "שמורת ראס מוחמד"),
      p("Mount Sinai & St Catherine's Monastery", "جبل موسى ودير سانت كاترين", "הר סיני ומנזר סנט קתרין"),
    ],
    airport: "Taba crossing (from Eilat) · Cairo (CAI) · Sharm el-Sheikh (SSH) · Hurghada (HRG) · Luxor (LXR)",
    airports: [{ code: "CAI", city: CAI }, { code: "SSH", city: SSH }, { code: "HRG", city: HRG }, { code: "LXR", city: LXR }],
    around: p("For Sinai, cross on foot at Taba and take a pre-booked taxi down the coast. Cairo has Uber and Careem; Luxor and Aswan are linked by Nile cruise or sleeper train.",
      "إلى سيناء، اعبر سيراً من معبر طابا واستقل سيارة أجرة محجوزة مسبقاً على طول الساحل. في القاهرة Uber وCareem؛ والأقصر وأسوان تربطهما رحلات النيل أو قطار النوم.",
      "לסיני חוצים ברגל במעבר טאבה וממשיכים במונית שהוזמנה מראש לאורך החוף. בקהיר יש Uber ו-Careem; לוקסור ואסואן מחוברות בשייט בנילוס או ברכבת לילה."),
    tip: p("The free Sinai stamp at Taba covers only the coast from Taba to Sharm el-Sheikh and St Catherine; going further needs a visa.", "ختم سيناء المجاني في طابا يغطي الساحل فقط من طابا إلى شرم الشيخ وسانت كاترين؛ والذهاب أبعد يحتاج تأشيرة.", "חותמת סיני החינמית בטאבה מכסה רק את החוף מטאבה עד שארם א-שייח׳ וסנט קתרין; מעבר לכך נדרשת ויזה."),
    tips: [
      p("Bring cash in US dollars for the border fees at Taba.", "احمل نقوداً بالدولار الأمريكي لرسوم الحدود في طابا.", "הביאו מזומן בדולרים לאגרות הגבול בטאבה."),
      p("June to August is extremely hot inland (40°C+); the Sinai coast is cooled by the sea breeze.", "الطقس حار جداً في الداخل من يونيو إلى أغسطس (أكثر من 40°م)؛ ونسيم البحر يلطّف ساحل سيناء.", "ביוני עד אוגוסט חם מאוד בפנים הארץ (מעל 40 מעלות); בחוף סיני בריזת הים מקלה."),
      p("Agree taxi and boat prices before you set off.", "اتفق على أسعار سيارات الأجرة والقوارب قبل الانطلاق.", "סכמו מחיר למונית ולסירה לפני היציאה."),
    ],
    advisory, flags: ["eg"], visa: "egypt", checked: CHECKED, isNew: true, recommend: false,
    travel: { direct: "no", hours: "—", airlines: [], via: "Taba land crossing (Eilat)", meal: "20–60", taxi: "10–30", transit: "1–2", hotel: "200–700",
      note: p("Most Israelis drive to Eilat and cross on foot at Taba; flights to Cairo and Sharm el-Sheikh change often, so we confirm current routes when quoting.", "يقود معظم الإسرائيليين إلى إيلات ويعبرون سيراً من طابا؛ الرحلات إلى القاهرة وشرم الشيخ تتغير كثيراً، لذا نؤكد المسارات الحالية عند التسعير.", "רוב הישראלים נוסעים לאילת וחוצים ברגל בטאבה; הטיסות לקהיר ולשארם משתנות לעיתים קרובות, ולכן אנחנו מאשרים את המסלולים העדכניים בהצעת המחיר.") },
    good: { plug: "C · F · 220V", adapter: false,
      lang: p("Arabic (English in tourist areas)", "العربية (الإنجليزية في المناطق السياحية)", "ערבית (אנגלית באזורי תיירות)"),
      tip: p("Tipping (baksheesh) is expected: 10% in restaurants, small notes for help", "البقشيش متوقع: 10% في المطاعم، ومبالغ صغيرة مقابل المساعدة", "טיפ (בקשיש) הוא נורמה: 10% במסעדות, שטרות קטנים על עזרה") },
    fit: { who: [2, 1, 2, 3, 3, 2], vibe: [3, 1, 3, 2, 1, 1], len: [3, 3, 2, 1], stay: [3, 3, 2, 1], minBudget: 0 },
    seasons: "bbbgllllgbbb",
  },
  visa: {
    k: "egypt", img: "dest/egypt", flag: "eg", form: "Sinai, Egypt", r: "africa",
    n: p("Egypt", "مصر", "מצרים"),
    links: [{ l: "Egypt e-Visa (official)", href: "https://visa2egypt.gov.eg/" }],
    extra: p("At the Taba crossing, Israelis get a free Sinai stamp for up to 14 days on the coast from Taba to Sharm el-Sheikh and St Catherine. For Cairo and the rest of Egypt, buy a 30-day visa on arrival at Taba (about $30 cash). Border fees are charged on both sides.",
      "في معبر طابا يحصل الإسرائيليون على ختم سيناء مجاناً لمدة تصل إلى 14 يوماً على الساحل من طابا إلى شرم الشيخ وسانت كاترين. وللقاهرة وباقي مصر، اشترِ تأشيرة لمدة 30 يوماً عند الوصول في طابا (نحو 30 دولاراً نقداً). تُفرض رسوم حدود على الجانبين.",
      "במעבר טאבה ישראלים מקבלים חותמת סיני בחינם עד 14 יום בחוף מטאבה עד שארם א-שייח׳ וסנט קתרין. לקהיר ולשאר מצרים קונים בטאבה ויזה ל-30 יום בהגעה (כ-30 דולר במזומן). אגרות גבול נגבות בשני הצדדים."),
    rules: {
      il: { s: "arrival", stay: p("Up to 14 days (Sinai coast)", "حتى 14 يوماً (ساحل سيناء)", "עד 14 יום (חוף סיני)"),
        note: p("Rest of Egypt: 30-day visa on arrival at Taba, about $30.", "باقي مصر: تأشيرة 30 يوماً عند الوصول في طابا، نحو 30 دولاراً.", "שאר מצרים: ויזה ל-30 יום בהגעה בטאבה, כ-30 דולר.") },
      eg: { s: "free" },
      us: { s: "voa", stay: p("30 days", "30 يوماً", "30 יום"), note: p("Or apply online for an e-Visa before you fly.", "أو قدّم طلب تأشيرة إلكترونية قبل السفر.", "או הגישו בקשה לוויזה אלקטרונית לפני הטיסה.") },
      gb: { s: "voa", stay: p("30 days", "30 يوماً", "30 יום"), note: p("Or apply online for an e-Visa before you fly.", "أو قدّم طلب تأشيرة إلكترونية قبل السفر.", "או הגישו בקשה לוויזה אלקטרונית לפני הטיסה.") },
      de: { s: "voa", stay: p("30 days", "30 يوماً", "30 יום"), note: p("Or apply online for an e-Visa before you fly.", "أو قدّم طلب تأشيرة إلكترونية قبل السفر.", "או הגישו בקשה לוויזה אלקטרונית לפני הטיסה.") },
      fr: { s: "voa", stay: p("30 days", "30 يوماً", "30 יום"), note: p("Or apply online for an e-Visa before you fly.", "أو قدّم طلب تأشيرة إلكترونية قبل السفر.", "או הגישו בקשה לוויזה אלקטרונית לפני הטיסה.") },
    },
    il: {
      checked: CHECKED, level: "secondary",
      stay: p("Sinai stamp: up to 14 days. Visa on arrival: 30 days.", "ختم سيناء: حتى 14 يوماً. التأشيرة عند الوصول: 30 يوماً.", "חותמת סיני: עד 14 יום. ויזה בהגעה: 30 יום."),
      passport: PASS_6M,
      docs: [DOC_PASSPORT, p("US dollars in cash for border fees and the visa", "دولارات أمريكية نقداً لرسوم الحدود والتأشيرة", "דולרים במזומן לאגרות הגבול ולוויזה"), DOC_HOTEL, DOC_INSURANCE],
      processing: p("Nothing to apply for in advance: the stamp or visa is issued at the crossing.", "لا حاجة لأي طلب مسبق: يُمنح الختم أو التأشيرة في المعبر.", "אין צורך להגיש דבר מראש: החותמת או הוויזה ניתנות במעבר."),
      fee: "$30 (visa on arrival) + border fees",
      restrictions: [
        p("The Sinai stamp does not allow travel to Cairo or other governorates.", "ختم سيناء لا يسمح بالسفر إلى القاهرة أو المحافظات الأخرى.", "חותמת סיני אינה מתירה נסיעה לקהיר או למחוזות אחרים."),
        p("Many travel insurers exclude countries under a level-4 warning: check your policy before you go.", "كثير من شركات التأمين تستثني الدول الخاضعة لتحذير من المستوى 4: تحقق من وثيقتك قبل السفر.", "חברות ביטוח רבות מחריגות מדינות באזהרת רמה 4: בדקו את הפוליסה לפני היציאה."),
      ],
      sources: [
        { l: "Israel Airports Authority · Taba (Menachem Begin) crossing", href: "https://www.iaa.gov.il/en/land-border-crossings/menachem-begin/i-travel/" },
        NSC,
        fcdo("egypt/entry-requirements", "Egypt"),
      ],
    },
  },
  search: {
    airports: [
      { code: "CAI", city: CAI, name: p("Cairo International", "مطار القاهرة الدولي", "נמל התעופה קהיר") },
      { code: "SSH", city: SSH, name: p("Sharm el-Sheikh International", "مطار شرم الشيخ الدولي", "נמל התעופה שארם א-שייח׳") },
      { code: "HRG", city: HRG, name: p("Hurghada International", "مطار الغردقة الدولي", "נמל התעופה הורגדה") },
      { code: "LXR", city: LXR, name: p("Luxor International", "مطار الأقصر الدولي", "נמל התעופה לוקסור") },
    ],
    cities: [SINAI, p("Dahab", "دهب", "דהב"), p("Nuweiba", "نويبع", "נואיבה"), p("Taba", "طابا", "טאבה"), p("Aswan", "أسوان", "אסואן")],
  },
};
