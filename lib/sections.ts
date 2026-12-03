import { p } from "./i18n";

// Every home-page section in page order, for the "You are here" indicator (components/SectionIndicator.tsx).
// id = the section's HTML id. Add a row here when adding a section to app/page.tsx.
export const SECTIONS = [
  { id: "packages", l: p("Vacation packages", "باقات العطلات", "חבילות נופש") },
  { id: "destinations", l: p("Destinations", "الوجهات", "יעדים") },
  { id: "quiz", l: p("Trip finder", "اكتشف رحلتك", "מאתר הטיולים") },
  { id: "services", l: p("Our services", "خدماتنا", "השירותים שלנו") },
  { id: "jewish", l: p("Jewish travel", "السفر اليهودي", "טיול יהודי") },
  { id: "whatsapp-deals", l: p("WhatsApp deals", "عروض واتساب", "דילים בוואטסאפ") },
  { id: "book-yourself", l: p("Smart booking", "الحجز الذكي", "הזמנת מלונות") },
  { id: "newsletter", l: p("Mailing list", "القائمة البريدية", "רשימת תפוצה") },
  { id: "about", l: p("About us", "من نحن", "מי אנחנו") },
  { id: "trust", l: p("Why Masia", "لماذا ماسيا", "למה Masia") },
  { id: "visa", l: p("Visa & entry", "التأشيرة والدخول", "ויזה וכניסה") },
  { id: "instagram", l: p("Instagram", "إنستغرام", "אינסטגרם") },
  { id: "reviews", l: p("Reviews", "التقييمات", "ביקורות") },
  { id: "faq", l: p("Questions & answers", "أسئلة وأجوبة", "שאלות ותשובות") },
  { id: "contact", l: p("Contact us", "تواصل معنا", "צרו קשר") },
] as const;

export const here = {
  label: p("You are here", "أنت هنا", "אתם נמצאים כאן"),
  all: p("All sections", "كل الأقسام", "כל חלקי האתר"),
  open: p("Show all sections", "عرض كل الأقسام", "הצגת כל חלקי האתר"),
  of: p("of", "من", "מתוך"),
};
