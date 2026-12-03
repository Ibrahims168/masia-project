import { p, t } from "./i18n";

// ---- Reviews ---------------------------------------------------------------------
// Replace these with REAL reviews from Masia's travellers (with their permission), then set
// REVIEWS_ARE_SAMPLES = false. While it is true the section shows an "example reviews" label,
// so placeholder text is never presented as genuine customer feedback.
export const REVIEWS_ARE_SAMPLES = true;

// lang = the language the review was written in (shown as written, not translated).
// title = a short headline from the review, in the same language. The FIRST review is shown large (featured).
// The texts below are written as realistic EXAMPLES of what good reviews look like. They are not from real customers.
export type Review = { name: string; from: string; trip: string; rating: number; date: string; lang: "ar" | "en" | "he"; title: string; text: string; to: string[] };
export const REVIEWS: Review[] = [
  { name: "Example: Noa & Daniel", from: "Tel Aviv", trip: "Thailand honeymoon, 14 nights", to: ["th"], rating: 5, date: "2026-09", lang: "he",
    title: "ירח דבש בלי לדאוג לשום דבר",
    text: "רצינו שבועיים בתאילנד בלי לבזבז ימים על תכנון. קיבלנו תוכנית אחת מסודרת: בנגקוק, קו סמוי ופוקט, עם העברות, טיסות פנים ומלונות שכל אחד יפה מהקודם. כשהטיסה לקו סמוי התעכבה, כתבנו בוואטסאפ ותוך עשר דקות הנהג כבר ידע. הרגשנו שמישהו שומר עלינו כל הטיול." },
  { name: "Example: Rachel K.", from: "Jerusalem", trip: "Prague & Budapest, kosher", to: ["cz", "hu"], rating: 5, date: "2026-08", lang: "he",
    title: "שבת מסודרת עד הפרט האחרון",
    text: "מלון במרחק הליכה מבית הכנסת, ארוחות שבת כשרות שהוזמנו מראש וסיור מעולה ברובע היהודי. לא היינו צריכים לחפש כלום לבד." },
  { name: "Example: Omar H.", from: "Amman", trip: "Phuket & Krabi, family", to: ["th"], rating: 5, date: "2026-07", lang: "ar",
    title: "رحلة عائلية منظمة بالكامل",
    text: "سافرنا مع ثلاثة أطفال وكان كل شيء جاهزاً: السائق في المطار، غرف عائلية متصلة، وجولة الجزر بقارب خاص. الرد على واتساب كان سريعاً دائماً." },
  { name: "Example: Sarah M.", from: "London", trip: "Paris & Rome", to: ["fr", "it"], rating: 5, date: "2026-06", lang: "en",
    title: "Two cities, one smooth plan",
    text: "Central hotels, the Paris to Rome flight and skip-the-line tickets for the Vatican were all booked for us. The quote matched the final price exactly." },
  { name: "Example: Yossi & Michal", from: "Haifa", trip: "Santorini & Mykonos", to: ["gr"], rating: 5, date: "2026-06", lang: "he",
    title: "נוף לקלדרה וארוחת שקיעה",
    text: "ביקשנו חדר עם נוף, וקיבלנו בדיוק את זה. המעבורת בין האיים, ההעברות וארוחת השקיעה הוזמנו מראש. פשוט נהנינו." },
  { name: "Example: Layla A.", from: "Dubai", trip: "Tokyo & Kyoto", to: ["jp"], rating: 5, date: "2026-04", lang: "ar",
    title: "اليابان بدون أي تعقيد",
    text: "خطة واضحة يوماً بيوم، فنادق ممتازة قرب المحطات، وتذكرة القطار السريع كانت جاهزة عند وصولنا. أنصح بهم بشدة." },
  { name: "Example: David L.", from: "New York", trip: "Swiss Alps, ski week", to: ["ch"], rating: 5, date: "2026-02", lang: "en",
    title: "Everything sorted before we landed",
    text: "Train passes, ski passes and a chalet hotel steps from the lift. One planner answered every question, before and during the trip." },
];

export const rv = {
  tag: p("Reviews", "التقييمات", "ביקורות"),
  h: p("What our travellers say", "ماذا يقول مسافرونا", "מה המטיילים שלנו אומרים"),
  l: p("Real trips, real people. Travelled with us? We'd love to hear from you.", "رحلات حقيقية وأشخاص حقيقيون. سافرت معنا؟ يسعدنا أن نسمع رأيك.", "טיולים אמיתיים, אנשים אמיתיים. טיילתם איתנו? נשמח לשמוע מכם."),
  sample: p("Example reviews: replace with real ones before launch", "تقييمات توضيحية: استبدلها بتقييمات حقيقية قبل الإطلاق", "ביקורות לדוגמה: יש להחליף בביקורות אמיתיות לפני ההשקה"),
  avg: p("average rating", "متوسط التقييم", "דירוג ממוצע"),
  count: p("reviews", "تقييمات", "ביקורות"),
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
