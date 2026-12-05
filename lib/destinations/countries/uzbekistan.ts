import { p } from "@/lib/i18n";
import type { CountryEntry } from "../types";
import { CHECKED, PASS_6M, DOC_PASSPORT, DOC_RETURN, DOC_HOTEL, fcdo, CHABAD } from "./shared";

const TAS = p("Tashkent", "طشقند", "טשקנט");
const SKD = p("Samarkand", "سمرقند", "סמרקנד");
const BHK = p("Bukhara", "بخارى", "בוכרה");

export const uzbekistan: CountryEntry = {
  iso: "uz",
  name: p("Uzbekistan", "أوزبكستان", "אוזבקיסטן"),
  dest: {
    k: "uzbekistan", country: "uz", r: "caucasus", img: "dest/uzbekistan", form: "Samarkand, Uzbekistan", tz: "UTC+5", zone: "Asia/Tashkent",
    n: p("Uzbekistan", "أوزبكستان", "אוזבקיסטן"),
    c: p("Samarkand · Bukhara · Khiva · Tashkent", "سمرقند · بخارى · خيوة · طشقند", "סמרקנד · בוכרה · חיווה · טשקנט"),
    b: p("Apr – May · Sep – Oct", "أبريل – مايو · سبتمبر – أكتوبر", "אפר׳ – מאי · ספט׳ – אוק׳"),
    d: p("Turquoise domes on the Silk Road: Samarkand's Registan, the old city of Bukhara and walled Khiva, linked by fast trains.",
      "قباب فيروزية على طريق الحرير: ساحة ريجستان في سمرقند، ومدينة بخارى القديمة، وخيوة المسوّرة، تربطها قطارات سريعة.",
      "כיפות טורקיז על דרך המשי: הרגיסטן בסמרקנד, העיר העתיקה של בוכרה וחיווה המוקפת חומה, מחוברות ברכבות מהירות."),
    intro: p("A Silk Road trip of mosques, madrasas and bazaars, and the homeland of the Bukharan Jews, whose synagogues still stand in Bukhara and Samarkand.",
      "رحلة على طريق الحرير بين المساجد والمدارس والأسواق، وموطن يهود بخارى الذين لا تزال كُنُسهم قائمة في بخارى وسمرقند.",
      "טיול בדרך המשי בין מסגדים, מדרסות ושווקים, ומולדתם של יהודי בוכרה שבתי הכנסת שלהם עדיין עומדים בבוכרה ובסמרקנד."),
    cur: p("Uzbek som (UZS)", "السوم الأوزبكي (UZS)", "סום אוזבקי (UZS)"),
    cities: [SKD, BHK, p("Khiva", "خيوة", "חיווה"), TAS],
    hotels: ["Hyatt Regency Tashkent", "Hilton Tashkent City", "Samarkand Regency Amir Temur", "Mercure Bukhara Old Town"],
    sights: [
      p("The Registan, Samarkand", "ساحة ريجستان، سمرقند", "הרגיסטן, סמרקנד"),
      p("Shah-i-Zinda necropolis", "مقبرة شاه زندة", "מתחם הקברים שאה-י-זינדה"),
      p("Bukhara old town & Po-i-Kalyan", "بلدة بخارى القديمة ومجمع بوي كاليان", "העיר העתיקה של בוכרה ומתחם פוי-קליאן"),
      p("Itchan Kala, Khiva", "إيتشان قلعة، خيوة", "איצ׳אן קלעה, חיווה"),
      p("Chorsu Bazaar & the metro, Tashkent", "بازار تشورسو والمترو، طشقند", "בזאר צ׳ורסו והמטרו, טשקנט"),
      p("Bukhara's Jewish quarter & synagogue", "الحي اليهودي والكنيس في بخارى", "הרובע היהודי ובית הכנסת בבוכרה"),
    ],
    airport: "Tashkent (TAS) · Samarkand (SKD) · Bukhara (BHK) · Urgench (UGC)",
    airports: [{ code: "TAS", city: TAS }, { code: "SKD", city: SKD }, { code: "BHK", city: BHK }],
    around: p("Afrosiyob high-speed trains link Tashkent, Samarkand and Bukhara; book seats ahead. Yandex Go taxis in the cities.",
      "قطارات أفروسياب السريعة تربط طشقند وسمرقند وبخارى؛ احجز المقاعد مسبقاً. وسيارات Yandex Go داخل المدن.",
      "רכבות אפרוסיאב המהירות מחברות בין טשקנט, סמרקנד ובוכרה; הזמינו מקומות מראש. מוניות Yandex Go בערים."),
    tip: p("Foreigners must be registered within 3 days of arrival; hotels do it automatically, so keep the slips.", "يجب تسجيل الأجانب خلال 3 أيام من الوصول؛ الفنادق تقوم بذلك تلقائياً، فاحتفظ بالإيصالات.", "זרים חייבים להירשם תוך 3 ימים מההגעה; בתי המלון עושים זאת אוטומטית, שמרו את האישורים."),
    tips: [
      p("July and August are very hot (often 40°C): spring and autumn are far nicer.", "يوليو وأغسطس حاران جداً (غالباً 40°م): الربيع والخريف أجمل بكثير.", "יולי ואוגוסט חמים מאוד (לרוב 40 מעלות): אביב וסתיו נעימים בהרבה."),
      p("Carry some cash in som; cards work in hotels but not in many shops.", "احمل بعض النقود بالسوم؛ البطاقات تعمل في الفنادق لكن ليس في كثير من المتاجر.", "החזיקו מזומן בסום; כרטיסים עובדים בבתי מלון אבל לא בחנויות רבות."),
    ],
    flags: ["uz"], jewish: ["bukhara"], visa: "uzbekistan", checked: CHECKED, isNew: true,
    travel: { direct: "yes", hours: "4.5", airlines: ["Uzbekistan Airways"], meal: "25–60", taxi: "8–20", transit: "1", hotel: "250–600" },
    good: { plug: "C · F · 220V", adapter: false,
      lang: p("Uzbek and Russian (little English)", "الأوزبكية والروسية (إنجليزية قليلة)", "אוזבקית ורוסית (מעט אנגלית)"),
      tip: p("Not expected; 5–10% appreciated, some restaurants add a service charge", "غير متوقعة؛ 5–10% مقدّرة، وبعض المطاعم تضيف رسوم خدمة", "לא חובה; 5–10% מתקבלים בברכה, חלק מהמסעדות מוסיפות דמי שירות") },
    fit: { who: [2, 1, 2, 3, 3, 3], vibe: [0, 2, 3, 1, 1, 0], len: [1, 3, 2, 1], stay: [3, 3, 2, 0], minBudget: 0 },
    seasons: "llgbbgllbbgl",
  },
  visa: {
    k: "uzbekistan", img: "dest/uzbekistan", flag: "uz", form: "Samarkand, Uzbekistan", r: "caucasus",
    n: p("Uzbekistan", "أوزبكستان", "אוזבקיסטן"),
    links: [{ l: "Uzbekistan e-Visa", href: "https://e-visa.gov.uz/" }],
    extra: p("Visa-free for Israelis since 10 February 2018 (30 days). Longer stays need a visa.", "بدون تأشيرة للإسرائيليين منذ 10 فبراير 2018 (30 يوماً). الإقامة الأطول تحتاج تأشيرة.", "פטור מוויזה לישראלים מאז 10 בפברואר 2018 (30 יום). שהייה ארוכה יותר מחייבת ויזה."),
    rules: {
      il: { s: "free", stay: p("Up to 30 days", "حتى 30 يوماً", "עד 30 יום"), note: p("Register within 3 days of arrival (hotels do it).", "التسجيل خلال 3 أيام من الوصول (الفنادق تقوم بذلك).", "רישום תוך 3 ימים מההגעה (בתי המלון עושים זאת).") },
      gb: { s: "free", stay: p("Up to 30 days", "حتى 30 يوماً", "עד 30 יום") },
    },
    il: {
      checked: CHECKED, level: "secondary",
      stay: p("Up to 30 days from the date of entry", "حتى 30 يوماً من تاريخ الدخول", "עד 30 יום מיום הכניסה"),
      passport: PASS_6M,
      docs: [DOC_PASSPORT, DOC_RETURN, DOC_HOTEL],
      processing: p("Nothing to apply for in advance.", "لا حاجة لأي طلب مسبق.", "אין צורך להגיש דבר מראש."),
      restrictions: [
        p("Registration within 3 days of arrival is compulsory (weekends count); hotels register you, private hosts use the online system.", "التسجيل خلال 3 أيام من الوصول إلزامي (تُحتسب عطلة نهاية الأسبوع)؛ الفنادق تسجّلك، والمضيفون الخاصون يستخدمون النظام الإلكتروني.", "רישום תוך 3 ימים מההגעה הוא חובה (סופי שבוע נספרים); בתי המלון רושמים אתכם, ומארחים פרטיים משתמשים במערכת המקוונת."),
      ],
      sources: [{ l: "Uzbekistan MFA (2018 decision)", href: "https://mfa.uz/en/press/news/2018/visa-regulations-for-some-countries---20806" }, fcdo("uzbekistan/entry-requirements", "Uzbekistan")],
    },
  },
  jewish: {
    cities: [{
      k: "bukhara", r: "caucasus", country: "uz", form: "Samarkand, Uzbekistan",
      n: p("Bukhara & Samarkand", "بخارى وسمرقند", "בוכרה וסמרקנד"), c: p("Uzbekistan", "أوزبكستان", "אוזבקיסטן"),
      q: p("Homeland of the Bukharan Jews: a small community still keeps the old synagogues of the Jewish quarters (mahallas) of Bukhara and Samarkand.", "موطن يهود بخارى: لا تزال جالية صغيرة تحافظ على الكُنُس القديمة في الأحياء اليهودية (المحلات) في بخارى وسمرقند.", "מולדתם של יהודי בוכרה: קהילה קטנה עדיין שומרת על בתי הכנסת הישנים ברבעים היהודיים (מחלות) של בוכרה וסמרקנד."),
      sites: [
        { n: p("Bukhara synagogue & Jewish quarter", "كنيس بخارى والحي اليهودي", "בית הכנסת של בוכרה והרובע היהודי"), d: p("Centuries-old synagogue in the heart of the old city", "كنيس عمره قرون في قلب المدينة القديمة", "בית כנסת בן מאות שנים בלב העיר העתיקה") },
        { n: p("Jewish cemetery of Bukhara", "المقبرة اليهودية في بخارى", "בית העלמין היהודי של בוכרה"), d: p("Large historic cemetery with traditional Bukharan tombstones", "مقبرة تاريخية كبيرة بشواهد قبور بخارية تقليدية", "בית עלמין היסטורי גדול עם מצבות בוכריות מסורתיות") },
        { n: p("Gumbaz Synagogue, Samarkand", "كنيس غومباز، سمرقند", "בית הכנסת גומבז, סמרקנד"), d: p("Built in 1891 in Samarkand's Jewish mahalla", "بُني عام 1891 في المحلة اليهودية في سمرقند", "נבנה ב-1891 במחלה היהודית של סמרקנד") },
      ],
      kosher: p("Kosher food is very limited: meals are arranged through Chabad in Tashkent and the local communities; order well ahead.", "الطعام الكوشير محدود جداً: تُرتب الوجبات عبر حاباد في طشقند والجاليات المحلية؛ اطلبها مبكراً.", "אוכל כשר מוגבל מאוד: הארוחות מתואמות דרך חב״ד בטשקנט והקהילות המקומיות; הזמינו זמן רב מראש."),
      itinerary: [
        p("Day 1: Samarkand, the Registan and the Gumbaz Synagogue", "اليوم 1: سمرقند وساحة ريجستان وكنيس غومباز", "יום 1: סמרקנד, הרגיסטן ובית הכנסת גומבז"),
        p("Day 2: Fast train to Bukhara, the Jewish quarter and synagogue", "اليوم 2: قطار سريع إلى بخارى، الحي اليهودي والكنيس", "יום 2: רכבת מהירה לבוכרה, הרובע היהודי ובית הכנסת"),
        p("Day 3: Bukhara old town and the Jewish cemetery", "اليوم 3: بلدة بخارى القديمة والمقبرة اليهودية", "יום 3: העיר העתיקה של בוכרה ובית העלמין היהודי"),
      ],
      tip: p("Opening times depend on the caretakers: we arrange visits in advance with a local guide.", "مواعيد الزيارة تعتمد على القائمين على المكان: نرتب الزيارات مسبقاً مع مرشد محلي.", "שעות הביקור תלויות בשומרי המקום: אנחנו מתאמים ביקורים מראש עם מדריך מקומי."),
      links: [CHABAD],
      checked: CHECKED,
    }],
    places: {
      bukhara: { img: "jw/bukhara", cap: "Bukhara synagogue", lat: 39.7735, lon: 64.4125,
        where: p("The Jewish mahalla lies in the old city of Bukhara, a short walk south of Lyabi-Hauz.", "تقع المحلة اليهودية في مدينة بخارى القديمة، على مسافة قصيرة جنوب لابي حوض.", "המחלה היהודית שוכנת בעיר העתיקה של בוכרה, הליכה קצרה דרומית לליאבי-חאוז."),
        go: p("Walk from Lyabi-Hauz; the lanes are narrow, so a local guide helps.", "مشياً من لابي حوض؛ الأزقة ضيقة، لذا يساعد المرشد المحلي.", "הליכה מליאבי-חאוז; הסמטאות צרות, כך שמדריך מקומי עוזר."),
        food: [
          { n: "Chabad of Uzbekistan", d: p("Kosher meals and Shabbat, ordered from Tashkent", "وجبات كوشير والسبت، بالطلب من طشقند", "ארוחות כשרות ושבת, בהזמנה מטשקנט"), area: "Tashkent", tag: "order", href: "https://www.chabad.org/" },
        ] },
    },
  },
  search: {
    airports: [
      { code: "TAS", city: TAS, name: p("Islam Karimov Tashkent International", "مطار إسلام كريموف الدولي في طشقند", "נמל התעופה טשקנט") },
      { code: "SKD", city: SKD, name: p("Samarkand International", "مطار سمرقند الدولي", "נמל התעופה סמרקנד") },
      { code: "BHK", city: BHK, name: p("Bukhara International", "مطار بخارى الدولي", "נמל התעופה בוכרה") },
    ],
    cities: [p("Khiva", "خيوة", "חיווה")],
  },
};
