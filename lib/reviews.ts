import { p, t } from "./i18n";

// ---- Reviews ---------------------------------------------------------------------
// Real reviews from Masia's travellers, published with their permission. Text is kept exactly as written.
// To add one: copy a line below. lang = the language it was written in (shown as written, not translated);
// title = a short headline taken from the review's own words; to = destination flags (public/flags/<code>.svg),
// empty when the trip isn't tied to one country; from = city, may be ""; date = "YYYY-MM" of the trip, optional.
// The FIRST review is shown large (featured).
export const REVIEWS_ARE_SAMPLES = false;

export type Review = { name: string; from: string; trip: string; rating: number; date?: string; lang: "ar" | "en" | "he"; title: string; text: string; to: string[] };
export const REVIEWS: Review[] = [
  { name: "Noa S.", from: "Tel Aviv", trip: "Flight & Hotel Package", to: [], rating: 5, lang: "en",
    title: "Loved how easy everything was",
    text: "Loved how easy everything was. I didn't have to spend hours comparing flights and hotels myself." },
  { name: "Michelle C.", from: "", trip: "Seoul, South Korea", to: ["kr"], rating: 5, lang: "en",
    title: "Such an incredible experience!",
    text: "Such an incredible experience! Our hotel in Seoul was in a great location, and the booking process was really easy." },
  { name: "Lina N.", from: "", trip: "Bali Honeymoon, Indonesia", to: ["id"], rating: 5, lang: "en",
    title: "Everything we hoped for",
    text: "Our honeymoon was everything we hoped for. Beautiful resorts, amazing scenery and a very well-planned itinerary." },
  { name: "Sharon L.", from: "", trip: "Italy & France Family Trip", to: ["it", "fr"], rating: 5, lang: "en",
    title: "Really appreciated their patience",
    text: "Traveling with children can be stressful, but they made planning much easier. Really appreciated their patience." },
  { name: "Daniel M.", from: "Jerusalem", trip: "Thailand Vacation", to: ["th"], rating: 5, lang: "en",
    title: "Everything was well organized",
    text: "Everything was well organized, from the flights to the hotel. Communication was easy and they answered all my questions. Would definitely book with Maisa again." },
  { name: "Michael R.", from: "Haifa", trip: "Georgia Vacation", to: ["ge"], rating: 5, lang: "en",
    title: "Good prices and excellent service",
    text: "Good prices and excellent service. I especially appreciated the quick responses on WhatsApp." },
  { name: "Rachel B.", from: "Netanya", trip: "Jewish Heritage Trip", to: [], rating: 5, lang: "en",
    title: "A meaningful and beautifully planned experience",
    text: "A meaningful and beautifully planned experience. The itinerary was well balanced and everything felt organized." },
  { name: "Omar A.", from: "Jerusalem", trip: "Family Vacation", to: [], rating: 5, lang: "en",
    title: "Very friendly and professional",
    text: "They helped us find a package that suited our family and budget. Very friendly and professional." },
  { name: "David K.", from: "Rishon LeZion", trip: "United Kingdom Trip", to: ["gb"], rating: 5, lang: "en",
    title: "No unexpected surprises",
    text: "First time booking through Maisa. The whole experience was straightforward, and there were no unexpected surprises." },
  { name: "Anna P.", from: "Ashdod", trip: "Customized Vacation", to: [], rating: 5, lang: "en",
    title: "Flexibility and personal attention",
    text: "I changed my travel dates twice and they were very patient with me. Really appreciated the flexibility and personal attention." },
  { name: "Yossi G.", from: "Jerusalem", trip: "Organized Trip", to: [], rating: 5, lang: "en",
    title: "Great experience overall",
    text: "Great experience overall. What stood out was the personal service rather than feeling like just another booking." },
];

export const rv = {
  tag: p("Reviews", "التقييمات", "ביקורות"),
  h: p("What our travellers say", "ماذا يقول مسافرونا", "מה המטיילים שלנו אומרים"),
  l: p("Real trips, real people. Travelled with us? We'd love to hear from you.", "رحلات حقيقية وأشخاص حقيقيون. سافرت معنا؟ يسعدنا أن نسمع رأيك.", "טיולים אמיתיים, אנשים אמיתיים. טיילתם איתנו? נשמח לשמוע מכם."),
  avg: p("average rating", "متوسط التقييم", "דירוג ממוצע"),
  count: p("reviews", "تقييمات", "ביקורות"),
  more: p("Read more", "اقرأ المزيد", "קראו עוד"),
  close: p("Close", "إغلاق", "סגירה"),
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
