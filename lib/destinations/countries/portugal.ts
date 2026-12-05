import { p } from "@/lib/i18n";
import type { CountryEntry } from "../types";
import { CHECKED, CHABAD } from "./shared";
import { schengenVisa } from "./schengen";

const LIS = p("Lisbon", "لشبونة", "ליסבון");
const OPO = p("Porto", "بورتو", "פורטו");

export const portugal: CountryEntry = {
  iso: "pt",
  name: p("Portugal", "البرتغال", "פורטוגל"),
  dest: {
    k: "portugal", country: "pt", r: "europe", img: "dest/portugal", form: "Lisbon, Portugal", tz: "UTC+0", zone: "Europe/Lisbon",
    n: p("Lisbon & Portugal", "لشبونة والبرتغال", "ליסבון ופורטוגל"),
    c: p("Lisbon · Porto · Sintra · Algarve", "لشبونة · بورتو · سينترا · الغارف", "ליסבון · פורטו · סינטרה · אלגרבה"),
    b: p("Apr – Jun · Sep – Oct", "أبريل – يونيو · سبتمبر – أكتوبر", "אפר׳ – יוני · ספט׳ – אוק׳"),
    d: p("Yellow trams up Lisbon's hills, Porto's riverside wine cellars, Sintra's palaces and the golden cliffs of the Algarve.",
      "ترام أصفر يصعد تلال لشبونة، وأقبية النبيذ على نهر بورتو، وقصور سينترا، ومنحدرات الغارف الذهبية.",
      "חשמליות צהובות במעלות ליסבון, מרתפי היין על הנהר בפורטו, הארמונות של סינטרה והצוקים הזהובים של האלגרבה."),
    intro: p("Portugal is easy and relaxed: Lisbon and Porto are walkable, the food is excellent value, and the Atlantic beaches are close. Its Jewish story, from the 1496 expulsion to today's revived communities, runs through the whole country.",
      "البرتغال سهلة ومريحة: لشبونة وبورتو مدينتان للمشي، والطعام ممتاز وبسعر جيد، وشواطئ الأطلسي قريبة. وتمتد قصتها اليهودية، من طرد عام 1496 حتى الجاليات المتجددة اليوم، في أنحاء البلاد.",
      "פורטוגל קלה ורגועה: ליסבון ופורטו הן ערים להליכה, האוכל מצוין ומשתלם, וחופי האוקיינוס האטלנטי קרובים. הסיפור היהודי שלה, מגירוש 1496 ועד הקהילות שהתחדשו היום, עובר בכל המדינה."),
    cur: p("Euro (EUR)", "اليورو (EUR)", "יורו (EUR)"),
    cities: [LIS, OPO, p("Sintra", "سينترا", "סינטרה"), p("Faro (Algarve)", "فارو (الغارف)", "פארו (אלגרבה)"), p("Évora", "إيفورا", "אבורה")],
    hotels: ["Four Seasons Hotel Ritz Lisbon", "Pestana Palace Lisboa", "Bairro Alto Hotel", "The Yeatman, Porto", "Pine Cliffs, a Luxury Collection Resort, Algarve"],
    sights: [
      p("Alfama, tram 28 & São Jorge Castle", "حي ألفاما والترام 28 وقلعة ساو جورج", "אלפמה, חשמלית 28 וטירת סאו ז׳ורז׳ה"),
      p("Belém Tower & Jerónimos Monastery", "برج بيليم ودير جيرونيموس", "מגדל בלם ומנזר ז׳רונימוש"),
      p("Pena Palace, Sintra", "قصر بينا، سينترا", "ארמון פנה, סינטרה"),
      p("Porto's Ribeira & the port wine cellars", "ريبيرا بورتو وأقبية نبيذ بورت", "הריביירה של פורטו ומרתפי יין הפורט"),
      p("Benagil sea cave, Algarve", "كهف بيناجيل البحري، الغارف", "מערת הים בנאז׳יל, אלגרבה"),
      p("Fado evening in Lisbon", "أمسية فادو في لشبونة", "ערב פאדו בליסבון"),
    ],
    airport: "Lisbon (LIS) · Porto (OPO) · Faro (FAO)",
    airports: [{ code: "LIS", city: LIS }, { code: "OPO", city: OPO }, { code: "FAO", city: p("Faro", "فارو", "פארו") }],
    around: p("Metro, trams and funiculars in Lisbon; Alfa Pendular trains to Porto (about 3 hours); a rental car for the Algarve.",
      "المترو والترام والقطارات المعلقة في لشبونة؛ وقطارات ألفا بيندولار إلى بورتو (نحو 3 ساعات)؛ وسيارة مستأجرة للغارف.",
      "מטרו, חשמליות ורכבלים בליסבון; רכבות אלפא פנדולר לפורטו (כ-3 שעות); רכב שכור לאלגרבה."),
    tip: p("Lisbon is very hilly with slippery stone pavements: bring comfortable shoes with grip.", "لشبونة كثيرة التلال وأرصفتها الحجرية زلقة: أحضر أحذية مريحة مانعة للانزلاق.", "ליסבון הררית מאוד והמדרכות מאבן חלקלקות: הביאו נעליים נוחות עם אחיזה טובה."),
    tips: [p("Book Pena Palace and the tram 28 early in the day to avoid long queues.", "احجز قصر بينا والترام 28 في الصباح الباكر لتجنب الطوابير الطويلة.", "צאו לארמון פנה ולחשמלית 28 מוקדם בבוקר כדי להימנע מתורים ארוכים.")],
    flags: ["pt"], popular: true, jewish: ["porto"], visa: "portugal", checked: CHECKED, isNew: true,
    travel: { direct: "seasonal", hours: "5–5.5", airlines: ["El Al", "TAP Air Portugal"], meal: "50–110", taxi: "30–60", transit: "7", hotel: "550–1,100" },
    good: { plug: "C · F · 230V", adapter: false,
      lang: p("Portuguese (English common in cities)", "البرتغالية (والإنجليزية شائعة في المدن)", "פורטוגזית (אנגלית נפוצה בערים)"),
      tip: p("5–10% in restaurants", "5–10% في المطاعم", "5–10% במסעדות") },
    fit: { who: [3, 3, 3, 3, 3, 3], vibe: [3, 3, 3, 2, 2, 2], len: [3, 3, 2, 1], stay: [2, 3, 3, 2], minBudget: 1 },
    seasons: "llgbbbggbbgl",
  },
  visa: schengenVisa("portugal", "dest/portugal", "pt", "Lisbon, Portugal", "europe", p("Portugal", "البرتغال", "פורטוגל"),
    p("Portugal is in Schengen: days here count toward the 90/180 limit together with France, Italy, Greece and the rest.", "البرتغال ضمن شنغن: الأيام هنا تُحسب ضمن حد 90/180 مع فرنسا وإيطاليا واليونان وغيرها.", "פורטוגל בשנגן: הימים כאן נספרים במסגרת 90/180 יחד עם צרפת, איטליה, יוון ושאר המדינות.")),
  jewish: {
    cities: [{
      k: "porto", r: "europe", country: "pt", form: "Lisbon, Portugal",
      n: p("Porto, Lisbon & Belmonte", "بورتو ولشبونة وبلمونتي", "פורטו, ליסבון ובלמונטה"), c: p("Portugal", "البرتغال", "פורטוגל"),
      q: p("Sephardic heritage across Portugal: active communities in Lisbon and Porto, a 15th-century synagogue in Tomar and the descendants of crypto-Jews in Belmonte.", "تراث سفاردي في أنحاء البرتغال: جاليات نشطة في لشبونة وبورتو، وكنيس من القرن الخامس عشر في تومار، وأحفاد اليهود المتخفّين في بلمونتي.", "מורשת ספרדית בכל פורטוגל: קהילות פעילות בליסבון ובפורטו, בית כנסת מהמאה ה-15 בטומר וצאצאי האנוסים בבלמונטה."),
      sites: [
        { n: p("Kadoorie Mekor Haim Synagogue, Porto", "كنيس كادوري مكور حاييم، بورتو", "בית הכנסת כדורי מקור חיים, פורטו"), d: p("Opened in 1938, the largest synagogue in the Iberian Peninsula", "افتُتح عام 1938، أكبر كنيس في شبه الجزيرة الإيبيرية", "נחנך ב-1938, בית הכנסת הגדול בחצי האי האיברי"), href: "https://www.comunidade-israelita-porto.org/" },
        { n: p("Shaaré Tikvá Synagogue, Lisbon", "كنيس شعاري تكفا، لشبونة", "בית הכנסת שערי תקווה, ליסבון"), d: p("Built in 1904, the main synagogue of the Lisbon community", "بُني عام 1904، الكنيس الرئيسي لجالية لشبونة", "נבנה ב-1904, בית הכנסת המרכזי של קהילת ליסבון"), href: "https://cilisboa.org/" },
        { n: p("Tomar Synagogue", "كنيس تومار", "בית הכנסת של טומר"), d: p("15th-century synagogue, now a small museum, about 1.5 hours from Lisbon", "كنيس من القرن الخامس عشر، اليوم متحف صغير، على بعد ساعة ونصف من لشبونة", "בית כנסת מהמאה ה-15, כיום מוזיאון קטן, כשעה וחצי מליסבון") },
        { n: p("Belmonte Jewish Museum", "المتحف اليهودي في بلمونتي", "המוזיאון היהודי בבלמונטה"), d: p("The story of the crypto-Jews who kept their traditions in secret for centuries", "قصة اليهود المتخفّين الذين حافظوا على تقاليدهم سراً لقرون", "סיפורם של האנוסים ששמרו על מסורתם בסתר מאות שנים") },
      ],
      kosher: p("Kosher meals and a kosher shop through the Lisbon and Porto communities and Chabad; order ahead.", "وجبات كوشير ومتجر كوشير عبر جاليتي لشبونة وبورتو وحاباد؛ اطلبها مسبقاً.", "ארוחות כשרות וחנות כשרה דרך הקהילות בליסבון ובפורטו וחב״ד; הזמינו מראש."),
      stay: p("In Porto, stay near Boavista to walk to the Kadoorie synagogue; in Lisbon, near Avenida da Liberdade for Shaaré Tikvá.", "في بورتو، أقيموا قرب بوافيستا لتمشوا إلى كنيس كادوري؛ وفي لشبونة قرب أفينيدا دا ليبردادي لكنيس شعاري تكفا.", "בפורטו, לינה ליד בואוויסטה מאפשרת ללכת לבית הכנסת כדורי; בליסבון, ליד שדרות ליברדאדה לשערי תקווה."),
      itinerary: [
        p("Day 1: Lisbon, Shaaré Tikvá and the old Jewish quarter of Alfama", "اليوم 1: لشبونة وكنيس شعاري تكفا والحي اليهودي القديم في ألفاما", "יום 1: ליסבון, שערי תקווה והרובע היהודי הישן באלפמה"),
        p("Day 2: Tomar synagogue on the way north", "اليوم 2: كنيس تومار في الطريق شمالاً", "יום 2: בית הכנסת של טומר בדרך צפונה"),
        p("Day 3: Porto, the Kadoorie synagogue and its museums", "اليوم 3: بورتو وكنيس كادوري ومتاحفه", "יום 3: פורטו, בית הכנסת כדורי והמוזיאונים שלו"),
      ],
      tip: p("Synagogue visits require booking ahead and ID at security.", "زيارة الكُنُس تتطلب حجزاً مسبقاً وإبراز الهوية عند التفتيش.", "ביקור בבתי הכנסת מחייב הזמנה מראש ותעודה מזהה בבידוק."),
      links: [{ l: "Comunidade Israelita do Porto", href: "https://www.comunidade-israelita-porto.org/" }, { l: "Comunidade Israelita de Lisboa", href: "https://cilisboa.org/" }, CHABAD],
      checked: CHECKED,
    }],
    places: {
      porto: { img: "jw/porto", cap: "Kadoorie Mekor Haim Synagogue", lat: 41.1600, lon: -8.6290,
        where: p("Boavista, on Rua de Guerra Junqueiro, about 2 km west of the old town.", "بوافيستا، في شارع غيرا جونكيرو، على بعد نحو 2 كم غرب البلدة القديمة.", "בואוויסטה, ברחוב גרה ז׳ונקיירו, כ-2 ק״מ מערבית לעיר העתיקה."),
        go: p("Metro to Casa da Música, then a 10-minute walk.", "المترو إلى كازا دا موزيكا، ثم 10 دقائق مشياً.", "מטרו לתחנת קאזה דה מוזיקה, ואז 10 דקות הליכה."),
        food: [
          { n: "Comunidade Israelita do Porto", d: p("Kosher meals and shop run by the community, order ahead", "وجبات ومتجر كوشير تديرها الجالية، بالطلب المسبق", "ארוחות וחנות כשרה בניהול הקהילה, בהזמנה מראש"), area: "Porto", tag: "order", href: "https://www.comunidade-israelita-porto.org/" },
          { n: "Comunidade Israelita de Lisboa", d: p("Community services and kosher information in Lisbon", "خدمات الجالية ومعلومات الكوشير في لشبونة", "שירותי קהילה ומידע על כשרות בליסבון"), area: "Lisbon", tag: "order", href: "https://cilisboa.org/" },
          { n: "Chabad Lisbon", d: p("Shabbat meals to order", "وجبات السبت بالطلب", "סעודות שבת בהזמנה"), area: "Lisbon", tag: "order", href: "https://www.chabad.org/" },
        ] },
    },
  },
  search: {
    airports: [
      { code: "OPO", city: OPO, name: p("Francisco Sá Carneiro Airport", "مطار فرانسيسكو سا كارنيرو", "נמל התעופה פרנסישקו סא קרניירו") },
      { code: "FAO", city: p("Faro", "فارو", "פארו"), name: p("Faro Airport", "مطار فارو", "נמל התעופה פארו") },
    ],
    cities: [p("Sintra", "سينترا", "סינטרה"), p("Algarve", "الغارف", "אלגרבה"), p("Évora", "إيفورا", "אבורה")],
  },
};
