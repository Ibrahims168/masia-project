import { p } from "@/lib/i18n";
import type { CountryEntry } from "../types";
import { CHECKED, DOC_PASSPORT, DOC_RETURN, DOC_HOTEL, fcdo } from "./shared";

const MAHE = p("Mahé", "ماهي", "מאהה");
const PRASLIN = p("Praslin", "براسلين", "פראסלין");
const DIGUE = p("La Digue", "لا ديغ", "לה דיג");

const TA = p("Free visitor's permit on arrival; apply online for the Travel Authorisation before you fly.", "تصريح زائر مجاني عند الوصول؛ قدّم طلب تصريح السفر عبر الإنترنت قبل السفر.", "אשרת מבקר חינם בהגעה; הגישו באתר בקשה לאישור נסיעה (Travel Authorisation) לפני הטיסה.");
const STAY = p("Up to 30 days (extendable)", "حتى 30 يوماً (قابلة للتمديد)", "עד 30 יום (ניתן להארכה)");

export const seychelles: CountryEntry = {
  iso: "sc",
  name: p("Seychelles", "سيشل", "איי סיישל"),
  dest: {
    k: "seychelles", country: "sc", r: "africa", img: "dest/seychelles", form: "Mahé, Seychelles", tz: "UTC+4", zone: "Indian/Mahe",
    n: p("Seychelles", "سيشل", "איי סיישל"),
    c: p("Mahé · Praslin · La Digue", "ماهي · براسلين · لا ديغ", "מאהה · פראסלין · לה דיג"),
    b: p("Apr – May · Oct – Nov", "أبريل – مايو · أكتوبر – نوفمبر", "אפר׳ – מאי · אוק׳ – נוב׳"),
    d: p("Granite boulders, powder-white beaches and jungle-covered islands in the Indian Ocean, a direct flight from Tel Aviv.",
      "صخور غرانيتية وشواطئ بيضاء ناعمة وجزر تكسوها الغابات في المحيط الهندي، على بعد رحلة مباشرة من تل أبيب.",
      "סלעי גרניט, חופים לבנים ואיים מכוסי ג׳ונגל באוקיינוס ההודי, במרחק טיסה ישירה מתל אביב."),
    intro: p("A honeymoon favourite that works for families too: hop by ferry from Mahé to Praslin's Vallée de Mai and Anse Lazio, then cycle around La Digue to Anse Source d'Argent, one of the most photographed beaches in the world.",
      "وجهة مفضلة لشهر العسل تناسب العائلات أيضاً: تنقّل بالعبّارة من ماهي إلى وادي ماي وشاطئ أنس لازيو في براسلين، ثم تجوّل بالدراجة في لا ديغ حتى شاطئ أنس سورس دارجان، أحد أكثر الشواطئ تصويراً في العالم.",
      "יעד אהוב לירח דבש שמתאים גם למשפחות: מעבורת ממאהה לפראסלין, לעמק ואלה דה מאי ולחוף אנס לאציו, ואז סיבוב באופניים בלה דיג עד אנס סורס ד׳ארז׳ן, אחד החופים המצולמים בעולם."),
    cur: p("Seychelles rupee (SCR); euros widely accepted", "الروبية السيشلية (SCR)؛ واليورو مقبول على نطاق واسع", "רופי סיישלי (SCR); יורו מתקבל כמעט בכל מקום"),
    cities: [MAHE, PRASLIN, DIGUE],
    hotels: ["Four Seasons Resort Seychelles", "Raffles Seychelles", "Constance Lémuria", "Le Domaine de L'Orangeraie", "Kempinski Seychelles"],
    sights: [
      p("Anse Source d'Argent, La Digue", "شاطئ أنس سورس دارجان، لا ديغ", "אנס סורס ד׳ארז׳ן, לה דיג"),
      p("Vallée de Mai (UNESCO), Praslin", "وادي ماي (يونسكو)، براسلين", "ואלה דה מאי (אונסק״ו), פראסלין"),
      p("Anse Lazio, Praslin", "شاطئ أنس لازيو، براسلين", "אנס לאציו, פראסלין"),
      p("Beau Vallon beach, Mahé", "شاطئ بو فالون، ماهي", "חוף בו ואלון, מאהה"),
      p("Morne Seychellois National Park", "منتزه مورن سيشلوا الوطني", "הפארק הלאומי מורן סיישלואה"),
      p("Giant tortoises of Curieuse Island", "السلاحف العملاقة في جزيرة كوريوز", "הצבים הענקיים באי קוריוז"),
    ],
    airport: "Mahé – Seychelles International (SEZ)",
    airports: [{ code: "SEZ", city: MAHE }],
    around: p("Fast ferries (Cat Cocos) link Mahé, Praslin and La Digue; rent a small car on Mahé and Praslin (they drive on the left), and a bicycle on La Digue.",
      "العبّارات السريعة (Cat Cocos) تربط ماهي وبراسلين ولا ديغ؛ استأجر سيارة صغيرة في ماهي وبراسلين (القيادة على اليسار)، ودراجة في لا ديغ.",
      "מעבורות מהירות (Cat Cocos) מחברות בין מאהה, פראסלין ולה דיג; שוכרים רכב קטן במאהה ובפראסלין (נוהגים בצד שמאל), ואופניים בלה דיג."),
    tip: p("Book island-hopping ferries and boutique hotels on La Digue early: rooms are few.", "احجز عبّارات التنقل بين الجزر والفنادق الصغيرة في لا ديغ مبكراً: الغرف قليلة.", "הזמינו מוקדם את המעבורות בין האיים ואת המלונות הקטנים בלה דיג: יש מעט חדרים."),
    tips: [
      p("The seasons change in April–May and October–November: calm seas and the clearest water for snorkelling.", "يتبدل الموسم في أبريل–مايو وأكتوبر–نوفمبر: بحر هادئ وأصفى مياه للغطس.", "העונות מתחלפות באפריל–מאי ובאוקטובר–נובמבר: ים רגוע והמים הצלולים ביותר לשנורקלינג."),
      p("Prices are high: self-catering villas and local take-aways keep costs down.", "الأسعار مرتفعة: الفيلات ذاتية الخدمة والوجبات المحلية الجاهزة تخفض التكاليف.", "המחירים גבוהים: וילות עם מטבח ואוכל מקומי בטייק אווי חוסכים הרבה."),
    ],
    flags: ["sc"], visa: "seychelles", checked: CHECKED, isNew: true,
    travel: { direct: "yes", hours: "5.5–6", airlines: ["Air Seychelles", "Arkia"], meal: "80–180", taxi: "60–150", hotel: "900–2,500",
      note: p("Air Seychelles flies direct about once a week, with extra Israeli flights in the holiday seasons.", "تسيّر Air Seychelles رحلة مباشرة نحو مرة أسبوعياً، مع رحلات إسرائيلية إضافية في مواسم العطل.", "אייר סיישל טסה ישירות בערך פעם בשבוע, ובעונות החגים יש טיסות ישראליות נוספות.") },
    good: { plug: "G · 240V", adapter: true,
      lang: p("Seychellois Creole, English and French", "الكريولية السيشلية والإنجليزية والفرنسية", "קריאולית סיישלית, אנגלית וצרפתית"),
      tip: p("Not expected; 5–10% for good service is appreciated", "غير متوقعة؛ 5–10% مقابل خدمة جيدة مقدّرة", "לא חובה; 5–10% על שירות טוב מתקבלים בברכה") },
    fit: { who: [3, 3, 2, 1, 1, 1], vibe: [3, 0, 0, 3, 3, 0], len: [1, 3, 3, 1], stay: [0, 1, 3, 3], minBudget: 2 },
    seasons: "gggbbggggbbg",
  },
  visa: {
    k: "seychelles", img: "dest/seychelles", flag: "sc", form: "Mahé, Seychelles", r: "africa",
    n: p("Seychelles", "سيشل", "איי סיישל"),
    links: [{ l: "Seychelles Travel Authorisation (official)", href: "https://seychelles.govtas.com/" }],
    extra: p("No visa for any nationality: a free visitor's permit is issued on arrival. Every traveller must first get a Travel Authorisation online, which airlines check before boarding. Carry your return ticket and hotel booking.",
      "لا تأشيرة لأي جنسية: يُمنح تصريح زائر مجاني عند الوصول. يجب على كل مسافر الحصول أولاً على تصريح سفر عبر الإنترنت، تتحقق منه شركات الطيران قبل الصعود. احمل تذكرة العودة وحجز الفندق.",
      "אין צורך בוויזה לאף אזרחות: אשרת מבקר חינם ניתנת בהגעה. כל נוסע חייב לקבל קודם אישור נסיעה (Travel Authorisation) באתר, וחברות התעופה בודקות אותו לפני העלייה למטוס. החזיקו כרטיס חזור והזמנת מלון."),
    rules: { il: { s: "evisa", stay: STAY, note: TA }, us: { s: "evisa", stay: STAY, note: TA }, gb: { s: "evisa", stay: STAY, note: TA }, de: { s: "evisa", stay: STAY, note: TA },
      fr: { s: "evisa", stay: STAY, note: TA }, jo: { s: "evisa", stay: STAY, note: TA }, ae: { s: "evisa", stay: STAY, note: TA }, ru: { s: "evisa", stay: STAY, note: TA },
      ps: { s: "evisa", stay: STAY, note: TA }, eg: { s: "evisa", stay: STAY, note: TA }, tr: { s: "evisa", stay: STAY, note: TA } },
    il: {
      checked: CHECKED, level: "secondary",
      auth: p("Seychelles Travel Authorisation, applied for online before the flight", "تصريح السفر إلى سيشل، يُطلب عبر الإنترنت قبل الرحلة", "אישור נסיעה לסיישל, מוגשת באתר לפני הטיסה"),
      stay: p("Visitor's permit for up to 30 days, extendable to 3 months", "تصريح زائر حتى 30 يوماً، قابل للتمديد حتى 3 أشهر", "אשרת מבקר עד 30 יום, ניתנת להארכה עד 3 חודשים"),
      passport: p("Valid for your whole stay; we recommend at least 6 months left.", "صالح طوال مدة الإقامة؛ ننصح بأن تتبقى 6 أشهر على الأقل.", "בתוקף לכל תקופת השהייה; מומלץ שיישארו לפחות 6 חודשים."),
      docs: [DOC_PASSPORT, p("Approved Travel Authorisation", "تصريح سفر موافق عليه", "אישור נסיעה מאושר"), DOC_RETURN, DOC_HOTEL],
      processing: p("Usually approved within a few days; apply at least a week before the flight.", "تصدر الموافقة عادةً خلال أيام قليلة؛ قدّم الطلب قبل الرحلة بأسبوع على الأقل.", "האישור ניתן בדרך כלל תוך כמה ימים; הגישו לפחות שבוע לפני הטיסה."),
      restrictions: [
        p("Unofficial Travel Authorisation sites charge several times the government fee: apply only on the official portal.", "مواقع تصريح السفر غير الرسمية تفرض أضعاف الرسوم الحكومية: قدّم الطلب فقط على البوابة الرسمية.", "אתרים לא רשמיים לאישור הנסיעה גובים פי כמה מהאגרה הממשלתית: הגישו רק באתר הרשמי."),
      ],
      sources: [
        { l: "Seychelles Travel Authorisation", href: "https://seychelles.govtas.com/" },
        fcdo("seychelles/entry-requirements", "Seychelles"),
      ],
    },
  },
  search: {
    airports: [{ code: "SEZ", city: MAHE, name: p("Seychelles International", "مطار سيشل الدولي", "נמל התעופה הבינלאומי של סיישל") }],
    cities: [PRASLIN, DIGUE],
  },
};
