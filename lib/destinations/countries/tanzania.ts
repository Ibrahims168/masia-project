import { p } from "@/lib/i18n";
import type { CountryEntry } from "../types";
import { CHECKED, PASS_6M, DOC_PASSPORT, DOC_RETURN, DOC_HOTEL, fcdo } from "./shared";

const ZNZ = p("Zanzibar", "زنجبار", "זנזיבר");
const JRO = p("Kilimanjaro", "كليمنجارو", "קילימנג׳רו");
const DAR = p("Dar es Salaam", "دار السلام", "דאר א-סלאם");
const ARK = p("Arusha", "أروشا", "ארושה");

const EVISA = p("Apply online for an e-Visa before you fly; visa on arrival is also possible.", "قدّم طلب تأشيرة إلكترونية قبل السفر؛ والتأشيرة عند الوصول ممكنة أيضاً.", "הגישו בקשה לוויזה אלקטרונית לפני הטיסה; אפשר גם ויזה בהגעה.");
const STAY90 = p("Up to 90 days", "حتى 90 يوماً", "עד 90 יום");

export const tanzania: CountryEntry = {
  iso: "tz",
  name: p("Tanzania", "تنزانيا", "טנזניה"),
  dest: {
    k: "zanzibar", country: "tz", r: "africa", img: "dest/zanzibar", form: "Zanzibar, Tanzania", tz: "UTC+3", zone: "Africa/Dar_es_Salaam",
    n: p("Zanzibar & Tanzania", "زنجبار وتنزانيا", "זנזיבר וטנזניה"),
    c: p("Zanzibar · Serengeti · Ngorongoro", "زنجبار · سيرينغيتي · نغورونغورو", "זנזיבר · סרנגטי · נגורונגורו"),
    b: p("Jun – Oct · Dec – Feb", "يونيو – أكتوبر · ديسمبر – فبراير", "יוני – אוק׳ · דצמ׳ – פבר׳"),
    d: p("White-sand beaches and turquoise water in Zanzibar, the spice-scented lanes of Stone Town, and a safari in the Serengeti.",
      "شواطئ رملية بيضاء ومياه فيروزية في زنجبار، وأزقة ستون تاون بعبق التوابل، وسفاري في سيرينغيتي.",
      "חופים לבנים ומים בצבע טורקיז בזנזיבר, הסמטאות הריחניות של סטון טאון, וספארי בסרנגטי."),
    intro: p("Zanzibar is one of the most popular beach escapes from Israel, with direct charter flights in season. Combine a few days of safari in the Serengeti and Ngorongoro Crater with a week on the beaches of Nungwi, Kendwa or Paje.",
      "زنجبار من أكثر وجهات الشواطئ شعبية من إسرائيل، مع رحلات طيران عارض مباشرة في الموسم. اجمع بين أيام من السفاري في سيرينغيتي وفوهة نغورونغورو وأسبوع على شواطئ نونغوي أو كيندوا أو باجي.",
      "זנזיבר היא אחת מחופשות החוף הפופולריות ביותר מישראל, עם טיסות צ׳רטר ישירות בעונה. שלבו כמה ימי ספארי בסרנגטי ובמכתש נגורונגורו עם שבוע בחופים של נונגווי, קנדווה או פאג׳ה."),
    cur: p("Tanzanian shilling (TZS); US dollars widely accepted", "الشلن التنزاني (TZS)؛ والدولار الأمريكي مقبول على نطاق واسع", "שילינג טנזני (TZS); דולרים מתקבלים כמעט בכל מקום"),
    cities: [ZNZ, p("Stone Town", "ستون تاون", "סטון טאון"), p("Nungwi", "نونغوي", "נונגווי"), ARK, p("Serengeti", "سيرينغيتي", "סרנגטי")],
    hotels: ["Zuri Zanzibar", "Park Hyatt Zanzibar", "The Residence Zanzibar", "Four Seasons Safari Lodge Serengeti", "Gran Meliá Arusha"],
    sights: [
      p("Nungwi & Kendwa beaches", "شاطئا نونغوي وكيندوا", "החופים נונגווי וקנדווה"),
      p("Stone Town (UNESCO)", "ستون تاون (يونسكو)", "סטון טאון (אונסק״ו)"),
      p("Prison Island & its giant tortoises", "جزيرة السجن وسلاحفها العملاقة", "אי הכלא והצבים הענקיים"),
      p("Mnemba Atoll snorkelling", "الغطس في جزيرة منيمبا المرجانية", "שנורקלינג באטול מנמבה"),
      p("Serengeti National Park", "منتزه سيرينغيتي الوطني", "הפארק הלאומי סרנגטי"),
      p("Ngorongoro Crater", "فوهة نغورونغورو", "מכתש נגורונגורו"),
    ],
    airport: "Zanzibar (ZNZ) · Kilimanjaro (JRO) · Dar es Salaam (DAR)",
    airports: [{ code: "ZNZ", city: ZNZ }, { code: "JRO", city: JRO }, { code: "DAR", city: DAR }],
    around: p("On Zanzibar, pre-booked taxis or private drivers; small planes link the island with Arusha and the safari parks, where you travel in a 4×4 with a guide.",
      "في زنجبار سيارات أجرة محجوزة مسبقاً أو سائقون خاصون؛ وطائرات صغيرة تربط الجزيرة بأروشا ومنتزهات السفاري، حيث تتنقل بسيارة دفع رباعي مع مرشد.",
      "בזנזיבר נוסעים במוניות שהוזמנו מראש או עם נהג פרטי; מטוסים קטנים מחברים את האי לארושה ולפארקי הספארי, שם נוסעים בג׳יפ 4×4 עם מדריך."),
    tip: p("Every visitor to Zanzibar must buy the official Zanzibar inbound travel insurance (about $44) online before arrival, even with other insurance.", "يجب على كل زائر لزنجبار شراء تأمين السفر الرسمي لزنجبار (نحو 44 دولاراً) عبر الإنترنت قبل الوصول، حتى مع وجود تأمين آخر.", "כל מבקר בזנזיבר חייב לרכוש באתר את ביטוח הנסיעות הרשמי של זנזיבר (כ-44 דולר) לפני ההגעה, גם אם יש לו ביטוח אחר."),
    tips: [
      p("April and May are the long rains: many beach hotels close.", "أبريل ومايو موسم الأمطار الطويلة: تُغلق فنادق شاطئية كثيرة.", "אפריל ומאי הם עונת הגשמים הארוכה: הרבה מלונות חוף נסגרים."),
      p("The tide on the east coast (Paje, Jambiani) goes far out; Nungwi and Kendwa in the north are best for swimming at any hour.", "المد والجزر على الساحل الشرقي (باجي، جامبياني) ينحسر بعيداً؛ ونونغوي وكيندوا في الشمال الأفضل للسباحة في أي وقت.", "בחוף המזרחי (פאג׳ה, ג׳מביאני) הגאות והשפל חזקים והמים נסוגים רחוק; נונגווי וקנדווה בצפון הכי טובים לשחייה בכל שעה."),
      p("Zanzibar is conservative: cover shoulders and knees in Stone Town and villages.", "زنجبار محافظة: غطِّ الكتفين والركبتين في ستون تاون والقرى.", "זנזיבר שמרנית: כסו כתפיים וברכיים בסטון טאון ובכפרים."),
    ],
    flags: ["tz"], visa: "tanzania", checked: CHECKED, isNew: true,
    travel: { direct: "seasonal", hours: "5.5–6", airlines: ["Israir", "Arkia"], meal: "40–100", taxi: "40–110", hotel: "450–1,400",
      note: p("Direct charter flights from Tel Aviv to Zanzibar run mainly in the winter season; the rest of the year, fly via Addis Ababa, Dubai or Istanbul.", "تعمل رحلات الطيران العارض المباشرة من تل أبيب إلى زنجبار أساساً في موسم الشتاء؛ وفي باقي السنة عبر أديس أبابا أو دبي أو إسطنبول.", "טיסות צ׳רטר ישירות מתל אביב לזנזיבר פועלות בעיקר בעונת החורף; בשאר השנה טסים דרך אדיס אבבה, דובאי או איסטנבול.") },
    good: { plug: "D · G · 230V", adapter: true,
      lang: p("Swahili and English", "السواحيلية والإنجليزية", "סוואהילית ואנגלית"),
      tip: p("10% in restaurants; safari guides about $15–20 a day per group", "10% في المطاعم؛ ولمرشدي السفاري نحو 15–20 دولاراً يومياً لكل مجموعة", "10% במסעדות; למדריכי ספארי כ-15–20 דולר ליום לקבוצה") },
    fit: { who: [3, 3, 2, 3, 2, 2], vibe: [3, 0, 1, 3, 2, 1], len: [1, 3, 3, 2], stay: [1, 3, 3, 3], minBudget: 1 },
    seasons: "bbgllgbbbbgb",
  },
  visa: {
    k: "tanzania", img: "dest/zanzibar", flag: "tz", form: "Zanzibar, Tanzania", r: "africa",
    n: p("Tanzania & Zanzibar", "تنزانيا وزنجبار", "טנזניה וזנזיבר"),
    links: [
      { l: "Tanzania e-Visa (official)", href: "https://visa.immigration.go.tz/" },
      { l: "Zanzibar inbound insurance (official)", href: "https://visitzanzibar.go.tz/" },
    ],
    extra: p("Israelis need a visa: apply online for the official e-Visa before you fly (recommended) or buy it on arrival. Zanzibar also requires its own official inbound travel insurance (about $44 per adult), bought online before arrival.",
      "يحتاج الإسرائيليون إلى تأشيرة: قدّم طلب التأشيرة الإلكترونية الرسمية قبل السفر (موصى به) أو اشترِها عند الوصول. وتشترط زنجبار أيضاً تأمين السفر الرسمي الخاص بها (نحو 44 دولاراً للبالغ)، يُشترى عبر الإنترنت قبل الوصول.",
      "ישראלים צריכים ויזה: הגישו בקשה לוויזה האלקטרונית הרשמית לפני הטיסה (מומלץ), או קנו אותה בהגעה. בזנזיבר נדרש גם ביטוח הנסיעות הרשמי שלה (כ-44 דולר למבוגר), שנרכש באתר לפני ההגעה."),
    rules: {
      il: { s: "voa", stay: STAY90, note: EVISA },
      us: { s: "voa", stay: STAY90, note: EVISA },
      gb: { s: "voa", stay: STAY90, note: EVISA },
      de: { s: "voa", stay: STAY90, note: EVISA },
      fr: { s: "voa", stay: STAY90, note: EVISA },
    },
    il: {
      checked: CHECKED, level: "secondary",
      auth: p("Tanzania tourist visa (e-Visa or on arrival)", "تأشيرة سياحية لتنزانيا (إلكترونية أو عند الوصول)", "ויזת תייר לטנזניה (אלקטרונית או בהגעה)"),
      stay: p("Up to 90 days", "حتى 90 يوماً", "עד 90 יום"),
      passport: PASS_6M,
      docs: [DOC_PASSPORT, p("Tanzania visa or e-Visa approval", "تأشيرة تنزانيا أو موافقة التأشيرة الإلكترونية", "ויזה לטנזניה או אישור ויזה אלקטרונית"), p("Zanzibar inbound insurance certificate", "شهادة تأمين زنجبار", "אישור ביטוח זנזיבר"), DOC_RETURN, DOC_HOTEL],
      processing: p("Apply for the e-Visa at least 2–3 weeks before the flight; approval can be slow.", "قدّم طلب التأشيرة الإلكترونية قبل الرحلة بأسبوعين إلى ثلاثة على الأقل؛ قد تتأخر الموافقة.", "הגישו בקשה לוויזה האלקטרונית לפחות 2–3 שבועות לפני הטיסה; האישור עלול להתעכב."),
      restrictions: [
        p("Fees change often and unofficial sites charge extra: use only the official portals linked here.", "الرسوم تتغير كثيراً والمواقع غير الرسمية تفرض رسوماً إضافية: استخدم فقط البوابات الرسمية المرفقة.", "האגרות משתנות לעיתים קרובות ואתרים לא רשמיים גובים עמלות: השתמשו רק באתרים הרשמיים המקושרים כאן."),
        p("A yellow-fever certificate is required if you arrive from or via a yellow-fever country (e.g. a long layover in Ethiopia or Kenya).", "يلزم تطعيم الحمى الصفراء إذا وصلت من دولة فيها الحمى الصفراء أو عبرها (مثل توقف طويل في إثيوبيا أو كينيا).", "נדרש אישור חיסון לקדחת צהובה אם מגיעים ממדינה עם קדחת צהובה או דרכה (למשל עצירה ארוכה באתיופיה או בקניה)."),
      ],
      sources: [
        { l: "Tanzania Immigration · e-Visa", href: "https://visa.immigration.go.tz/" },
        { l: "Embassy of Tanzania in Israel · Visa fees", href: "https://www.il.tzembassy.go.tz/services/visa-fee" },
        fcdo("tanzania/entry-requirements", "Tanzania"),
      ],
    },
  },
  search: {
    airports: [
      { code: "ZNZ", city: ZNZ, name: p("Abeid Amani Karume International", "مطار عبيد أماني كرومي الدولي", "נמל התעופה זנזיבר") },
      { code: "JRO", city: JRO, name: p("Kilimanjaro International", "مطار كليمنجارو الدولي", "נמל התעופה קילימנג׳רו") },
      { code: "DAR", city: DAR, name: p("Julius Nyerere International", "مطار جوليوس نيريري الدولي", "נמל התעופה דאר א-סלאם") },
    ],
    cities: [p("Stone Town", "ستون تاون", "סטון טאון"), p("Nungwi", "نونغوي", "נונגווי"), p("Paje", "باجي", "פאג׳ה"), ARK, p("Serengeti", "سيرينغيتي", "סרנגטי")],
  },
};
