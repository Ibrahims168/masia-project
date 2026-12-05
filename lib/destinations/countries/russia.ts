import { p } from "@/lib/i18n";
import type { Advisory, CountryEntry } from "../types";
import { CHECKED, NSC, fcdo, PASS_6M, DOC_PASSPORT, DOC_RETURN, DOC_HOTEL, CHABAD } from "./shared";

const MOW = p("Moscow", "موسكو", "מוסקבה");
const LED = p("St Petersburg", "سانت بطرسبرغ", "סנט פטרסבורג");

const advisory: Advisory = {
  level: "high", checked: CHECKED,
  t: p("Governments advise against travel", "الحكومات تنصح بعدم السفر", "ממשלות ממליצות שלא לנסוע"),
  d: p("The UK FCDO advises against all travel to Russia (updated 1 December 2026). Flights between Israel and Russia were suspended and resumed during 2026, and foreign-issued Visa and Mastercard cards are widely reported not to work in Russia. Check Israel's current travel warnings before any plan.",
    "تنصح وزارة الخارجية البريطانية بعدم السفر إلى روسيا مطلقاً (تحديث 1 ديسمبر 2026). عُلّقت الرحلات بين إسرائيل وروسيا ثم استؤنفت خلال 2026، وتشير تقارير واسعة إلى أن بطاقات فيزا وماستركارد الأجنبية لا تعمل في روسيا. تحقق من تحذيرات السفر الإسرائيلية الحالية قبل أي خطة.",
    "משרד החוץ הבריטי ממליץ שלא לנסוע לרוסיה כלל (עדכון 1 בדצמבר 2026). הטיסות בין ישראל לרוסיה הופסקו וחודשו במהלך 2026, ולפי דיווחים רבים כרטיסי ויזה ומאסטרקארד זרים אינם עובדים ברוסיה. בדקו את אזהרות המסע העדכניות לפני כל תכנון."),
  sources: [fcdo("russia", "Russia"), NSC],
};

export const russia: CountryEntry = {
  iso: "ru",
  name: p("Russia", "روسيا", "רוסיה"),
  dest: {
    k: "russia", country: "ru", r: "europe", img: "dest/russia", form: "Moscow, Russia", tz: "UTC+3", zone: "Europe/Moscow",
    n: p("Moscow & St Petersburg", "موسكو وسانت بطرسبرغ", "מוסקבה וסנט פטרסבורג"),
    c: p("Russia", "روسيا", "רוסיה"),
    b: p("May – Sep (check advisories)", "مايو – سبتمبر (تحقق من التحذيرات)", "מאי – ספט׳ (בדקו אזהרות)"),
    d: p("Red Square, the Hermitage and imperial palaces, under strict travel advisories today.",
      "الساحة الحمراء ومتحف الإرميتاج والقصور الإمبراطورية، في ظل تحذيرات سفر صارمة اليوم.",
      "הכיכר האדומה, ההרמיטאז׳ וארמונות הצארים, תחת אזהרות מסע חמורות כיום."),
    intro: p("Russia's two great cities hold world-famous museums and a long Jewish history. Because of current advisories, payment limits and changing flight routes, we share this guide for information only.",
      "تضم أكبر مدينتين في روسيا متاحف عالمية الشهرة وتاريخاً يهودياً طويلاً. بسبب التحذيرات الحالية وقيود الدفع وتغيّر مسارات الطيران، نقدم هذا الدليل للمعلومات فقط.",
      "שתי הערים הגדולות של רוסיה מחזיקות מוזיאונים מפורסמים בעולם והיסטוריה יהודית ארוכה. בגלל האזהרות, מגבלות התשלום ושינויי מסלולי הטיסה, המדריך מוצג לידע בלבד."),
    cur: p("Russian rouble (RUB)", "الروبل الروسي (RUB)", "רובל רוסי (RUB)"),
    cities: [MOW, LED, p("Kazan", "قازان", "קאזאן"), p("Sochi", "سوتشي", "סוצ׳י")],
    hotels: [],
    sights: [
      p("Red Square, the Kremlin & St Basil's Cathedral", "الساحة الحمراء والكرملين وكاتدرائية القديس باسيل", "הכיכר האדומה, הקרמלין וקתדרלת בזיל הקדוש"),
      p("The Hermitage, St Petersburg", "متحف الإرميتاج، سانت بطرسبرغ", "ההרמיטאז׳, סנט פטרסבורג"),
      p("Peterhof palace & fountains", "قصر بيترهوف ونوافيره", "ארמון פטרהוף והמזרקות"),
      p("Bolshoi Theatre", "مسرح البولشوي", "תיאטרון הבולשוי"),
      p("Moscow Metro stations", "محطات مترو موسكو", "תחנות המטרו של מוסקבה"),
      p("Jewish Museum and Tolerance Center", "المتحف اليهودي ومركز التسامح", "המוזיאון היהודי ומרכז הסובלנות"),
    ],
    airport: "Moscow Sheremetyevo (SVO) · Domodedovo (DME) · Vnukovo (VKO) · St Petersburg Pulkovo (LED)",
    airports: [{ code: "SVO", city: MOW }, { code: "DME", city: MOW }, { code: "VKO", city: MOW }, { code: "LED", city: LED }],
    around: p("Excellent metro systems in Moscow and St Petersburg; Sapsan high-speed trains between the two cities (about 4 hours).",
      "شبكات مترو ممتازة في موسكو وسانت بطرسبرغ؛ وقطارات سابسان السريعة بين المدينتين (نحو 4 ساعات).",
      "מערכות מטרו מצוינות במוסקבה ובסנט פטרסבורג; רכבות ספסן מהירות בין שתי הערים (כ-4 שעות)."),
    tip: p("Foreign bank cards are widely reported not to work: plan how you will pay before you go.", "تشير التقارير إلى أن البطاقات المصرفية الأجنبية لا تعمل: خطط لطريقة الدفع قبل السفر.", "לפי הדיווחים כרטיסי אשראי זרים לא עובדים: תכננו איך תשלמו לפני הנסיעה."),
    tips: [
      p("Hotels register foreign guests with the migration authorities; keep the migration card you get at entry.", "تسجّل الفنادق النزلاء الأجانب لدى سلطات الهجرة؛ احتفظ ببطاقة الهجرة التي تحصل عليها عند الدخول.", "בתי המלון רושמים אורחים זרים ברשויות ההגירה; שמרו את כרטיס ההגירה שמקבלים בכניסה."),
    ],
    advisory, flags: ["ru"], jewish: ["moscow"], visa: "russia", checked: CHECKED, isNew: true, recommend: false,
    travel: { direct: "no", hours: "4–8", airlines: [], via: "IST / DXB", meal: "40–90", taxi: "20–50", transit: "3–4", hotel: "350–800",
      note: p("Direct flights by Russian carriers were suspended and resumed during 2026; routes change often.", "عُلّقت الرحلات المباشرة لشركات الطيران الروسية ثم استؤنفت خلال 2026؛ والمسارات تتغير كثيراً.", "טיסות ישירות של חברות רוסיות הופסקו וחודשו במהלך 2026; המסלולים משתנים לעיתים קרובות.") },
    good: { plug: "C · F · 220V", adapter: false,
      lang: p("Russian (limited English)", "الروسية (إنجليزية محدودة)", "רוסית (מעט אנגלית)"),
      tip: p("About 10% in restaurants", "نحو 10% في المطاعم", "כ-10% במסעדות") },
    seasons: "lllgbbbbbgll",
  },
  visa: {
    k: "russia", img: "dest/russia", flag: "ru", form: "Moscow, Russia", r: "europe",
    n: p("Russia", "روسيا", "רוסיה"),
    links: [NSC, fcdo("russia", "Russia")],
    extra: p("Before anything else: the UK and other governments advise against all travel to Russia.", "قبل أي شيء: تنصح بريطانيا وحكومات أخرى بعدم السفر إلى روسيا مطلقاً.", "לפני הכול: בריטניה וממשלות נוספות ממליצות שלא לנסוע לרוסיה כלל."),
    rules: {
      il: { s: "free", stay: p("Up to 90 days in 180", "حتى 90 يوماً خلال 180", "עד 90 יום בכל 180"),
        note: p("Visa-free under the 2008 Israel–Russia agreement. Strong travel advisories apply: read them before planning.", "بدون تأشيرة بموجب اتفاق 2008 بين إسرائيل وروسيا. توجد تحذيرات سفر قوية: اقرأها قبل التخطيط.", "פטור מוויזה לפי הסכם ישראל–רוסיה מ-2008. חלות אזהרות מסע חמורות: קראו אותן לפני תכנון.") },
    },
    advisory,
    il: {
      checked: CHECKED, level: "secondary",
      stay: p("Up to 90 days in any 180 days", "حتى 90 يوماً خلال أي 180 يوماً", "עד 90 יום בכל 180 יום"),
      passport: PASS_6M,
      docs: [DOC_PASSPORT, p("Migration card (filled in at entry; keep it until you leave)", "بطاقة الهجرة (تُملأ عند الدخول؛ احتفظ بها حتى المغادرة)", "כרטיס הגירה (ממלאים בכניסה; שומרים עד היציאה)"), DOC_RETURN, DOC_HOTEL],
      processing: p("No advance application for Israelis on the visa-free route.", "لا حاجة لطلب مسبق للإسرائيليين ضمن الإعفاء من التأشيرة.", "אין צורך בהגשה מוקדמת לישראלים במסלול הפטור."),
      restrictions: [
        p("Registration with the migration authorities is required; hotels normally do it.", "التسجيل لدى سلطات الهجرة إلزامي؛ وعادةً تقوم به الفنادق.", "חובה להירשם ברשויות ההגירה; בדרך כלל בית המלון עושה זאת."),
        p("No work or paid activity on visa-free entry.", "لا عمل ولا نشاط مدفوع مع الدخول بدون تأشيرة.", "אין לעבוד או לעסוק בפעילות בתשלום בכניסה ללא ויזה."),
      ],
      sources: [fcdo("russia", "Russia"), NSC],
    },
  },
  jewish: {
    cities: [{
      k: "moscow", r: "europe", country: "ru", form: "Moscow, Russia", advisory,
      n: MOW, c: p("Russia", "روسيا", "רוסיה"),
      q: p("Kitay-gorod around the Choral Synagogue is the historic centre; Maryina Roshcha in the north is home to a large community centre.", "حي كيتاي غورود حول الكنيس الكورالي هو المركز التاريخي؛ وفي ماريينا روشا شمالاً مركز جالية كبير.", "קיטאי-גורוד סביב בית הכנסת הכוראלי הוא המרכז ההיסטורי; במרינה רושצ׳ה שבצפון שוכן מרכז קהילתי גדול."),
      sites: [
        { n: p("Moscow Choral Synagogue", "كنيس موسكو الكورالي", "בית הכנסת הכוראלי של מוסקבה"), d: p("Opened in 1906, the city's main historic synagogue", "افتُتح عام 1906، الكنيس التاريخي الرئيسي في المدينة", "נפתח ב-1906, בית הכנסת ההיסטורי המרכזי של העיר") },
        { n: p("Jewish Museum and Tolerance Center", "المتحف اليهودي ومركز التسامح", "המוזיאון היהודי ומרכז הסובלנות"), d: p("Large interactive museum in the Bakhmetevsky Garage (2012)", "متحف تفاعلي كبير في مرآب باخميتيفسكي (2012)", "מוזיאון אינטראקטיבי גדול במוסך בחמטייבסקי (2012)"), href: "https://www.jewish-museum.ru/en/" },
        { n: p("Maryina Roshcha Jewish Community Centre", "مركز الجالية اليهودية في ماريينا روشا", "המרכז הקהילתי היהודי במרינה רושצ׳ה"), d: p("Synagogue and community centre in the north of the city", "كنيس ومركز للجالية في شمال المدينة", "בית כנסת ומרכז קהילתי בצפון העיר") },
      ],
      kosher: p("Kosher shops and restaurants exist around the community centres; confirm current supervision locally.", "توجد متاجر ومطاعم كوشير حول مراكز الجالية؛ تأكد من الإشراف الحالي محلياً.", "יש חנויות ומסעדות כשרות סביב המרכזים הקהילתיים; ודאו את ההשגחה העדכנית במקום."),
      tip: p("Read the current travel advisories before planning any visit.", "اقرأ تحذيرات السفر الحالية قبل التخطيط لأي زيارة.", "קראו את אזהרות המסע העדכניות לפני תכנון ביקור."),
      links: [{ l: "Jewish Museum Moscow", href: "https://www.jewish-museum.ru/en/" }, CHABAD, NSC],
      checked: CHECKED,
    }],
    places: {
      moscow: { img: "jw/moscow", cap: "Moscow Choral Synagogue", lat: 55.7553, lon: 37.6371,
        where: p("Kitay-gorod, a short walk east of Red Square, on Bolshoy Spasoglinishchevsky Lane.", "حي كيتاي غورود، على مسافة قصيرة شرق الساحة الحمراء، في زقاق بولشوي سباسوغلينيشيفسكي.", "קיטאי-גורוד, הליכה קצרה מזרחית לכיכר האדומה, בסמטת בולשוי ספסוגלינישצ׳בסקי."),
        go: p("Metro to Kitay-gorod, then a 5-minute walk.", "المترو إلى كيتاي غورود، ثم 5 دقائق مشياً.", "מטרו לתחנת קיטאי-גורוד, ואז 5 דקות הליכה."),
        food: [
          { n: "Community kosher services", d: p("Kosher food via the community centres and Chabad, ask ahead", "طعام كوشير عبر مراكز الجالية وحاباد، بالسؤال المسبق", "אוכל כשר דרך המרכזים הקהילתיים וחב״ד, בתיאום מראש"), area: "Moscow", tag: "order", href: "https://www.chabad.org/" },
        ] },
    },
  },
  search: {
    airports: [
      { code: "SVO", city: MOW, name: p("Sheremetyevo", "مطار شيريميتيفو", "שרמטייבו") },
      { code: "DME", city: MOW, name: p("Domodedovo", "مطار دوموديدوفو", "דומודדובו") },
      { code: "LED", city: LED, name: p("Pulkovo", "مطار بولكوفو", "פולקובו") },
    ],
    cities: [p("Kazan", "قازان", "קאזאן"), p("Sochi", "سوتشي", "סוצ׳י")],
  },
};
