import { p, t } from "./i18n";

// ---- Reviews ---------------------------------------------------------------------
// Real reviews from Masia's travellers, published with their permission. Text is kept exactly as written.
// To add one: copy a line below. lang = the language it was written in (shown as written, not translated);
// tr = translations shown when the visitor picks another language (the original stays one tap away, marked "translated");
// title = a short headline taken from the review's own words; to = destination flags (public/flags/<code>.svg),
// empty when the trip isn't tied to one country; from = city, may be ""; date = "YYYY-MM" of the trip, optional.
// The FIRST review is shown large (featured).
export const REVIEWS_ARE_SAMPLES = false;

export type RLang = "ar" | "en" | "he";
type Tr = { title: string; text: string; trip?: string; from?: string };
export type Review = { name: string; from: string; trip: string; rating: number; date?: string; lang: RLang; title: string; text: string; to: string[]; tr?: Partial<Record<RLang, Tr>> };
export const REVIEWS: Review[] = [
  { name: "Noa S.", from: "Tel Aviv", trip: "Flight & Hotel Package", to: [], rating: 5, lang: "en",
    title: "Loved how easy everything was",
    text: "Loved how easy everything was. I didn't have to spend hours comparing flights and hotels myself.",
    tr: { he: { title: "הייתי מאוד מרוצה מכמה שהכל היה פשוט", text: "הייתי מאוד מרוצה מכמה שהכל היה פשוט. לא הייתי צריכה לבזבז שעות על השוואת טיסות ומלונות בעצמי.", trip: "חבילת טיסה ומלון", from: "תל אביב" },
          ar: { title: "أحببت كم كان كل شيء سهلاً", text: "أحببت كم كان كل شيء سهلاً. لم أضطر لقضاء ساعات في مقارنة الرحلات والفنادق بنفسي.", trip: "باقة طيران وفندق", from: "تل أبيب" } } },
  { name: "Michelle C.", from: "", trip: "Seoul, South Korea", to: ["kr"], rating: 5, lang: "en",
    title: "Such an incredible experience!",
    text: "Such an incredible experience! Our hotel in Seoul was in a great location, and the booking process was really easy.",
    tr: { he: { title: "חוויה מדהימה!", text: "חוויה מדהימה! המלון שלנו בסיאול היה במיקום מעולה, ותהליך ההזמנה היה ממש קל.", trip: "סיאול, דרום קוריאה" },
          ar: { title: "تجربة رائعة!", text: "تجربة رائعة! كان فندقنا في سيول في موقع ممتاز، وكانت عملية الحجز سهلة جداً.", trip: "سيول، كوريا الجنوبية" } } },
  { name: "Lina N.", from: "", trip: "Bali Honeymoon, Indonesia", to: ["id"], rating: 5, lang: "en",
    title: "Everything we hoped for",
    text: "Our honeymoon was everything we hoped for. Beautiful resorts, amazing scenery and a very well-planned itinerary.",
    tr: { he: { title: "כל מה שקיווינו לו", text: "ירח הדבש שלנו היה כל מה שקיווינו לו. אתרי נופש יפהפיים, נופים מדהימים ומסלול מתוכנן היטב.", trip: "ירח דבש בבאלי, אינדונזיה" },
          ar: { title: "كل ما تمنيناه", text: "كان شهر العسل كل ما تمنيناه. منتجعات جميلة ومناظر مذهلة وبرنامج رحلة مخطط بعناية.", trip: "شهر عسل في بالي، إندونيسيا" } } },
  { name: "Sharon L.", from: "", trip: "Italy & France Family Trip", to: ["it", "fr"], rating: 5, lang: "en",
    title: "Really appreciated their patience",
    text: "Traveling with children can be stressful, but they made planning much easier. Really appreciated their patience.",
    tr: { he: { title: "ממש הערכתי את הסבלנות שלהם", text: "לטייל עם ילדים יכול להיות מלחיץ, אבל הם הפכו את התכנון להרבה יותר קל. ממש הערכתי את הסבלנות שלהם.", trip: "טיול משפחתי באיטליה וצרפת" },
          ar: { title: "قدّرت صبرهم كثيراً", text: "السفر مع الأطفال قد يكون مرهقاً، لكنهم جعلوا التخطيط أسهل بكثير. قدّرت صبرهم كثيراً.", trip: "رحلة عائلية إلى إيطاليا وفرنسا" } } },
  { name: "Daniel M.", from: "Jerusalem", trip: "Thailand Vacation", to: ["th"], rating: 5, lang: "en",
    title: "Everything was well organized",
    text: "Everything was well organized, from the flights to the hotel. Communication was easy and they answered all my questions. Would definitely book with Maisa again.",
    tr: { he: { title: "הכל היה מאורגן היטב", text: "הכל היה מאורגן היטב, מהטיסות ועד המלון. התקשורת הייתה קלה והם ענו על כל השאלות שלי. בהחלט אזמין שוב דרך Masia.", trip: "חופשה בתאילנד", from: "ירושלים" },
          ar: { title: "كان كل شيء منظماً جيداً", text: "كان كل شيء منظماً جيداً، من الرحلات حتى الفندق. التواصل كان سهلاً وأجابوا على كل أسئلتي. بالتأكيد سأحجز مع Masia مرة أخرى.", trip: "عطلة في تايلاند", from: "القدس" } } },
  { name: "Michael R.", from: "Haifa", trip: "Georgia Vacation", to: ["ge"], rating: 5, lang: "en",
    title: "Good prices and excellent service",
    text: "Good prices and excellent service. I especially appreciated the quick responses on WhatsApp.",
    tr: { he: { title: "מחירים טובים ושירות מצוין", text: "מחירים טובים ושירות מצוין. במיוחד הערכתי את התגובות המהירות בוואטסאפ.", trip: "חופשה בגאורגיה", from: "חיפה" },
          ar: { title: "أسعار جيدة وخدمة ممتازة", text: "أسعار جيدة وخدمة ممتازة. قدّرت بشكل خاص الردود السريعة على واتساب.", trip: "عطلة في جورجيا", from: "حيفا" } } },
  { name: "Rachel B.", from: "Netanya", trip: "Jewish Heritage Trip", to: [], rating: 5, lang: "en",
    title: "A meaningful and beautifully planned experience",
    text: "A meaningful and beautifully planned experience. The itinerary was well balanced and everything felt organized.",
    tr: { he: { title: "חוויה משמעותית ומתוכננת להפליא", text: "חוויה משמעותית ומתוכננת להפליא. המסלול היה מאוזן היטב והכל הרגיש מאורגן.", trip: "טיול שורשים יהודי", from: "נתניה" },
          ar: { title: "تجربة مميزة ومخطط لها بإتقان", text: "تجربة مميزة ومخطط لها بإتقان. كان برنامج الرحلة متوازناً وشعرنا أن كل شيء منظم.", trip: "رحلة تراث يهودي", from: "نتانيا" } } },
  { name: "Omar A.", from: "Jerusalem", trip: "Family Vacation", to: [], rating: 5, lang: "en",
    title: "Very friendly and professional",
    text: "They helped us find a package that suited our family and budget. Very friendly and professional.",
    tr: { he: { title: "מאוד חברותיים ומקצועיים", text: "הם עזרו לנו למצוא חבילה שהתאימה למשפחה ולתקציב שלנו. מאוד חברותיים ומקצועיים.", trip: "חופשה משפחתית", from: "ירושלים" },
          ar: { title: "ودودون ومحترفون جداً", text: "ساعدونا في إيجاد باقة تناسب عائلتنا وميزانيتنا. ودودون ومحترفون جداً.", trip: "عطلة عائلية", from: "القدس" } } },
  { name: "David K.", from: "Rishon LeZion", trip: "United Kingdom Trip", to: ["gb"], rating: 5, lang: "en",
    title: "No unexpected surprises",
    text: "First time booking through Maisa. The whole experience was straightforward, and there were no unexpected surprises.",
    tr: { he: { title: "בלי הפתעות לא צפויות", text: "פעם ראשונה שהזמנתי דרך Masia. כל החוויה הייתה פשוטה, ולא היו שום הפתעות לא צפויות.", trip: "טיול לבריטניה", from: "ראשון לציון" },
          ar: { title: "بدون أي مفاجآت", text: "أول مرة أحجز عن طريق Masia. كانت التجربة كلها بسيطة، ولم تكن هناك أي مفاجآت غير متوقعة.", trip: "رحلة إلى بريطانيا", from: "ريشون لتسيون" } } },
  { name: "Anna P.", from: "Ashdod", trip: "Customized Vacation", to: [], rating: 5, lang: "en",
    title: "Flexibility and personal attention",
    text: "I changed my travel dates twice and they were very patient with me. Really appreciated the flexibility and personal attention.",
    tr: { he: { title: "גמישות ויחס אישי", text: "שיניתי את תאריכי הנסיעה פעמיים והם היו מאוד סבלניים איתי. ממש הערכתי את הגמישות והיחס האישי.", trip: "חופשה בהתאמה אישית", from: "אשדוד" },
          ar: { title: "مرونة واهتمام شخصي", text: "غيّرت مواعيد سفري مرتين وكانوا صبورين جداً معي. قدّرت كثيراً المرونة والاهتمام الشخصي.", trip: "عطلة مصممة حسب الطلب", from: "أسدود" } } },
  { name: "Yossi G.", from: "Jerusalem", trip: "Organized Trip", to: [], rating: 5, lang: "en",
    title: "Great experience overall",
    text: "Great experience overall. What stood out was the personal service rather than feeling like just another booking.",
    tr: { he: { title: "חוויה מעולה בסך הכל", text: "חוויה מעולה בסך הכל. מה שבלט היה השירות האישי, ולא התחושה של עוד הזמנה אחת מני רבות.", trip: "טיול מאורגן", from: "ירושלים" },
          ar: { title: "تجربة رائعة بشكل عام", text: "تجربة رائعة بشكل عام. ما ميّزها هو الخدمة الشخصية، وليس الشعور بأنها مجرد حجز آخر.", trip: "رحلة منظمة", from: "القدس" } } },
];

/** What to show for a review in the visitor's language: its translation when there is one, else the original. */
export function shown(r: Review, lang: RLang, original = false) {
  const x = !original && r.lang !== lang ? r.tr?.[lang] : undefined;
  return { title: x?.title ?? r.title, text: x?.text ?? r.text, trip: x?.trip ?? r.trip, from: x ? (x.from ?? r.from) : r.from,
    lang: x ? lang : r.lang, translated: !!x };
}

export const rv = {
  tag: p("Reviews", "التقييمات", "ביקורות"),
  h: p("What our travellers say", "ماذا يقول مسافرونا", "מה המטיילים שלנו אומרים"),
  l: p("Real trips, real people. Travelled with us? We'd love to hear from you.", "رحلات حقيقية وأشخاص حقيقيون. سافرت معنا؟ يسعدنا أن نسمع رأيك.", "טיולים אמיתיים, אנשים אמיתיים. טיילתם איתנו? נשמח לשמוע מכם."),
  avg: p("average rating", "متوسط التقييم", "דירוג ממוצע"),
  count: p("reviews", "تقييمات", "ביקורות"),
  more: p("Read more", "اقرأ المزيد", "קראו עוד"),
  close: p("Close", "إغلاق", "סגירה"),
  translated: { en: p("Translated from English", "مترجم من الإنجليزية", "תורגם מאנגלית"), ar: p("Translated from Arabic", "مترجم من العربية", "תורגם מערבית"), he: p("Translated from Hebrew", "مترجم من العبرية", "תורגם מעברית") },
  original: p("Show original", "عرض النص الأصلي", "הצגת המקור"),
  showTr: p("Show translation", "عرض الترجمة", "הצגת התרגום"),
  write: p("Write a review", "اكتب تقييمك", "כתבו ביקורת"),
  fName: p("Your name", "اسمك", "השם שלכם"),
  fTrip: p("Where did you travel?", "إلى أين سافرت؟", "לאן טסתם?"),
  fRating: p("Your rating", "تقييمك", "הדירוג שלכם"),
  fText: p("Tell us about your trip", "حدثنا عن رحلتك", "ספרו לנו על הטיול"),
  send: p("Send review", "إرسال التقييم", "שליחת ביקורת"),
  thanks: p("Thank you! We'll publish your review after a quick check.", "شكراً لك! سننشر تقييمك بعد مراجعة سريعة.", "תודה! נפרסם את הביקורת אחרי בדיקה קצרה."),
};

// Menu links (kept as a list so sections can be hidden here if ever needed).
export const NAV = t.nav;
