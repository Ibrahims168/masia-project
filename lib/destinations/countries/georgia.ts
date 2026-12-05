import { p } from "@/lib/i18n";
import type { Advisory, CountryEntry } from "../types";
import { CHECKED, NSC, fcdo, PASS_6M, DOC_PASSPORT, DOC_RETURN, CHABAD } from "./shared";

const TBS = p("Tbilisi", "تبليسي", "טביליסי");
const BUS = p("Batumi", "باتومي", "בטומי");

// Israel's NSC listed Georgia (with Azerbaijan and Armenia) at level 3 in its September 2026 assessment.
export const CAUCASUS_NSC: Advisory = {
  level: "caution", checked: CHECKED,
  t: p("Israeli travel warning: level 3", "تحذير سفر إسرائيلي: المستوى 3", "אזהרת מסע ישראלית: רמה 3"),
  d: p("Israel's National Security Council lists Georgia and Azerbaijan at level 3 (medium threat) because of Iran-linked terror networks in the region. It advises Israelis to stay alert and avoid showing Israeli or Jewish symbols in public. Check the current level before booking.",
    "يضع مجلس الأمن القومي الإسرائيلي جورجيا وأذربيجان في المستوى 3 (تهديد متوسط) بسبب شبكات إرهابية مرتبطة بإيران في المنطقة، وينصح الإسرائيليين بالحذر وتجنب إظهار الرموز الإسرائيلية أو اليهودية علناً. تحقق من المستوى الحالي قبل الحجز.",
    "המטה לביטחון לאומי מדרג את גאורגיה ואזרבייג׳ן ברמה 3 (איום בינוני) בגלל רשתות טרור הקשורות לאיראן באזור, וממליץ לישראלים לגלות ערנות ולהימנע מהצגת סמלים ישראליים או יהודיים בפומבי. בדקו את הרמה העדכנית לפני ההזמנה."),
  sources: [NSC, { l: "Israel Hayom · Sep 2026", href: "https://www.israelhayom.com/2026/09/06/israel-warns-travelers-of-heightened-terror-threat-ahead-of-high-holidays" }],
};

export const georgia: CountryEntry = {
  iso: "ge",
  name: p("Georgia", "جورجيا", "גאורגיה"),
  dest: {
    k: "georgia", country: "ge", r: "caucasus", img: "dest/georgia", form: "Tbilisi, Georgia", tz: "UTC+4", zone: "Asia/Tbilisi",
    n: p("Georgia", "جورجيا", "גאורגיה"),
    c: p("Tbilisi · Batumi · Kazbegi · Kutaisi", "تبليسي · باتومي · كازبيغي · كوتايسي", "טביליסי · בטומי · קזבגי · קוטאיסי"),
    b: p("May – Jun · Sep – Oct", "مايو – يونيو · سبتمبر – أكتوبر", "מאי – יוני · ספט׳ – אוק׳"),
    d: p("Wooden balconies over Tbilisi's old town, Caucasus peaks, wine country and Black Sea beaches, 2.5 hours from Israel.",
      "شرفات خشبية فوق بلدة تبليسي القديمة، وقمم القوقاز، وبلاد النبيذ، وشواطئ البحر الأسود، على بعد ساعتين ونصف من إسرائيل.",
      "מרפסות עץ מעל העיר העתיקה של טביליסי, פסגות הקווקז, ארץ היין וחופי הים השחור, שעתיים וחצי מישראל."),
    intro: p("Georgia packs a lot into a short trip: sulphur baths and supra feasts in Tbilisi, the Gergeti church under Mount Kazbek, Kakheti vineyards and the Batumi seafront. Georgian Jews have lived here for over two thousand years.",
      "تجمع جورجيا الكثير في رحلة قصيرة: حمامات الكبريت وولائم السوبرا في تبليسي، وكنيسة غيرغيتي تحت جبل كازبيك، وكروم كاخيتي، وواجهة باتومي البحرية. وعاش يهود جورجيا هنا أكثر من ألفي عام.",
      "גאורגיה מכניסה המון לטיול קצר: מרחצאות גופרית וסעודות סופרה בטביליסי, כנסיית גרגטי למרגלות הר קזבגי, כרמי קחתי וטיילת בטומי. יהודי גאורגיה חיים כאן יותר מאלפיים שנה."),
    cur: p("Georgian lari (GEL)", "اللاري الجورجي (GEL)", "לארי גאורגי (GEL)"),
    cities: [TBS, BUS, p("Kutaisi", "كوتايسي", "קוטאיסי"), p("Stepantsminda (Kazbegi)", "ستيبانتسميندا (كازبيغي)", "סטפנצמינדה (קזבגי)"), p("Sighnaghi", "سيغناغي", "סיגנאגי")],
    hotels: ["Stamba Hotel, Tbilisi", "Rooms Hotel Tbilisi", "Rooms Hotel Kazbegi", "The Biltmore Hotel Tbilisi", "Sheraton Batumi Hotel"],
    sights: [
      p("Old Tbilisi, Narikala fortress & the sulphur baths", "تبليسي القديمة وقلعة ناريكالا وحمامات الكبريت", "טביליסי העתיקה, מבצר נריקלה ומרחצאות הגופרית"),
      p("Gergeti Trinity Church, Kazbegi", "كنيسة الثالوث في غيرغيتي، كازبيغي", "כנסיית השילוש בגרגטי, קזבגי"),
      p("Kakheti wine region & Sighnaghi", "منطقة كاخيتي للنبيذ وسيغناغي", "אזור היין קחתי וסיגנאגי"),
      p("Mtskheta, the ancient capital", "متسخيتا، العاصمة القديمة", "מצחטה, הבירה העתיקה"),
      p("Batumi seafront & botanical garden", "واجهة باتومي البحرية والحديقة النباتية", "הטיילת של בטומי והגן הבוטני"),
      p("Ananuri fortress on the Georgian Military Road", "قلعة أنانوري على الطريق العسكري الجورجي", "מבצר אנאנורי בדרך הצבאית הגאורגית"),
    ],
    airport: "Tbilisi (TBS) · Batumi (BUS) · Kutaisi (KUT)",
    airports: [{ code: "TBS", city: TBS }, { code: "BUS", city: BUS }, { code: "KUT", city: p("Kutaisi", "كوتايسي", "קוטאיסי") }],
    around: p("Tbilisi metro and Bolt taxis; for the mountains and wine country, a private driver is easiest. Day and night trains link Tbilisi and Batumi.",
      "مترو تبليسي وسيارات Bolt؛ أما للجبال وبلاد النبيذ فالسائق الخاص هو الأسهل. وتربط قطارات نهارية وليلية بين تبليسي وباتومي.",
      "מטרו טביליסי ומוניות Bolt; להרים ולארץ היין הכי נוח נהג פרטי. רכבות יום ולילה מחברות בין טביליסי לבטומי."),
    tip: p("Since 1 January 2026, health and accident insurance is mandatory for every visitor: carry the policy.", "منذ 1 يناير 2026، تأمين الصحة والحوادث إلزامي لكل زائر: احمل وثيقة التأمين.", "מ-1 בינואר 2026 ביטוח בריאות ותאונות הוא חובה לכל מבקר: החזיקו את הפוליסה."),
    tips: [
      p("Roads to Kazbegi can close in winter snow: keep a spare day.", "قد تُغلق الطرق إلى كازبيغي بسبب الثلوج شتاءً: احتفظ بيوم احتياطي.", "הדרך לקזבגי עלולה להיסגר בשלג בחורף: השאירו יום רזרבי."),
      p("Never enter Abkhazia or South Ossetia from Russia: it is illegal under Georgian law.", "لا تدخل أبخازيا أو أوسيتيا الجنوبية من روسيا أبداً: هذا مخالف للقانون الجورجي.", "לעולם אל תיכנסו לאבחזיה או לדרום אוסטיה מרוסיה: זה אסור לפי החוק הגאורגי."),
    ],
    advisory: CAUCASUS_NSC, flags: ["ge"], popular: true, jewish: ["tbilisi"], visa: "georgia", checked: CHECKED, isNew: true,
    travel: { direct: "yes", hours: "2.5–3", airlines: ["Israir", "Arkia"], meal: "30–70", taxi: "10–25", transit: "1–2", hotel: "300–650" },
    good: { plug: "C · F · 220V", adapter: false,
      lang: p("Georgian (Russian common; English among young people)", "الجورجية (والروسية شائعة؛ والإنجليزية بين الشباب)", "גאורגית (רוסית נפוצה; אנגלית בקרב צעירים)"),
      tip: p("Often a 10–18% service charge on the bill; otherwise ~10%", "غالباً رسوم خدمة 10–18% على الفاتورة؛ وإلا فنحو 10%", "לרוב דמי שירות 10–18% בחשבון; אחרת כ-10%") },
    fit: { who: [3, 2, 3, 3, 3, 3], vibe: [1, 2, 3, 3, 1, 2], len: [3, 3, 2, 1], stay: [3, 3, 2, 1], minBudget: 0 },
    seasons: "lllgbbggbbll",
  },
  visa: {
    k: "georgia", img: "dest/georgia", flag: "ge", form: "Tbilisi, Georgia", r: "caucasus",
    n: p("Georgia", "جورجيا", "גאורגיה"),
    links: [{ l: "Georgia consular portal", href: "https://www.geoconsul.gov.ge/" }, { l: "MFA · insurance rule", href: "https://slovenia.mfa.gov.ge/en/samogzauro_dazgveva" }],
    extra: p("From 1 January 2026 every tourist must hold health and accident insurance of at least 30,000 GEL for the whole stay, in Georgian or English.", "منذ 1 يناير 2026 يجب أن يحمل كل سائح تأمين صحة وحوادث لا تقل تغطيته عن 30,000 لاري طوال الإقامة، بالجورجية أو الإنجليزية.", "מ-1 בינואר 2026 כל תייר חייב ביטוח בריאות ותאונות בכיסוי של 30,000 לארי לפחות לכל השהייה, בגאורגית או באנגלית."),
    rules: {
      il: { s: "free", stay: p("Up to 1 year", "حتى سنة واحدة", "עד שנה"), note: p("No visa, but mandatory travel insurance since 2026.", "بدون تأشيرة، لكن تأمين السفر إلزامي منذ 2026.", "ללא ויזה, אבל ביטוח נסיעות הוא חובה מאז 2026.") },
      us: { s: "free", stay: p("Up to 1 year", "حتى سنة واحدة", "עד שנה") },
      gb: { s: "free", stay: p("Up to 1 year", "حتى سنة واحدة", "עד שנה") },
      de: { s: "free", stay: p("Up to 1 year", "حتى سنة واحدة", "עד שנה") },
      fr: { s: "free", stay: p("Up to 1 year", "حتى سنة واحدة", "עד שנה") },
    },
    advisory: CAUCASUS_NSC,
    il: {
      checked: CHECKED, level: "secondary",
      stay: p("Up to 1 year without a visa (tourism)", "حتى سنة بدون تأشيرة (سياحة)", "עד שנה ללא ויזה (תיירות)"),
      passport: PASS_6M,
      docs: [DOC_PASSPORT, p("Health & accident insurance, min. 30,000 GEL, covering the whole stay (official rule)", "تأمين صحة وحوادث بحد أدنى 30,000 لاري يغطي الإقامة كاملة (قاعدة رسمية)", "ביטוח בריאות ותאונות, לפחות 30,000 לארי, לכל השהייה (כלל רשמי)"), DOC_RETURN],
      processing: p("Nothing to apply for in advance.", "لا حاجة لأي طلب مسبق.", "אין צורך להגיש דבר מראש."),
      restrictions: [
        p("Abkhazia and South Ossetia: governments advise against all travel, and entering them from Russia is illegal.", "أبخازيا وأوسيتيا الجنوبية: تنصح الحكومات بعدم السفر إليهما، ودخولهما من روسيا غير قانوني.", "אבחזיה ודרום אוסטיה: ממשלות ממליצות שלא לנסוע אליהן, והכניסה אליהן מרוסיה אינה חוקית."),
        p("Remote work and paid work need a permit (rules changed 1 March 2026).", "العمل عن بُعد والعمل المدفوع يتطلبان تصريحاً (تغيّرت القواعد في 1 مارس 2026).", "עבודה מרחוק ועבודה בשכר מחייבות היתר (הכללים שונו ב-1 במרץ 2026)."),
      ],
      sources: [{ l: "Georgia MFA · insurance", href: "https://slovenia.mfa.gov.ge/en/samogzauro_dazgveva" }, fcdo("georgia/entry-requirements", "Georgia"), NSC],
    },
  },
  jewish: {
    cities: [{
      k: "tbilisi", r: "caucasus", country: "ge", form: "Tbilisi, Georgia", advisory: CAUCASUS_NSC,
      n: TBS, c: p("Georgia", "جورجيا", "גאורגיה"),
      q: p("One of the oldest Jewish communities in the world: Georgian Jews trace their roots back some 2,600 years. The old Jewish quarter lies by the Great Synagogue in the old town.", "من أقدم الجاليات اليهودية في العالم: يعود يهود جورجيا بجذورهم إلى نحو 2600 عام. ويقع الحي اليهودي القديم قرب الكنيس الكبير في البلدة القديمة.", "אחת הקהילות היהודיות העתיקות בעולם: יהודי גאורגיה מייחסים את שורשיהם לכ-2,600 שנה. הרובע היהודי הישן שוכן ליד בית הכנסת הגדול בעיר העתיקה."),
      sites: [
        { n: p("Great Synagogue of Tbilisi", "الكنيس الكبير في تبليسي", "בית הכנסת הגדול של טביליסי"), d: p("Brick synagogue completed in 1910, still active, in the old town", "كنيس من الطوب اكتمل عام 1910 ولا يزال عاملاً، في البلدة القديمة", "בית כנסת מלבנים שהושלם ב-1910 ועדיין פעיל, בעיר העתיקה") },
        { n: p("David Baazov Museum of History of the Jews of Georgia", "متحف ديفيد بازوف لتاريخ يهود جورجيا", "מוזיאון דוד באזוב לתולדות יהודי גאורגיה"), d: p("The story of Georgian Jewry, in the old town", "قصة يهود جورجيا، في البلدة القديمة", "סיפורם של יהודי גאורגיה, בעיר העתיקה") },
        { n: p("Kutaisi synagogues", "كُنُس كوتايسي", "בתי הכנסת של קוטאיסי"), d: p("Historic Georgian-Jewish synagogues in Georgia's second Jewish centre", "كُنُس يهودية جورجية تاريخية في المركز اليهودي الثاني في جورجيا", "בתי כנסת היסטוריים של יהודי גאורגיה במרכז היהודי השני במדינה") },
      ],
      kosher: p("Kosher meals and Shabbat hospitality through the community and Chabad in Tbilisi; order a few days ahead.", "وجبات كوشير وضيافة السبت عبر الجالية وحاباد في تبليسي؛ اطلبها قبل أيام.", "ארוחות כשרות ואירוח שבת דרך הקהילה וחב״ד בטביליסי; הזמינו כמה ימים מראש."),
      stay: p("Stay in the old town (Kala) to walk to the Great Synagogue.", "أقيموا في البلدة القديمة (كالا) لتمشوا إلى الكنيس الكبير.", "לינה בעיר העתיקה (קאלה) מאפשרת ללכת ברגל לבית הכנסת הגדול."),
      itinerary: [
        p("Day 1: Great Synagogue, the old Jewish quarter and the museum", "اليوم 1: الكنيس الكبير والحي اليهودي القديم والمتحف", "יום 1: בית הכנסת הגדול, הרובע היהודי הישן והמוזיאון"),
        p("Day 2: Mtskheta and the Georgian Military Road", "اليوم 2: متسخيتا والطريق العسكري الجورجي", "יום 2: מצחטה והדרך הצבאית הגאורגית"),
        p("Day 3: Kutaisi and its synagogues", "اليوم 3: كوتايسي وكُنُسها", "יום 3: קוטאיסי ובתי הכנסת שלה"),
      ],
      tip: p("Follow Israel's NSC guidance: avoid visible Israeli or Jewish symbols in public places.", "اتبع إرشادات مجلس الأمن القومي الإسرائيلي: تجنب إظهار الرموز الإسرائيلية أو اليهودية في الأماكن العامة.", "פעלו לפי הנחיות המל״ל: הימנעו מהצגת סמלים ישראליים או יהודיים במקומות ציבוריים."),
      links: [CHABAD, NSC],
      checked: CHECKED,
    }],
    places: {
      tbilisi: { img: "jw/tbilisi", cap: "Great Synagogue of Tbilisi", lat: 41.6905, lon: 44.8077,
        where: p("Old Tbilisi, on Kote Abkhazi (Leselidze) Street between Freedom Square and the sulphur baths.", "تبليسي القديمة، في شارع كوتي أبخازي (ليسيليدزه) بين ساحة الحرية وحمامات الكبريت.", "טביליסי העתיקה, ברחוב קוטה אבחזי (לסלידזה) בין כיכר החירות למרחצאות הגופרית."),
        go: p("Metro to Liberty Square, then a 7-minute walk downhill.", "المترو إلى ساحة الحرية، ثم 7 دقائق مشياً نزولاً.", "מטרו לכיכר החירות, ואז 7 דקות הליכה בירידה."),
        food: [
          { n: "Chabad of Georgia", d: p("Shabbat meals and kosher food to order", "وجبات السبت وطعام كوشير بالطلب", "סעודות שבת ואוכל כשר בהזמנה"), area: "Tbilisi", tag: "order", href: "https://www.chabad.org/" },
          { n: "Great Synagogue community", d: p("Prayer times and community contacts at the synagogue", "مواعيد الصلاة ومعلومات الجالية في الكنيس", "זמני תפילה ואנשי קשר בקהילה בבית הכנסת"), area: "Kote Abkhazi St", tag: "order" },
        ] },
    },
  },
  search: {
    airports: [
      { code: "BUS", city: BUS, name: p("Batumi International", "مطار باتومي الدولي", "נמל התעופה בטומי") },
      { code: "KUT", city: p("Kutaisi", "كوتايسي", "קוטאיסי"), name: p("Kutaisi International", "مطار كوتايسي الدولي", "נמל התעופה קוטאיסי") },
    ],
    cities: [p("Stepantsminda (Kazbegi)", "ستيبانتسميندا (كازبيغي)", "סטפנצמינדה (קזבגי)"), p("Sighnaghi", "سيغناغي", "סיגנאגי"), p("Mtskheta", "متسخيتا", "מצחטה")],
  },
};
