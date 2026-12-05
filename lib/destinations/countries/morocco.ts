import { p } from "@/lib/i18n";
import type { CountryEntry } from "../types";
import { CHECKED, PASS_6M, DOC_PASSPORT, DOC_RETURN, DOC_HOTEL, fcdo, NSC, CHABAD } from "./shared";

const RAK = p("Marrakech", "مراكش", "מרקש");
const CMN = p("Casablanca", "الدار البيضاء", "קזבלנקה");
const FEZ = p("Fez", "فاس", "פס");

export const morocco: CountryEntry = {
  iso: "ma",
  name: p("Morocco", "المغرب", "מרוקו"),
  dest: {
    k: "morocco", country: "ma", r: "africa", img: "dest/morocco", form: "Marrakech, Morocco", tz: "UTC+1", zone: "Africa/Casablanca",
    n: p("Morocco", "المغرب", "מרוקו"),
    c: p("Marrakech · Fez · Casablanca · Chefchaouen", "مراكش · فاس · الدار البيضاء · شفشاون", "מרקש · פס · קזבלנקה · שפשאון"),
    b: p("Mar – May · Sep – Nov", "مارس – مايو · سبتمبر – نوفمبر", "מרץ – מאי · ספט׳ – נוב׳"),
    d: p("Riads and souks in Marrakech, the blue town of Chefchaouen, Sahara dunes and the mellahs where Moroccan Jews lived for centuries.",
      "رياضات وأسواق مراكش، ومدينة شفشاون الزرقاء، وكثبان الصحراء، والملاحات التي عاش فيها يهود المغرب لقرون.",
      "ריאדים ושווקים במרקש, העיר הכחולה שפשאון, דיונות הסהרה והמלאחים שבהם חיו יהודי מרוקו מאות שנים."),
    intro: p("For many Israeli families Morocco is a roots trip: the mellahs of Marrakech and Fez, the hillulot at tzaddikim's graves and Casablanca's Jewish museum, combined with riads, mountain villages and a night in the desert.",
      "بالنسبة لعائلات إسرائيلية كثيرة، المغرب رحلة إلى الجذور: ملاحات مراكش وفاس، والهيلولوت عند قبور الصديقين، والمتحف اليهودي في الدار البيضاء، مع الرياضات والقرى الجبلية وليلة في الصحراء.",
      "עבור משפחות ישראליות רבות מרוקו היא טיול שורשים: המלאחים של מרקש ופס, ההילולות בקברי הצדיקים והמוזיאון היהודי בקזבלנקה, יחד עם ריאדים, כפרי הרים ולילה במדבר."),
    cur: p("Moroccan dirham (MAD)", "الدرهم المغربي (MAD)", "דירהם מרוקאי (MAD)"),
    cities: [RAK, FEZ, CMN, p("Chefchaouen", "شفشاون", "שפשאון"), p("Essaouira", "الصويرة", "אסווירה")],
    hotels: ["La Mamounia", "Royal Mansour Marrakech", "Mandarin Oriental, Marrakech", "Riad Fès", "Four Seasons Hotel Casablanca"],
    sights: [
      p("Jemaa el-Fnaa & the souks, Marrakech", "ساحة جامع الفنا والأسواق، مراكش", "כיכר ג׳אמע אל-פנא והשווקים, מרקש"),
      p("Jardin Majorelle", "حديقة ماجوريل", "גני מז׳ורל"),
      p("Fez el-Bali medina & the tanneries", "مدينة فاس البالي والمدابغ", "המדינה של פס אל-באלי ובורסקאות העורות"),
      p("Chefchaouen, the blue town", "شفشاون، المدينة الزرقاء", "שפשאון, העיר הכחולה"),
      p("Hassan II Mosque, Casablanca", "مسجد الحسن الثاني، الدار البيضاء", "מסגד חסן השני, קזבלנקה"),
      p("Sahara night at Merzouga", "ليلة في الصحراء في مرزوكة", "לילה בסהרה במרזוגה"),
    ],
    airport: "Marrakech Menara (RAK) · Casablanca Mohammed V (CMN) · Fez (FEZ)",
    airports: [{ code: "RAK", city: RAK }, { code: "CMN", city: CMN }, { code: "FEZ", city: FEZ }],
    around: p("Al Boraq high-speed trains (Tangier–Casablanca) and ONCF trains between cities; petit taxis in town (agree the fare or ask for the meter); a driver for the desert and the Atlas.",
      "قطارات البراق السريعة (طنجة–الدار البيضاء) وقطارات ONCF بين المدن؛ وسيارات الأجرة الصغيرة داخل المدن (اتفق على السعر أو اطلب العدّاد)؛ وسائق للصحراء والأطلس.",
      "רכבות אל-בוראק המהירות (טנג׳יר–קזבלנקה) ורכבות ONCF בין הערים; מוניות קטנות בעיר (סכמו מחיר או בקשו מונה); נהג למדבר ולאטלס."),
    tip: p("Israeli passport holders apply for an e-visa online before the trip; allow a few weeks.", "يتقدم حاملو الجواز الإسرائيلي بطلب تأشيرة إلكترونية عبر الإنترنت قبل الرحلة؛ خصص بضعة أسابيع.", "בעלי דרכון ישראלי מגישים בקשה לוויזה אלקטרונית לפני הטיול; השאירו כמה שבועות."),
    tips: [
      p("Dress modestly in the medinas and the countryside.", "التزم باللباس المحتشم في المدن القديمة والأرياف.", "התלבשו בצניעות במדינות (העיר העתיקה) ובכפרים."),
      p("Agree prices before guided tours and in the souks: bargaining is expected.", "اتفق على الأسعار قبل الجولات وفي الأسواق: المساومة متوقعة.", "סכמו מחיר לפני סיורים ובשווקים: מצופה להתמקח."),
    ],
    flags: ["ma"], popular: true, jewish: ["marrakech"], visa: "morocco", checked: CHECKED, isNew: true,
    travel: { direct: "no", hours: "7–9", airlines: [], via: "Europe (e.g. CDG, MAD, IST)", meal: "40–100", taxi: "15–40", transit: "3–5", hotel: "400–900",
      note: p("Direct flights from Israel have been suspended; we confirm current routes when quoting.", "عُلّقت الرحلات المباشرة من إسرائيل؛ نؤكد المسارات الحالية عند التسعير.", "הטיסות הישירות מישראל הופסקו; אנחנו מאשרים את המסלולים העדכניים בהצעת המחיר.") },
    good: { plug: "C · E · 220V", adapter: false,
      lang: p("Arabic and Amazigh (French widely spoken)", "العربية والأمازيغية (والفرنسية منتشرة)", "ערבית ואמזיגית (צרפתית נפוצה)"),
      tip: p("About 10% in restaurants; small tips for guides and porters", "نحو 10% في المطاعم؛ إكراميات صغيرة للمرشدين والحمالين", "כ-10% במסעדות; טיפ קטן למדריכים ולסבלים") },
    fit: { who: [3, 3, 3, 3, 2, 3], vibe: [2, 3, 3, 3, 3, 1], len: [2, 3, 3, 2], stay: [2, 3, 3, 3], minBudget: 1 },
    seasons: "ggbbbglgbbbg",
  },
  visa: {
    k: "morocco", img: "dest/morocco", flag: "ma", form: "Marrakech, Morocco", r: "africa",
    n: p("Morocco", "المغرب", "מרוקו"),
    links: [{ l: "Morocco e-Visa (acces-maroc)", href: "https://www.acces-maroc.ma/" }],
    extra: p("Apply only on the official portal acces-maroc.ma; agencies online often add large service fees.", "قدّم الطلب فقط عبر البوابة الرسمية acces-maroc.ma؛ الوكالات الإلكترونية تضيف غالباً رسوماً كبيرة.", "הגישו רק בפורטל הרשמי acces-maroc.ma; סוכנויות באינטרנט מוסיפות לרוב עמלות גבוהות."),
    rules: {
      il: { s: "evisa", stay: p("Up to 30 days", "حتى 30 يوماً", "עד 30 יום"), note: p("Apply for the Moroccan e-visa online before you fly; the fee is shown on the official portal.", "قدّم طلب التأشيرة الإلكترونية المغربية قبل السفر؛ والرسوم معروضة على البوابة الرسمية.", "הגישו בקשה לוויזה האלקטרונית של מרוקו לפני הטיסה; העלות מוצגת בפורטל הרשמי.") },
      gb: { s: "free", stay: D90() }, us: { s: "free", stay: D90() }, de: { s: "free", stay: D90() }, fr: { s: "free", stay: D90() },
    },
    il: {
      checked: CHECKED, level: "secondary",
      auth: p("Moroccan e-visa (electronic visa), applied for online", "التأشيرة الإلكترونية المغربية، بطلب عبر الإنترنت", "ויזה אלקטרונית למרוקו, בהגשה מקוונת"),
      stay: p("Up to 30 days per entry", "حتى 30 يوماً لكل دخول", "עד 30 יום בכל כניסה"),
      passport: PASS_6M,
      docs: [DOC_PASSPORT, p("Approved e-visa (printed)", "التأشيرة الإلكترونية الموافق عليها (مطبوعة)", "הוויזה האלקטרונית המאושרת (מודפסת)"), DOC_RETURN, DOC_HOTEL],
      processing: p("Reported at several days to a few weeks: apply at least 3–4 weeks before the trip.", "تشير التقارير إلى بضعة أيام حتى بضعة أسابيع: قدّم الطلب قبل الرحلة بـ3–4 أسابيع على الأقل.", "לפי הדיווחים, מכמה ימים ועד כמה שבועות: הגישו לפחות 3–4 שבועות לפני הטיול."),
      restrictions: [p("The fee and conditions shown on the official portal at the time of application are what apply.", "الرسوم والشروط المعروضة على البوابة الرسمية وقت الطلب هي المعتمدة.", "העלות והתנאים שמופיעים בפורטל הרשמי בזמן ההגשה הם הקובעים.")],
      sources: [{ l: "acces-maroc.ma", href: "https://www.acces-maroc.ma/" }, fcdo("morocco", "Morocco"), NSC],
    },
  },
  jewish: {
    cities: [{
      k: "marrakech", r: "africa", country: "ma", form: "Marrakech, Morocco",
      n: p("Marrakech, Fez & Casablanca", "مراكش وفاس والدار البيضاء", "מרקש, פס וקזבלנקה"), c: p("Morocco", "المغرب", "מרוקו"),
      q: p("The mellahs (Jewish quarters) of Marrakech and Fez, and Casablanca, today home to the largest Jewish community in the Arab world.", "الملاحات (الأحياء اليهودية) في مراكش وفاس، والدار البيضاء التي تضم اليوم أكبر جالية يهودية في العالم العربي.", "המלאחים (הרבעים היהודיים) של מרקש ופס, וקזבלנקה, שבה כיום הקהילה היהודית הגדולה בעולם הערבי."),
      sites: [
        { n: p("Slat al-Azama Synagogue, Marrakech", "كنيس صلاة العزامة، مراكش", "בית הכנסת צלאת אל-עזמה, מרקש"), d: p("Historic synagogue in the Mellah, founded by exiles from Spain", "كنيس تاريخي في الملاح، أسسه المنفيون من إسبانيا", "בית כנסת היסטורי במלאח, שייסדו מגורשי ספרד") },
        { n: p("Miara Jewish Cemetery, Marrakech", "المقبرة اليهودية ميعارة، مراكش", "בית העלמין היהודי מיערה, מרקש"), d: p("Large historic cemetery with the graves of rabbis and tzaddikim", "مقبرة تاريخية كبيرة تضم قبور حاخامات وصديقين", "בית עלמין היסטורי גדול עם קברי רבנים וצדיקים") },
        { n: p("Ibn Danan Synagogue, Fez", "كنيس ابن دنان، فاس", "בית הכנסת אבן דנאן, פס"), d: p("17th-century synagogue in the Fez mellah, restored", "كنيس من القرن السابع عشر في ملاح فاس، بعد ترميمه", "בית כנסת מהמאה ה-17 במלאח של פס, משוחזר") },
        { n: p("Museum of Moroccan Judaism, Casablanca", "متحف التراث اليهودي المغربي، الدار البيضاء", "המוזיאון ליהדות מרוקו, קזבלנקה"), d: p("Opened in 1997, the first Jewish museum in the Arab world", "افتُتح عام 1997، أول متحف يهودي في العالم العربي", "נפתח ב-1997, המוזיאון היהודי הראשון בעולם הערבי") },
      ],
      kosher: p("Casablanca has kosher restaurants and butchers; in Marrakech and Fez, kosher meals are arranged through Chabad and the community.", "في الدار البيضاء مطاعم وملاحم كوشير؛ وفي مراكش وفاس تُرتب الوجبات الكوشير عبر حاباد والجالية.", "בקזבלנקה יש מסעדות ואטליזים כשרים; במרקש ובפס הארוחות הכשרות מתואמות דרך חב״ד והקהילה."),
      shabbat: p("Shabbat services and meals in Casablanca and Marrakech through the community and Chabad; book ahead.", "صلوات ووجبات السبت في الدار البيضاء ومراكش عبر الجالية وحاباد؛ احجز مسبقاً.", "תפילות וסעודות שבת בקזבלנקה ובמרקש דרך הקהילה וחב״ד; הזמינו מראש."),
      itinerary: [
        p("Day 1: Casablanca, the Museum of Moroccan Judaism and a synagogue", "اليوم 1: الدار البيضاء ومتحف التراث اليهودي المغربي وكنيس", "יום 1: קזבלנקה, המוזיאון ליהדות מרוקו ובית כנסת"),
        p("Day 2: Fez mellah and the Ibn Danan Synagogue", "اليوم 2: ملاح فاس وكنيس ابن دنان", "יום 2: המלאח של פס ובית הכנסת אבן דנאן"),
        p("Day 3: Marrakech mellah, Slat al-Azama and the Miara cemetery", "اليوم 3: ملاح مراكش وصلاة العزامة ومقبرة ميعارة", "יום 3: המלאח של מרקש, צלאת אל-עזמה ובית העלמין מיערה"),
      ],
      tip: p("Hillulot at tzaddikim's graves draw large crowds on set dates: book transport and rooms early.", "تجذب الهيلولوت عند قبور الصديقين حشوداً كبيرة في مواعيد محددة: احجز التنقل والغرف مبكراً.", "ההילולות בקברי הצדיקים מושכות קהל גדול בתאריכים קבועים: הזמינו הסעות וחדרים מוקדם."),
      links: [CHABAD],
      checked: CHECKED,
    }],
    places: {
      marrakech: { img: "jw/marrakech", cap: "Slat al-Azama Synagogue", lat: 31.6215, lon: -7.9840,
        where: p("The Mellah lies south-east of Jemaa el-Fnaa, next to the Bahia Palace.", "يقع الملاح جنوب شرق ساحة جامع الفنا، بجوار قصر الباهية.", "המלאח שוכן דרום-מזרחית לכיכר ג׳אמע אל-פנא, ליד ארמון באהיה."),
        go: p("A 15-minute walk from Jemaa el-Fnaa, or a petit taxi to Place des Ferblantiers.", "15 دقيقة مشياً من جامع الفنا، أو سيارة أجرة صغيرة إلى ساحة الفربلانتيه.", "15 דקות הליכה מג׳אמע אל-פנא, או מונית קטנה לכיכר הפרבלנטיה."),
        food: [
          { n: "Chabad of Morocco", d: p("Shabbat meals and kosher food in Marrakech and Casablanca, to order", "وجبات السبت وطعام كوشير في مراكش والدار البيضاء، بالطلب", "סעודות שבת ואוכל כשר במרקש ובקזבלנקה, בהזמנה"), area: "Marrakech · Casablanca", tag: "order", href: "https://www.chabad.org/" },
          { n: "Casablanca kosher restaurants", d: p("Several supervised restaurants in the city: we confirm current ones for your dates", "عدة مطاعم خاضعة للإشراف في المدينة: نؤكد الحالية منها لمواعيدك", "כמה מסעדות בהשגחה בעיר: אנחנו מאשרים את הפעילות לתאריכים שלכם"), area: "Casablanca", tag: "k" },
        ] },
    },
  },
  search: {
    airports: [
      { code: "CMN", city: CMN, name: p("Mohammed V International", "مطار محمد الخامس الدولي", "נמל התעופה מוחמד החמישי") },
      { code: "FEZ", city: FEZ, name: p("Fès–Saïs Airport", "مطار فاس سايس", "נמל התעופה פס-סאיס") },
    ],
    cities: [p("Chefchaouen", "شفشاون", "שפשאון"), p("Essaouira", "الصويرة", "אסווירה"), p("Merzouga", "مرزوكة", "מרזוגה")],
  },
};

function D90() { return p("Up to 90 days", "حتى 90 يوماً", "עד 90 יום"); }
