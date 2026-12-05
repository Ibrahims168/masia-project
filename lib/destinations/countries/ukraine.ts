import { p } from "@/lib/i18n";
import type { Advisory, CountryEntry } from "../types";
import { CHECKED, NSC, fcdo, PASS_6M, DOC_PASSPORT, CHABAD } from "./shared";

const KYIV = p("Kyiv", "كييف", "קייב");

// Active war zone: shown for heritage and information only. recommend: false keeps it out of the trip finder,
// and the advisory is displayed before anything else on the card, guide, visa and Jewish-travel views.
const advisory: Advisory = {
  level: "high", checked: CHECKED,
  t: p("War zone: travel is not recommended", "منطقة حرب: لا يُنصح بالسفر", "אזור מלחמה: לא מומלץ לנסוע"),
  d: p("Israel's government has repeatedly urged Israelis not to travel to Ukraine, including for the Uman pilgrimage. The UK FCDO advises against all travel to most of the country (updated 3 December 2026). Ukrainian airspace is closed. Check the current warnings before any plan.",
    "دعت الحكومة الإسرائيلية مراراً الإسرائيليين إلى عدم السفر إلى أوكرانيا، بما في ذلك رحلة الحج إلى أومان. وتنصح وزارة الخارجية البريطانية بعدم السفر إلى معظم أنحاء البلاد (تحديث 3 ديسمبر 2026). المجال الجوي الأوكراني مغلق. تحقق من التحذيرات الحالية قبل أي خطة.",
    "ממשלת ישראל קראה שוב ושוב לישראלים שלא לנסוע לאוקראינה, כולל לעלייה לאומן. משרד החוץ הבריטי ממליץ שלא לנסוע לרוב שטחי המדינה (עדכון 3 בדצמבר 2026). המרחב האווירי של אוקראינה סגור. בדקו את האזהרות העדכניות לפני כל תכנון."),
  sources: [NSC, fcdo("ukraine", "Ukraine")],
};

export const ukraine: CountryEntry = {
  iso: "ua",
  name: p("Ukraine", "أوكرانيا", "אוקראינה"),
  dest: {
    k: "ukraine", country: "ua", r: "europe", img: "dest/ukraine", form: "Ukraine", tz: "UTC+2", zone: "Europe/Kyiv",
    n: p("Ukraine", "أوكرانيا", "אוקראינה"),
    c: p("Kyiv · Lviv · Uman · Odesa", "كييف · لفيف · أومان · أوديسا", "קייב · לבוב · אומן · אודסה"),
    b: p("Not recommended at present", "غير موصى به حالياً", "לא מומלץ כרגע"),
    d: p("Golden domes in Kyiv, Lviv's old town and centuries of Jewish history, but an active war zone today.",
      "قباب كييف الذهبية وبلدة لفيف القديمة وقرون من التاريخ اليهودي، لكنها اليوم منطقة حرب نشطة.",
      "כיפות הזהב של קייב, העיר העתיקה של לבוב ומאות שנות היסטוריה יהודית, אבל כיום אזור מלחמה פעיל."),
    intro: p("Ukraine was home to some of the largest Jewish communities in the world and is the resting place of Rebbe Nachman of Breslov in Uman. We share this guide for information; we do not currently arrange trips to Ukraine.",
      "كانت أوكرانيا موطناً لبعض أكبر الجاليات اليهودية في العالم، وفي أومان يرقد الحاخام نحمان من براتسلاف. نقدم هذا الدليل للمعلومات فقط؛ ولا ننظم حالياً رحلات إلى أوكرانيا.",
      "אוקראינה הייתה ביתן של כמה מהקהילות היהודיות הגדולות בעולם, ובאומן טמון רבי נחמן מברסלב. המדריך מוצג לידע בלבד; כרגע איננו מארגנים טיולים לאוקראינה."),
    cur: p("Ukrainian hryvnia (UAH)", "الهريفنيا الأوكرانية (UAH)", "הריבניה אוקראינית (UAH)"),
    cities: [KYIV, p("Lviv", "لفيف", "לבוב"), p("Uman", "أومان", "אומן"), p("Odesa", "أوديسا", "אודסה")],
    hotels: [],
    sights: [
      p("St Sophia's Cathedral, Kyiv", "كاتدرائية القديسة صوفيا، كييف", "קתדרלת סופיה הקדושה, קייב"),
      p("Kyiv Pechersk Lavra", "دير كهوف كييف (لافرا)", "מנזר המערות של קייב (לאברה)"),
      p("Babyn Yar memorial", "النصب التذكاري في بابين يار", "אתר ההנצחה בבאבי יאר"),
      p("Rebbe Nachman's tomb, Uman", "قبر الحاخام نحمان، أومان", "ציון רבי נחמן, אומן"),
      p("Lviv Old Town", "بلدة لفيف القديمة", "העיר העתיקה של לבוב"),
      p("Andriyivskyy Descent, Kyiv", "منحدر أندرييفسكي، كييف", "מורד אנדרייבסקי, קייב"),
    ],
    airport: "Airspace closed · Kyiv Boryspil (KBP) not operating",
    airports: [{ code: "KBP", city: KYIV }, { code: "LWO", city: p("Lviv", "لفيف", "לבוב") }],
    around: p("With no flights, travellers reach Ukraine overland, usually by train or bus from Poland or Moldova. Air-raid alerts and curfews affect transport.",
      "مع عدم وجود رحلات جوية، يصل المسافرون براً، عادةً بالقطار أو الحافلة من بولندا أو مولدوفا. وتؤثر صفارات الإنذار وحظر التجول على التنقل.",
      "ללא טיסות, מגיעים לאוקראינה ביבשה, בדרך כלל ברכבת או באוטובוס מפולין או ממולדובה. אזעקות ועוצר משפיעים על התחבורה."),
    tip: p("Most travel insurance policies exclude war zones: check before you consider any trip.", "معظم وثائق تأمين السفر تستثني مناطق الحرب: تحقق قبل التفكير في أي رحلة.", "רוב פוליסות ביטוח הנסיעות אינן מכסות אזורי מלחמה: בדקו לפני שאתם שוקלים נסיעה."),
    tips: [
      p("Follow the official air-raid alert app and local curfew rules.", "اتبع تطبيق إنذارات الغارات الجوية الرسمي وقواعد حظر التجول المحلية.", "עקבו אחרי אפליקציית האזעקות הרשמית ואחרי כללי העוצר המקומיים."),
    ],
    advisory, flags: ["ua"], jewish: ["kyiv"], visa: "ukraine", checked: CHECKED, isNew: true, recommend: false,
    travel: { direct: "none", hours: "—", airlines: [], meal: "30–70", taxi: "15–40", transit: "1–2", hotel: "250–600",
      note: p("No flights: airspace closed. Overland from Poland or Moldova only.", "لا رحلات جوية: المجال الجوي مغلق. الوصول براً من بولندا أو مولدوفا فقط.", "אין טיסות: המרחב האווירי סגור. הגעה ביבשה מפולין או ממולדובה בלבד.") },
    good: { plug: "C · F · 230V", adapter: false,
      lang: p("Ukrainian (Russian widely understood)", "الأوكرانية (والروسية مفهومة على نطاق واسع)", "אוקראינית (רוסית מובנת ברוב המקומות)"),
      tip: p("About 10% in restaurants", "نحو 10% في المطاعم", "כ-10% במסעדות") },
    seasons: "lllgbbbbbgll",
  },
  visa: {
    k: "ukraine", img: "dest/ukraine", flag: "ua", form: "Ukraine", r: "europe",
    n: p("Ukraine", "أوكرانيا", "אוקראינה"),
    links: [{ l: "Ukraine MFA", href: "https://mfa.gov.ua/en" }, NSC],
    extra: p("Before anything else: governments advise against travel to most of Ukraine, and there are no flights.", "قبل أي شيء: تنصح الحكومات بعدم السفر إلى معظم أنحاء أوكرانيا، ولا توجد رحلات جوية.", "לפני הכול: ממשלות ממליצות שלא לנסוע לרוב שטחי אוקראינה, ואין טיסות."),
    rules: {
      il: { s: "check", stay: p("Up to 90 days in 180 under the bilateral agreement (confirm)", "حتى 90 يوماً خلال 180 بموجب الاتفاق الثنائي (يجب التأكد)", "עד 90 יום בכל 180 לפי ההסכם הבילטרלי (יש לוודא)"),
        note: p("Israel and Ukraine have a visa-free agreement, but entry conditions for Israelis have changed more than once since 2024. Confirm with the Ukrainian embassy before any travel.", "بين إسرائيل وأوكرانيا اتفاق إعفاء من التأشيرة، لكن شروط دخول الإسرائيليين تغيّرت أكثر من مرة منذ 2024. تأكد من السفارة الأوكرانية قبل أي سفر.", "בין ישראל לאוקראינה יש הסכם פטור מוויזה, אך תנאי הכניסה לישראלים השתנו יותר מפעם אחת מאז 2024. ודאו מול שגרירות אוקראינה לפני כל נסיעה.") },
    },
    advisory,
    il: {
      checked: CHECKED, level: "secondary",
      stay: p("Up to 90 days in any 180 (bilateral agreement), subject to current rules", "حتى 90 يوماً خلال أي 180 يوماً (اتفاق ثنائي)، وفق القواعد الحالية", "עד 90 יום בכל 180 יום (הסכם בילטרלי), בכפוף לכללים העדכניים"),
      passport: PASS_6M,
      docs: [DOC_PASSPORT, p("Insurance that explicitly covers Ukraine", "تأمين يغطي أوكرانيا صراحة", "ביטוח שמכסה במפורש את אוקראינה"), p("Proof of the purpose of the trip", "إثبات الغرض من الرحلة", "הוכחת מטרת הנסיעה")],
      processing: p("No advance application has been confirmed for Israelis; check with the embassy.", "لم يتأكد وجود طلب مسبق للإسرائيليين؛ تحقق من السفارة.", "לא אושרה דרישה להגשה מוקדמת לישראלים; בדקו מול השגרירות."),
      restrictions: [
        p("Martial law: curfews, document checks and restricted areas near the front line.", "أحكام عرفية: حظر تجول وتفتيش وثائق ومناطق محظورة قرب خط المواجهة.", "משטר צבאי: עוצר, בדיקות מסמכים ואזורים סגורים ליד קו החזית."),
        p("Crimea and occupied areas: governments advise against all travel.", "القرم والمناطق المحتلة: تنصح الحكومات بعدم السفر مطلقاً.", "חצי האי קרים והשטחים הכבושים: ממשלות ממליצות שלא לנסוע כלל."),
      ],
      sources: [fcdo("ukraine", "Ukraine"), NSC, { l: "Ukraine MFA", href: "https://mfa.gov.ua/en" }],
    },
  },
  jewish: {
    cities: [{
      k: "kyiv", r: "europe", country: "ua", form: "Ukraine", advisory,
      n: p("Kyiv & Uman", "كييف وأومان", "קייב ואומן"), c: p("Ukraine", "أوكرانيا", "אוקראינה"),
      q: p("Once one of the great centres of Jewish life; Podil and the city centre keep historic synagogues, and Uman draws tens of thousands of pilgrims at Rosh Hashanah.", "كانت من أكبر مراكز الحياة اليهودية؛ ويحتفظ حي بوديل ووسط المدينة بكُنُس تاريخية، وتجذب أومان عشرات الآلاف من الحجاج في رأس السنة العبرية.", "בעבר אחד המרכזים הגדולים של החיים היהודיים; בפודיל ובמרכז העיר נשמרו בתי כנסת היסטוריים, ואומן מושכת עשרות אלפי עולי רגל בראש השנה."),
      sites: [
        { n: p("Brodsky Synagogue", "كنيس برودسكي", "בית הכנסת ברודסקי"), d: p("Built in 1898 in the city centre; today the main synagogue of the Kyiv community", "بُني عام 1898 في وسط المدينة؛ وهو اليوم الكنيس الرئيسي لجالية كييف", "נבנה ב-1898 במרכז העיר; כיום בית הכנסת המרכזי של קהילת קייב") },
        { n: p("Babyn Yar Holocaust Memorial", "النصب التذكاري للمحرقة في بابين يار", "אתר ההנצחה לשואה בבאבי יאר"), d: p("Site of the 1941 massacre of the Jews of Kyiv", "موقع مجزرة يهود كييف عام 1941", "מקום הטבח ביהודי קייב ב-1941"), href: "https://babynyar.org/en" },
        { n: p("Rebbe Nachman's tomb (the Tziyun), Uman", "قبر الحاخام نحمان، أومان", "ציון רבי נחמן, אומן"), d: p("Pilgrimage site of the Breslov movement, about 3 hours from Kyiv", "موقع حج لحركة براتسلاف، على بعد نحو 3 ساعات من كييف", "אתר העלייה לרגל של חסידות ברסלב, כ-3 שעות מקייב") },
      ],
      kosher: p("Kosher food is available through the community and Chabad in Kyiv, and in the Uman pilgrimage area.", "الطعام الكوشير متوفر عبر الجالية وحاباد في كييف، وفي منطقة الحج في أومان.", "אוכל כשר זמין דרך הקהילה וחב״ד בקייב, ובאזור העלייה לרגל באומן."),
      tip: p("Check Israel's travel warnings before every Uman season: the government has urged Israelis not to go in recent years.", "تحقق من تحذيرات السفر الإسرائيلية قبل كل موسم في أومان: دعت الحكومة الإسرائيليين إلى عدم الذهاب في السنوات الأخيرة.", "בדקו את אזהרות המסע לפני כל עונת אומן: בשנים האחרונות הממשלה קראה לישראלים שלא לנסוע."),
      links: [{ l: "Babyn Yar", href: "https://babynyar.org/en" }, CHABAD, NSC],
      checked: CHECKED,
    }],
    places: {
      kyiv: { img: "jw/kyiv", cap: "Kyiv synagogue", lat: 50.4380, lon: 30.5190,
        where: p("Central Kyiv near Bessarabska Square (Brodsky Synagogue), and Podil by the Dnipro river.", "وسط كييف قرب ساحة بيسارابسكا (كنيس برودسكي)، وحي بوديل على نهر دنيبرو.", "מרכז קייב ליד כיכר בסרבסקה (בית הכנסת ברודסקי), ושכונת פודיל על נהר הדנייפר."),
        go: p("Metro to Teatralna or Palats Sportu, then a short walk.", "المترو إلى تياترالنا أو بالاتس سبورتو، ثم مشي قصير.", "מטרו לתחנת טאטרלנה או פאלאץ ספורטו, ואז הליכה קצרה."),
        food: [
          { n: "Kyiv Jewish community & Chabad", d: p("Kosher meals and Shabbat arrangements, ask ahead", "وجبات كوشير وترتيبات السبت، بالسؤال المسبق", "ארוחות כשרות וסידורי שבת, בתיאום מראש"), area: "Kyiv", tag: "order", href: "https://www.chabad.org/" },
        ] },
    },
  },
  search: {
    airports: [
      { code: "KBP", city: KYIV, name: p("Boryspil International (closed)", "مطار بوريسبيل الدولي (مغلق)", "נמל התעופה בוריספיל (סגור)") },
    ],
    cities: [KYIV, p("Lviv", "لفيف", "לבוב"), p("Uman", "أومان", "אומן"), p("Odesa", "أوديسا", "אודסה")],
  },
};
