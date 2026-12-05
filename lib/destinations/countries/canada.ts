import { p } from "@/lib/i18n";
import type { CountryEntry } from "../types";
import { CHECKED, DOC_PASSPORT, DOC_RETURN, DOC_HOTEL, fcdo } from "./shared";

const YYZ = p("Toronto", "تورونتو", "טורונטו");
const YUL = p("Montreal", "مونتريال", "מונטריאול");
const YVR = p("Vancouver", "فانكوفر", "ונקובר");
const YYC = p("Calgary", "كالغاري", "קלגרי");

const STAY6M = p("Up to 6 months", "حتى 6 أشهر", "עד 6 חודשים");
const ETA = p("Apply for an eTA online before you fly (CAD 7).", "قدّم طلب eTA عبر الإنترنت قبل السفر (7 دولارات كندية).", "הגישו בקשת eTA באתר לפני הטיסה (7 דולר קנדי).");

export const canada: CountryEntry = {
  iso: "ca",
  name: p("Canada", "كندا", "קנדה"),
  dest: {
    k: "canada", country: "ca", r: "north-america", img: "dest/canada", form: "Toronto, Canada", tz: "UTC−5 / −8", zone: "America/Toronto",
    n: p("Canada", "كندا", "קנדה"),
    c: p("Toronto · Montreal · Vancouver · Banff", "تورونتو · مونتريال · فانكوفر · بانف", "טורונטו · מונטריאול · ונקובר · באנף"),
    b: p("Jun – Sep · Dec – Mar for ski", "يونيو – سبتمبر · ديسمبر – مارس للتزلج", "יוני – ספט׳ · דצמ׳ – מרץ לסקי"),
    d: p("Big friendly cities, Niagara Falls and the turquoise lakes of the Rocky Mountains, with a nonstop flight from Tel Aviv to Toronto.",
      "مدن كبيرة وودودة، وشلالات نياجرا، وبحيرات جبال روكي الفيروزية، مع رحلة مباشرة من تل أبيب إلى تورونتو.",
      "ערים גדולות ומסבירות פנים, מפלי הניאגרה והאגמים בצבע טורקיז של הרי הרוקי, עם טיסה ישירה מתל אביב לטורונטו."),
    intro: p("Pair Toronto and Niagara with French-speaking Montreal and Quebec City, or fly west for Vancouver and the national parks of Banff and Jasper. Toronto and Montreal also have large Jewish communities with plenty of kosher food.",
      "اجمع بين تورونتو ونياجرا ومونتريال وكيبيك الناطقتين بالفرنسية، أو طِر غرباً إلى فانكوفر والمتنزهات الوطنية في بانف وجاسبر. وفي تورونتو ومونتريال جاليات يهودية كبيرة وطعام كوشير وفير.",
      "שלבו את טורונטו והניאגרה עם מונטריאול וקוויבק דוברות הצרפתית, או טוסו מערבה לוונקובר ולפארקים הלאומיים באנף וג׳ספר. בטורונטו ובמונטריאול יש גם קהילות יהודיות גדולות ושפע אוכל כשר."),
    cur: p("Canadian dollar (CAD)", "الدولار الكندي (CAD)", "דולר קנדי (CAD)"),
    cities: [YYZ, YUL, YVR, p("Quebec City", "مدينة كيبيك", "קוויבק סיטי"), p("Banff", "بانف", "באנף")],
    hotels: ["Fairmont Royal York", "Four Seasons Toronto", "Ritz-Carlton Montréal", "Fairmont Pacific Rim", "Fairmont Banff Springs"],
    sights: [
      p("Niagara Falls", "شلالات نياجرا", "מפלי הניאגרה"),
      p("CN Tower, Toronto", "برج CN، تورونتو", "מגדל CN, טורונטו"),
      p("Old Montreal & Mount Royal", "مونتريال القديمة وجبل رويال", "מונטריאול העתיקה והר רויאל"),
      p("Old Quebec City", "مدينة كيبيك القديمة", "העיר העתיקה של קוויבק"),
      p("Stanley Park, Vancouver", "حديقة ستانلي، فانكوفر", "פארק סטנלי, ונקובר"),
      p("Lake Louise & Moraine Lake, Banff", "بحيرة لويز وبحيرة مورين، بانف", "אגם לואיז ואגם מוריין, באנף"),
    ],
    airport: "Toronto (YYZ) · Montreal (YUL) · Vancouver (YVR) · Calgary (YYC)",
    airports: [{ code: "YYZ", city: YYZ }, { code: "YUL", city: YUL }, { code: "YVR", city: YVR }, { code: "YYC", city: YYC }],
    around: p("VIA Rail trains link Toronto, Montreal and Quebec City; distances are huge, so fly between east and west. Rent a car for Niagara and the Rockies.",
      "قطارات VIA Rail تربط تورونتو ومونتريال وكيبيك؛ المسافات شاسعة، لذا سافر جواً بين الشرق والغرب. استأجر سيارة لنياجرا وجبال روكي.",
      "רכבות VIA Rail מחברות בין טורונטו, מונטריאול וקוויבק; המרחקים עצומים, אז טסים בין המזרח למערב. שכרו רכב לניאגרה ולהרי הרוקי."),
    tip: p("Book Moraine Lake shuttles and Banff hotels months ahead for July and August.", "احجز حافلات بحيرة مورين وفنادق بانف قبل أشهر لشهري يوليو وأغسطس.", "הזמינו שאטלים לאגם מוריין ומלונות בבאנף חודשים מראש ליולי ואוגוסט."),
    tips: [
      p("Winters are very cold (often −15°C in Montreal), but great for skiing at Whistler, Banff and Mont-Tremblant.", "الشتاء بارد جداً (غالباً −15°م في مونتريال)، لكنه رائع للتزلج في ويسلر وبانف ومونت ترمبلان.", "החורף קר מאוד (לרוב מינוס 15 מעלות במונטריאול), אבל מצוין לסקי בוויסלר, באנף ומון-טרמבלאן."),
      p("Prices are shown before tax: 5–15% sales tax is added at the till.", "الأسعار معروضة قبل الضريبة: تُضاف ضريبة مبيعات 5–15% عند الدفع.", "המחירים מוצגים לפני מס: מס מכירה של 5–15% מתווסף בקופה."),
      p("Quebec is French-speaking; English is widely understood in Montreal.", "كيبيك ناطقة بالفرنسية؛ والإنجليزية مفهومة على نطاق واسع في مونتريال.", "קוויבק דוברת צרפתית; במונטריאול מבינים אנגלית כמעט בכל מקום."),
    ],
    flags: ["ca"], visa: "canada", checked: CHECKED, isNew: true,
    travel: { direct: "yes", hours: "12–13", airlines: ["Air Canada"], meal: "80–160", taxi: "50–110", transit: "9–11", hotel: "800–1,700",
      note: p("Air Canada flies Tel Aviv–Toronto nonstop about 4 times a week (resumed in December 2026).", "تسيّر Air Canada رحلات مباشرة تل أبيب–تورونتو نحو 4 مرات أسبوعياً (استؤنفت في ديسمبر 2026).", "אייר קנדה טסה תל אביב–טורונטו ללא עצירה כ-4 פעמים בשבוע (חודש בדצמבר 2026).") },
    good: { plug: "A · B · 120V", adapter: true,
      lang: p("English and French", "الإنجليزية والفرنسية", "אנגלית וצרפתית"),
      tip: p("15–20% in restaurants and taxis is expected", "15–20% في المطاعم وسيارات الأجرة متوقعة", "15–20% במסעדות ובמוניות הם נורמה") },
    fit: { who: [3, 2, 3, 2, 2, 3], vibe: [0, 3, 2, 3, 2, 2], len: [0, 1, 3, 3], stay: [2, 3, 3, 1], minBudget: 2 },
    seasons: "gllgbbbbbgll",
  },
  visa: {
    k: "canada", img: "dest/canada", flag: "ca", form: "Toronto, Canada", r: "north-america",
    n: p("Canada", "كندا", "קנדה"),
    links: [{ l: "Canada eTA (official)", href: "https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/eta.html" }],
    extra: p("No visa for Israeli passport holders, but an eTA (electronic travel authorisation, CAD 7) is required to fly to Canada. Apply only on canada.ca; other sites charge extra.",
      "لا تأشيرة لحاملي الجواز الإسرائيلي، لكن يلزم تصريح eTA (تصريح سفر إلكتروني، 7 دولارات كندية) للسفر جواً إلى كندا. قدّم الطلب فقط على canada.ca؛ المواقع الأخرى تفرض رسوماً إضافية.",
      "אין צורך בוויזה לבעלי דרכון ישראלי, אבל נדרש eTA (אישור נסיעה אלקטרוני, 7 דולר קנדי) כדי לטוס לקנדה. הגישו רק באתר canada.ca; אתרים אחרים גובים עמלות."),
    rules: {
      il: { s: "evisa", stay: STAY6M, note: ETA },
      gb: { s: "evisa", stay: STAY6M, note: ETA },
      de: { s: "evisa", stay: STAY6M, note: ETA },
      fr: { s: "evisa", stay: STAY6M, note: ETA },
      ae: { s: "evisa", stay: STAY6M, note: ETA },
      us: { s: "free", stay: STAY6M, note: p("US citizens need only a valid US passport.", "يحتاج مواطنو الولايات المتحدة فقط إلى جواز سفر أمريكي ساري المفعول.", "אזרחי ארה״ב צריכים רק דרכון אמריקאי בתוקף.") },
      jo: { s: "visa" }, eg: { s: "visa" }, ps: { s: "visa" }, tr: { s: "visa" }, ru: { s: "visa" },
    },
    il: {
      checked: CHECKED, level: "official",
      auth: p("eTA electronic travel authorisation, valid 5 years or until the passport expires", "تصريح السفر الإلكتروني eTA، صالح 5 سنوات أو حتى انتهاء الجواز", "אישור נסיעה אלקטרוני eTA, בתוקף ל-5 שנים או עד שתוקף הדרכון פג"),
      stay: p("Usually up to 6 months per visit; the border officer decides", "عادةً حتى 6 أشهر في كل زيارة؛ يقرر ضابط الحدود", "בדרך כלל עד 6 חודשים בכל ביקור; קצין הגבולות מחליט"),
      passport: p("Valid for your whole stay; the eTA is linked to the passport you applied with.", "صالح طوال الإقامة؛ تصريح eTA مرتبط بالجواز الذي قدّمت به الطلب.", "בתוקף לכל תקופת השהייה; ה-eTA מקושר לדרכון שאיתו הגשתם."),
      docs: [DOC_PASSPORT, p("Approved eTA", "تصريح eTA موافق عليه", "eTA מאושר"), DOC_RETURN, DOC_HOTEL],
      processing: p("Most are approved within minutes, but some take several days: apply as soon as you book.", "يُوافق على معظم الطلبات خلال دقائق، لكن بعضها يستغرق عدة أيام: قدّم الطلب فور الحجز.", "רוב הבקשות מאושרות תוך דקות, אבל חלקן לוקחות כמה ימים: הגישו מיד עם ההזמנה."),
      fee: "CAD 7",
      restrictions: [
        p("The eTA is only for flying in; crossing by land from the US needs just your passport.", "تصريح eTA للدخول جواً فقط؛ العبور براً من الولايات المتحدة يحتاج جوازك فقط.", "ה-eTA נדרש רק בכניסה בטיסה; מעבר יבשתי מארה״ב דורש רק דרכון."),
        p("Israelis travelling on a travel document (Teudat Ma'avar) instead of a passport need a visa.", "الإسرائيليون المسافرون بوثيقة سفر (تعودات معفار) بدلاً من الجواز يحتاجون تأشيرة.", "ישראלים הנוסעים עם תעודת מעבר במקום דרכון צריכים ויזה."),
      ],
      sources: [
        { l: "Government of Canada · eTA", href: "https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/eta.html" },
        fcdo("canada/entry-requirements", "Canada"),
      ],
    },
  },
  search: {
    airports: [
      { code: "YYZ", city: YYZ, name: p("Toronto Pearson International", "مطار تورونتو بيرسون الدولي", "נמל התעופה טורונטו פירסון") },
      { code: "YUL", city: YUL, name: p("Montréal-Trudeau International", "مطار مونتريال ترودو الدولي", "נמל התעופה מונטריאול טרודו") },
      { code: "YVR", city: YVR, name: p("Vancouver International", "مطار فانكوفر الدولي", "נמל התעופה ונקובר") },
      { code: "YYC", city: YYC, name: p("Calgary International", "مطار كالغاري الدولي", "נמל התעופה קלגרי") },
    ],
    cities: [p("Quebec City", "مدينة كيبيك", "קוויבק סיטי"), p("Niagara Falls", "شلالات نياجرا", "מפלי הניאגרה"), p("Banff", "بانف", "באנף")],
  },
};
