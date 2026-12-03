import { p } from "./i18n";

// ---- About us section (components/About.tsx) ---------------------------------------------
// All text in English / Arabic / Hebrew. Only claims Masia can stand behind: no invented numbers.

export const ab = {
  tag: p("About us", "من نحن", "מי אנחנו"),
  h: p("One expert. One plan. Zero stress.", "خبير واحد. خطة واحدة. بلا أي قلق.", "מומחה אחד. תוכנית אחת. אפס דאגות."),
  // Headline of the redesigned section: plain part + highlighted part (gold underline).
  h1: p("Not another booking site.", "لسنا موقع حجز آخر.", "לא עוד אתר הזמנות."),
  h2: p("A personal planner for your trip.", "بل مخطط شخصي لرحلتك.", "מתכנן אישי לטיול שלכם."),
  lead2: p(
    "Masia is a certified travel agency for Asia and Europe. We turn your idea into one complete, checked plan, and stay with you on WhatsApp until you're home.",
    "ماسيا وكالة سفر معتمدة لآسيا وأوروبا. نحوّل فكرتك إلى خطة متكاملة ومراجَعة، ونبقى معك على واتساب حتى تعود إلى البيت.",
    "Masia היא סוכנות נסיעות מוסמכת לאסיה ואירופה. אנחנו הופכים רעיון לתוכנית שלמה ובדוקה, ונשארים איתכם בוואטסאפ עד שאתם חוזרים הביתה.",
  ),
  // "Planning alone" vs "with Masia" comparison.
  aloneH: p("Planning alone", "التخطيط وحدك", "לתכנן לבד"),
  withH: p("With Masia", "مع ماسيا", "עם Masia"),
  alone: [
    p("Ten websites and twenty open tabs", "عشرة مواقع وعشرون نافذة مفتوحة", "עשרה אתרים ועשרים כרטיסיות פתוחות"),
    p("Prices that change on every refresh", "أسعار تتغير مع كل تحديث", "מחירים שמשתנים בכל רענון"),
    p("On your own when something goes wrong", "وحدك عندما يحدث خطأ ما", "לבד מול בעיה באמצע הטיול"),
  ],
  with: [
    p("One plan, organised day by day", "خطة واحدة، منظمة يوماً بيوم", "תוכנית אחת, מסודרת יום אחר יום"),
    p("One clear quote, in writing", "عرض سعر واحد وواضح، مكتوب", "הצעת מחיר אחת וברורה, בכתב"),
    p("A real person on WhatsApp, all trip long", "شخص حقيقي على واتساب طوال الرحلة", "אדם אמיתי בוואטסאפ לאורך כל הטיול"),
  ],
  // Illustrative WhatsApp bubble on the photo collage (shows the kind of message travellers get).
  chat: p("Your driver will wait at arrivals with a sign. Have a great trip! ✈️", "سيكون السائق بانتظارك في صالة الوصول مع لافتة. رحلة سعيدة! ✈️", "הנהג יחכה לכם ביציאה מהטרמינל עם שלט. טיסה נעימה! ✈️"),
  chatName: p("Your Masia planner", "مخططك في ماسيا", "המתכנן שלכם ב-Masia"),
  // Arrivals board on the photo (illustration: the sign our driver holds at the terminal exit).
  signHi: p("Welcome", "أهلاً وسهلاً", "ברוכים הבאים"),
  lead: p(
    "Masia is a certified travel agency for Asia and Europe. Instead of juggling ten websites, you get one complete trip (flights, hotels, transfers and tours) built around you, and a real person on WhatsApp from the first question until you're back home.",
    "ماسيا وكالة سفر معتمدة لآسيا وأوروبا. بدلاً من التنقل بين عشرة مواقع، تحصل على رحلة متكاملة (طيران وفنادق وتنقلات وجولات) مصممة لك، وشخص حقيقي على واتساب من أول سؤال حتى عودتك إلى البيت.",
    "Masia היא סוכנות נסיעות מוסמכת לאסיה ואירופה. במקום ג׳אגלינג בין עשרה אתרים, אתם מקבלים טיול שלם (טיסות, מלונות, העברות וסיורים) שבנוי סביבכם, ואדם אמיתי בוואטסאפ מהשאלה הראשונה ועד שאתם חוזרים הביתה.",
  ),
  missionTag: p("Our mission", "مهمتنا", "המשימה שלנו"),
  mission: p(
    "You enjoy the trip. We take care of everything else.",
    "أنتم تستمتعون بالرحلة، ونحن نهتم بكل ما عدا ذلك.",
    "אתם נהנים מהטיול, ואנחנו דואגים לכל השאר.",
  ),
  missionL: p(
    "Every itinerary is checked by a real person, every booking is confirmed in writing, and every question gets a real answer.",
    "كل برنامج يراجعه شخص حقيقي، وكل حجز يُؤكَّد كتابياً، وكل سؤال يحصل على إجابة حقيقية.",
    "כל מסלול נבדק על ידי אדם אמיתי, כל הזמנה מאושרת בכתב, וכל שאלה מקבלת תשובה אמיתית.",
  ),
  specH: p("We specialise in", "تخصصنا", "ההתמחות שלנו"),
  spec: [
    { k: "asia", t: p("Asia", "آسيا", "אסיה") },
    { k: "europe", t: p("Europe", "أوروبا", "אירופה") },
    { k: "kosher", t: p("Kosher & Jewish heritage", "كوشير وتراث يهودي", "כשרות ומורשת יהודית") },
    { k: "special", t: p("Honeymoons & families", "شهر العسل والعائلات", "ירחי דבש ומשפחות") },
  ],
  promise: [
    { t: p("Certified agency", "وكالة معتمدة", "סוכנות מוסמכת"), d: p("Booked by certified travel professionals.", "يحجزها مختصون معتمدون في السفر.", "מוזמן על ידי אנשי מקצוע מוסמכים.") },
    { t: p("Everything in writing", "كل شيء مكتوب", "הכול בכתב"), d: p("Clear, honest quotes. No surprises at the airport.", "عروض أسعار واضحة وصادقة. بلا مفاجآت في المطار.", "הצעות מחיר ברורות והוגנות. בלי הפתעות בשדה.") },
    { t: p("One planner, start to finish", "مخطط واحد من البداية للنهاية", "מתכנן אחד מההתחלה ועד הסוף"), d: p("The same person answers you before, during and after.", "الشخص نفسه يرد عليك قبل الرحلة وخلالها وبعدها.", "אותו אדם עונה לכם לפני, במהלך ואחרי.") },
    { t: p("With you all the way", "معك في كل خطوة", "איתכם לאורך כל הדרך"), d: p("Real support on WhatsApp, wherever you are.", "دعم حقيقي عبر واتساب أينما كنت.", "תמיכה אמיתית בוואטסאפ, איפה שלא תהיו.") },
  ],
  cta: p("Plan my trip", "خطط رحلتي", "תכננו לי טיול"),
  wa: p("Chat on WhatsApp", "تحدث عبر واتساب", "דברו איתנו בוואטסאפ"),
};
