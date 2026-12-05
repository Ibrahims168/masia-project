import { p } from "@/lib/i18n";
import type { CountryEntry } from "../types";
import { CHECKED, NSC, fcdo, PASS_6M, DOC_PASSPORT, DOC_RETURN, DOC_HOTEL, CHABAD } from "./shared";
import { CAUCASUS_NSC } from "./georgia";

const BAKU = p("Baku", "باكو", "באקו");

export const azerbaijan: CountryEntry = {
  iso: "az",
  name: p("Azerbaijan", "أذربيجان", "אזרבייג׳ן"),
  dest: {
    k: "azerbaijan", country: "az", r: "caucasus", img: "dest/azerbaijan", form: "Baku, Azerbaijan", tz: "UTC+4", zone: "Asia/Baku",
    n: p("Baku & Azerbaijan", "باكو وأذربيجان", "באקו ואזרבייג׳ן"),
    c: p("Baku · Quba · Gabala · Sheki", "باكو · قوبا · قبالة · شكي", "באקו · קובה · גבלה · שקי"),
    b: p("Apr – Jun · Sep – Oct", "أبريل – يونيو · سبتمبر – أكتوبر", "אפר׳ – יוני · ספט׳ – אוק׳"),
    d: p("The Flame Towers over a walled old city on the Caspian Sea, mountain villages, and the Red Village of the Mountain Jews.",
      "أبراج اللهب فوق مدينة قديمة مسوّرة على بحر قزوين، وقرى جبلية، والقرية الحمراء لليهود الجبليين.",
      "מגדלי הלהבה מעל עיר עתיקה מוקפת חומה לחוף הים הכספי, כפרי הרים והכפר האדום של יהודי ההרים."),
    intro: p("Baku mixes a UNESCO-listed old city with bold modern architecture and a long seaside boulevard. In the north, Quba and the Red Village (Qırmızı Qəsəbə) are home to one of the few all-Jewish towns outside Israel.",
      "تجمع باكو بين مدينة قديمة مدرجة في اليونسكو وعمارة حديثة جريئة وكورنيش بحري طويل. وفي الشمال، تضم قوبا والقرية الحمراء (قيرميزي قصبة) إحدى البلدات اليهودية القليلة خارج إسرائيل.",
      "באקו משלבת עיר עתיקה שבאתרי אונסק״ו עם אדריכלות מודרנית נועזת וטיילת ארוכה לחוף הים. בצפון, בקובה ובכפר האדום (קירמיזי קסבה) שוכנת אחת העיירות היהודיות הבודדות מחוץ לישראל."),
    cur: p("Azerbaijani manat (AZN)", "المانات الأذربيجاني (AZN)", "מנאט אזרבייג׳ני (AZN)"),
    cities: [BAKU, p("Quba", "قوبا", "קובה"), p("Gabala", "قبالة", "גבלה"), p("Sheki", "شكي", "שקי")],
    hotels: ["Four Seasons Hotel Baku", "Fairmont Baku, Flame Towers", "JW Marriott Absheron Baku", "Hilton Baku"],
    sights: [
      p("Icherisheher, the old city & Maiden Tower", "إيتشري شهر، المدينة القديمة وبرج العذراء", "איצ׳רישהר, העיר העתיקה ומגדל העלמה"),
      p("Palace of the Shirvanshahs", "قصر الشروانشاهات", "ארמון השירוואנשאהים"),
      p("Flame Towers & Baku Boulevard", "أبراج اللهب وكورنيش باكو", "מגדלי הלהבה והטיילת של באקו"),
      p("Heydar Aliyev Center", "مركز حيدر علييف", "מרכז היידר אלייב"),
      p("Gobustan rock art & mud volcanoes", "نقوش غوبوستان الصخرية والبراكين الطينية", "ציורי הסלע בגובוסטן והרי הגעש הבוציים"),
      p("Red Village (Qırmızı Qəsəbə), Quba", "القرية الحمراء (قيرميزي قصبة)، قوبا", "הכפר האדום (קירמיזי קסבה), קובה"),
    ],
    airport: "Baku Heydar Aliyev International (GYD)",
    airports: [{ code: "GYD", city: BAKU }],
    around: p("Baku metro and Bolt taxis in the city; a private driver for Quba (about 2.5 hours) and the mountains.",
      "مترو باكو وسيارات Bolt داخل المدينة؛ وسائق خاص إلى قوبا (نحو 2.5 ساعة) والجبال.",
      "מטרו באקו ומוניות Bolt בעיר; נהג פרטי לקובה (כ-2.5 שעות) ולהרים."),
    tip: p("Apply for the ASAN e-visa only on the official government portal; it is usually issued within 3 working days.", "قدّم طلب التأشيرة الإلكترونية ASAN عبر البوابة الحكومية الرسمية فقط؛ وتصدر عادةً خلال 3 أيام عمل.", "הגישו בקשה לוויזה האלקטרונית ASAN רק בפורטל הממשלתי הרשמי; היא מונפקת בדרך כלל תוך 3 ימי עבודה."),
    tips: [
      p("The land border with Armenia is closed, and areas near it are restricted.", "الحدود البرية مع أرمينيا مغلقة، والمناطق القريبة منها مقيدة.", "הגבול היבשתי עם ארמניה סגור, והאזורים הסמוכים אליו מוגבלים."),
      p("Staying more than 15 days? You must register your address (hotels do it for you).", "تقيم أكثر من 15 يوماً؟ يجب تسجيل عنوانك (الفنادق تقوم بذلك).", "שוהים יותר מ-15 יום? חובה לרשום כתובת (בתי מלון עושים זאת עבורכם)."),
    ],
    advisory: CAUCASUS_NSC, flags: ["az"], jewish: ["baku"], visa: "azerbaijan", checked: CHECKED, isNew: true,
    travel: { direct: "yes", hours: "3", airlines: ["AZAL"], meal: "35–80", taxi: "15–35", transit: "1–2", hotel: "300–700" },
    good: { plug: "C · F · 220V", adapter: false,
      lang: p("Azerbaijani (Russian widely spoken)", "الأذربيجانية (والروسية منتشرة)", "אזרית (רוסית נפוצה)"),
      tip: p("5–10% in restaurants; check for a service charge", "5–10% في المطاعم؛ تحقق من رسوم الخدمة", "5–10% במסעדות; בדקו אם יש דמי שירות") },
    fit: { who: [3, 2, 2, 3, 2, 3], vibe: [1, 3, 2, 2, 2, 2], len: [3, 2, 1, 0], stay: [2, 3, 3, 1], minBudget: 0 },
    seasons: "llgbbbggbbll",
  },
  visa: {
    k: "azerbaijan", img: "dest/azerbaijan", flag: "az", form: "Baku, Azerbaijan", r: "caucasus",
    n: p("Azerbaijan", "أذربيجان", "אזרבייג׳ן"),
    links: [{ l: "ASAN e-Visa", href: "https://evisa.gov.az/en/" }, { l: "State Migration Service", href: "https://www.migration.gov.az/en/page/49" }],
    extra: p("Beware of look-alike visa websites: the official portal is evisa.gov.az.", "احذر من مواقع التأشيرات المقلدة: البوابة الرسمية هي evisa.gov.az.", "היזהרו מאתרי ויזה מתחזים: הפורטל הרשמי הוא evisa.gov.az."),
    rules: {
      il: { s: "evisa", stay: p("Up to 30 days", "حتى 30 يوماً", "עד 30 יום"), note: p("ASAN e-visa online before you fly: state fee $20, usually issued within 3 working days.", "تأشيرة ASAN الإلكترونية قبل السفر: رسوم حكومية 20$، تصدر عادةً خلال 3 أيام عمل.", "ויזה אלקטרונית ASAN לפני הטיסה: אגרה ממשלתית 20$, מונפקת בדרך כלל תוך 3 ימי עבודה.") },
    },
    advisory: CAUCASUS_NSC,
    il: {
      checked: CHECKED, level: "official",
      auth: p("ASAN e-visa (single entry)", "تأشيرة ASAN الإلكترونية (دخول واحد)", "ויזה אלקטרונית ASAN (כניסה אחת)"),
      stay: p("Up to 30 days", "حتى 30 يوماً", "עד 30 יום"),
      passport: PASS_6M,
      docs: [DOC_PASSPORT, p("Printed or digital e-visa", "التأشيرة الإلكترونية مطبوعة أو رقمية", "הוויזה האלקטרונית מודפסת או דיגיטלית"), DOC_RETURN, DOC_HOTEL],
      processing: p("Up to 3 working days; an urgent option (about 3 hours) costs more.", "حتى 3 أيام عمل؛ وهناك خيار عاجل (نحو 3 ساعات) بتكلفة أعلى.", "עד 3 ימי עבודה; יש מסלול דחוף (כ-3 שעות) בעלות גבוהה יותר."),
      fee: "$20",
      restrictions: [
        p("Stays over 15 days require address registration.", "الإقامة أكثر من 15 يوماً تتطلب تسجيل العنوان.", "שהייה של יותר מ-15 יום מחייבת רישום כתובת."),
        p("Areas near the Armenian border are restricted; the land border is closed.", "المناطق القريبة من الحدود الأرمينية مقيدة؛ والحدود البرية مغلقة.", "האזורים ליד גבול ארמניה מוגבלים; הגבול היבשתי סגור."),
      ],
      sources: [{ l: "State Migration Service of Azerbaijan", href: "https://www.migration.gov.az/en/page/49" }, fcdo("azerbaijan", "Azerbaijan"), NSC],
    },
  },
  jewish: {
    cities: [{
      k: "baku", r: "caucasus", country: "az", form: "Baku, Azerbaijan", advisory: CAUCASUS_NSC,
      n: p("Baku & the Red Village", "باكو والقرية الحمراء", "באקו והכפר האדום"), c: p("Azerbaijan", "أذربيجان", "אזרבייג׳ן"),
      q: p("Home of the Mountain Jews (Juhuro). The Red Village near Quba is one of the few all-Jewish towns in the world outside Israel.", "موطن اليهود الجبليين (جوهورو). والقرية الحمراء قرب قوبا من البلدات اليهودية القليلة في العالم خارج إسرائيل.", "ביתם של יהודי ההרים (ג׳והורו). הכפר האדום ליד קובה הוא אחת העיירות היהודיות הבודדות בעולם מחוץ לישראל."),
      sites: [
        { n: p("Red Village (Qırmızı Qəsəbə)", "القرية الحمراء (قيرميزي قصبة)", "הכפר האדום (קירמיזי קסבה)"), d: p("Mountain Jewish town on the Qudyalchay river, with active synagogues", "بلدة اليهود الجبليين على نهر قودياليتشاي، مع كُنُس عاملة", "עיירת יהודי ההרים על נהר קודיאלצ׳אי, עם בתי כנסת פעילים") },
        { n: p("Mountain Jews Museum, Red Village", "متحف اليهود الجبليين، القرية الحمراء", "מוזיאון יהודי ההרים, הכפר האדום"), d: p("Housed in a former synagogue, telling the story of the community", "في كنيس سابق، يروي قصة الجالية", "שוכן בבית כנסת לשעבר ומספר את סיפור הקהילה") },
        { n: p("Synagogues of Baku", "كُنُس باكو", "בתי הכנסת של באקו"), d: p("Mountain Jewish and Ashkenazi synagogues serve the community in the capital", "كُنُس لليهود الجبليين والأشكناز تخدم الجالية في العاصمة", "בתי כנסת של יהודי ההרים ושל האשכנזים משרתים את הקהילה בבירה") },
      ],
      kosher: p("Kosher food is arranged through Chabad and the community in Baku; order ahead, especially for the Quba day trip.", "يُرتب الطعام الكوشير عبر حاباد والجالية في باكو؛ اطلبه مسبقاً، خصوصاً لرحلة قوبا.", "אוכל כשר מתואם דרך חב״ד והקהילה בבאקו; הזמינו מראש, בעיקר לטיול לקובה."),
      itinerary: [
        p("Day 1: Baku old city and the synagogues", "اليوم 1: مدينة باكو القديمة والكُنُس", "יום 1: העיר העתיקה של באקו ובתי הכנסת"),
        p("Day 2: Day trip to Quba and the Red Village", "اليوم 2: رحلة يومية إلى قوبا والقرية الحمراء", "יום 2: טיול יום לקובה ולכפר האדום"),
      ],
      tip: p("Follow Israel's NSC guidance in Azerbaijan: keep a low profile and avoid visible Israeli symbols.", "اتبع إرشادات مجلس الأمن القومي الإسرائيلي في أذربيجان: حافظ على مظهر غير لافت وتجنب الرموز الإسرائيلية الظاهرة.", "פעלו לפי הנחיות המל״ל באזרבייג׳ן: שמרו על פרופיל נמוך והימנעו מסמלים ישראליים גלויים."),
      links: [CHABAD, NSC],
      checked: CHECKED,
    }],
    places: {
      baku: { img: "jw/quba", cap: "Six-Dome Synagogue, Red Village", lat: 41.3725, lon: 48.5180,
        where: p("The Red Village sits across the river from Quba, about 170 km north of Baku.", "تقع القرية الحمراء على الضفة المقابلة لنهر قوبا، على بعد نحو 170 كم شمال باكو.", "הכפר האדום שוכן מעבר לנהר מול קובה, כ-170 ק״מ צפונית לבאקו."),
        go: p("About 2.5 hours by car from Baku; we arrange a driver and a local guide.", "نحو 2.5 ساعة بالسيارة من باكو؛ نرتب سائقاً ومرشداً محلياً.", "כ-2.5 שעות נסיעה מבאקו; אנחנו מתאמים נהג ומדריך מקומי."),
        food: [
          { n: "Chabad of Azerbaijan", d: p("Kosher meals and Shabbat in Baku, to order", "وجبات كوشير والسبت في باكو، بالطلب", "ארוחות כשרות ושבת בבאקו, בהזמנה"), area: "Baku", tag: "order", href: "https://www.chabad.org/" },
        ] },
    },
  },
  search: {
    airports: [{ code: "GYD", city: BAKU, name: p("Heydar Aliyev International", "مطار حيدر علييف الدولي", "נמל התעופה היידר אלייב") }],
    cities: [p("Quba", "قوبا", "קובה"), p("Gabala", "قبالة", "גבלה"), p("Sheki", "شكي", "שקי")],
  },
};
