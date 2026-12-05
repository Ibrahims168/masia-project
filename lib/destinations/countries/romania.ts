import { p } from "@/lib/i18n";
import type { CountryEntry } from "../types";
import { CHECKED, CHABAD } from "./shared";
import { schengenVisa } from "./schengen";

const BUH = p("Bucharest", "بوخارست", "בוקרשט");

export const romania: CountryEntry = {
  iso: "ro",
  name: p("Romania", "رومانيا", "רומניה"),
  dest: {
    k: "romania", country: "ro", r: "europe", img: "eu/bucharest", form: "Bucharest, Romania", tz: "UTC+2", zone: "Europe/Bucharest",
    n: p("Romania", "رومانيا", "רומניה"),
    c: p("Bucharest · Brașov · Sibiu · Cluj", "بوخارست · براشوف · سيبيو · كلوج", "בוקרשט · בראשוב · סיביו · קלוז׳"),
    b: p("May – Sep · Dec", "مايو – سبتمبر · ديسمبر", "מאי – ספט׳ · דצמ׳"),
    d: p("Grand boulevards in Bucharest, Transylvania's castles and medieval towns, and the Carpathian mountains.",
      "شوارع بوخارست الواسعة، وقلاع ترانسلفانيا وبلداتها من القرون الوسطى، وجبال الكاربات.",
      "השדרות הרחבות של בוקרשט, הטירות והעיירות מימי הביניים של טרנסילבניה והרי הקרפטים."),
    intro: p("Romania is one of Europe's best-value trips: Bucharest's Belle Époque centre, Bran and Peleș castles, Saxon towns like Sibiu and Sighișoara, and a deep Jewish history across the country.",
      "رومانيا من أفضل الرحلات قيمة في أوروبا: وسط بوخارست بطراز الحقبة الجميلة، وقلعتا بران وبيليش، وبلدات ساكسونية مثل سيبيو وسيغيشوارا، وتاريخ يهودي عميق في أنحاء البلاد.",
      "רומניה היא אחד הטיולים המשתלמים באירופה: מרכז בוקרשט בסגנון הבל אפוק, הטירות בראן ופלש, עיירות סקסוניות כמו סיביו וסיגישוארה, והיסטוריה יהודית עמוקה בכל רחבי המדינה."),
    cur: p("Romanian leu (RON)", "الليو الروماني (RON)", "לאו רומני (RON)"),
    cities: [BUH, p("Brașov", "براشوف", "בראשוב"), p("Sibiu", "سيبيو", "סיביו"), p("Cluj-Napoca", "كلوج نابوكا", "קלוז׳-נאפוקה"), p("Iași", "ياش", "יאשי")],
    hotels: ["JW Marriott Bucharest Grand Hotel", "Radisson Blu Hotel, Bucharest", "Marmorosch Bucharest, Autograph Collection", "Kronwell Brașov Hotel"],
    sights: [
      p("Palace of the Parliament, Bucharest", "قصر البرلمان، بوخارست", "ארמון הפרלמנט, בוקרשט"),
      p("Bucharest Old Town & Calea Victoriei", "بلدة بوخارست القديمة وشارع كاليا فيكتوريي", "העיר העתיקה של בוקרשט ושדרת קאלאה ויקטוריי"),
      p("Peleș Castle, Sinaia", "قلعة بيليش، سينايا", "טירת פלש, סינאיה"),
      p("Bran Castle & Brașov old town", "قلعة بران وبلدة براشوف القديمة", "טירת בראן והעיר העתיקה של בראשוב"),
      p("Sighișoara citadel", "قلعة سيغيشوارا", "המצודה של סיגישוארה"),
      p("Transfăgărășan mountain road (summer)", "طريق ترانسفاغاراشان الجبلي (صيفاً)", "דרך ההרים טרנספגרשן (בקיץ)"),
    ],
    airport: "Bucharest Henri Coandă (OTP) · Cluj (CLJ) · Iași (IAS)",
    airports: [{ code: "OTP", city: BUH }, { code: "CLJ", city: p("Cluj-Napoca", "كلوج نابوكا", "קלוז׳-נאפוקה") }, { code: "IAS", city: p("Iași", "ياش", "יאשי") }],
    around: p("Metro and ride apps in Bucharest; trains to Brașov and Sinaia; a rental car or driver for Transylvania.",
      "المترو وتطبيقات التوصيل في بوخارست؛ قطارات إلى براشوف وسينايا؛ وسيارة مستأجرة أو سائق لترانسلفانيا.",
      "מטרו ואפליקציות הסעה בבוקרשט; רכבות לבראשוב ולסינאיה; רכב שכור או נהג לטרנסילבניה."),
    tip: p("Romania joined the Schengen area in 2025: your days here count toward the 90/180 limit.", "انضمت رومانيا إلى منطقة شنغن عام 2025: أيامك هنا تُحسب ضمن حد 90/180.", "רומניה הצטרפה לאזור שנגן ב-2025: הימים כאן נספרים במסגרת 90/180."),
    tips: [p("Use ride apps or official taxis with posted rates rather than hailing on the street.", "استخدم تطبيقات التوصيل أو سيارات الأجرة الرسمية ذات الأسعار المعلنة بدل إيقافها في الشارع.", "השתמשו באפליקציות הסעה או במוניות רשמיות עם תעריף מוצג, ולא במונית מהרחוב.")],
    flags: ["ro"], jewish: ["bucharest"], visa: "romania", checked: CHECKED, isNew: true,
    travel: { direct: "yes", hours: "2.5", airlines: ["El Al", "TAROM"], meal: "40–90", taxi: "15–35", transit: "3–5", hotel: "300–650" },
    good: { plug: "C · F · 230V", adapter: false,
      lang: p("Romanian (English common among young people)", "الرومانية (والإنجليزية شائعة بين الشباب)", "רומנית (אנגלית נפוצה בקרב צעירים)"),
      tip: p("About 10% in restaurants", "نحو 10% في المطاعم", "כ-10% במסעדות") },
    fit: { who: [2, 1, 2, 3, 3, 3], vibe: [0, 3, 3, 3, 1, 2], len: [3, 3, 2, 1], stay: [3, 3, 2, 1], minBudget: 0 },
    seasons: "lllgbbbbbglg",
  },
  visa: schengenVisa("romania", "eu/bucharest", "ro", "Bucharest, Romania", "europe", p("Romania", "رومانيا", "רומניה"),
    p("A full Schengen member since 1 January 2025: one Schengen visa (for passports that need one) also covers Romania.", "عضو كامل في شنغن منذ 1 يناير 2025: تأشيرة شنغن واحدة (لمن يحتاجها) تغطي رومانيا أيضاً.", "חברה מלאה בשנגן מאז 1 בינואר 2025: ויזת שנגן אחת (למי שצריך) מכסה גם את רומניה.")),
  jewish: {
    cities: [{
      k: "bucharest", r: "europe", country: "ro", form: "Bucharest, Romania",
      n: BUH, c: p("Romania", "رومانيا", "רומניה"),
      q: p("The old Jewish quarter of Văcărești–Dudești, east of the centre, around the Choral Temple and the Great Synagogue.", "الحي اليهودي القديم فاكاريشتي–دوديشتي شرق الوسط، حول المعبد الكورالي والكنيس الكبير.", "הרובע היהודי הישן וקרשטי–דודשטי, מזרחית למרכז, סביב המקדש הכוראלי ובית הכנסת הגדול."),
      sites: [
        { n: p("Choral Temple", "المعبد الكورالي", "המקדש הכוראלי"), d: p("Moorish-revival synagogue from 1866, the community's main synagogue", "كنيس على طراز الإحياء المغربي من عام 1866، الكنيس الرئيسي للجالية", "בית כנסת בסגנון מורי משנת 1866, בית הכנסת המרכזי של הקהילה") },
        { n: p("Great Synagogue of Bucharest", "الكنيس الكبير في بوخارست", "בית הכנסת הגדול של בוקרשט"), d: p("Built in 1845; houses an exhibition on the Holocaust in Romania", "بُني عام 1845؛ ويضم معرضاً عن المحرقة في رومانيا", "נבנה ב-1845; מוצגת בו תערוכה על השואה ברומניה") },
        { n: p("Great Synagogue of Iași", "الكنيس الكبير في ياش", "בית הכנסת הגדול של יאשי"), d: p("From 1671, the oldest surviving synagogue in Romania", "من عام 1671، أقدم كنيس قائم في رومانيا", "משנת 1671, בית הכנסת העתיק ביותר ששרד ברומניה") },
        { n: p("Elie Wiesel Memorial House, Sighet", "بيت إيلي فيزل التذكاري، سيغيت", "בית הזיכרון לאלי ויזל, סיגט"), d: p("Birthplace of the Nobel laureate in Maramureș, northern Romania", "مسقط رأس الحائز على جائزة نوبل في ماراموريش شمال رومانيا", "בית הולדתו של חתן פרס נובל במרמורש שבצפון רומניה") },
      ],
      kosher: p("Kosher meals through the Federation of Jewish Communities and Chabad in Bucharest; order ahead.", "وجبات كوشير عبر اتحاد الجاليات اليهودية وحاباد في بوخارست؛ اطلبها مسبقاً.", "ארוחות כשרות דרך איחוד הקהילות היהודיות וחב״ד בבוקרשט; הזמינו מראש."),
      stay: p("Stay near Unirii Square to walk to the Choral Temple.", "أقيموا قرب ساحة أونيري لتمشوا إلى المعبد الكورالي.", "לינה ליד כיכר אוניריי מאפשרת ללכת ברגל למקדש הכוראלי."),
      itinerary: [
        p("Day 1: Choral Temple and Great Synagogue, Bucharest", "اليوم 1: المعبد الكورالي والكنيس الكبير، بوخارست", "יום 1: המקדש הכוראלי ובית הכנסת הגדול, בוקרשט"),
        p("Day 2: Fly or drive to Iași and its Great Synagogue", "اليوم 2: طيران أو سفر بالسيارة إلى ياش وكنيسها الكبير", "יום 2: טיסה או נסיעה ליאשי ולבית הכנסת הגדול שלה"),
        p("Day 3: Sighet and the Elie Wiesel Memorial House", "اليوم 3: سيغيت وبيت إيلي فيزل التذكاري", "יום 3: סיגט ובית הזיכרון לאלי ויזל"),
      ],
      tip: p("Many families trace roots here: the community can help with records and cemetery visits, ask well ahead.", "تعود جذور عائلات كثيرة إلى هنا: يمكن للجالية المساعدة في السجلات وزيارات المقابر، اسألوا مبكراً.", "משפחות רבות מחפשות כאן שורשים: הקהילה יכולה לסייע ברשומות ובביקורים בבתי עלמין, פנו מוקדם."),
      links: [{ l: "FEDROM (Jewish communities)", href: "https://www.fedrom.org/" }, CHABAD],
      checked: CHECKED,
    }],
    places: {
      bucharest: { img: "jw/bucharest", cap: "Choral Temple, Bucharest", lat: 44.4289, lon: 26.1083,
        where: p("East of Unirii Square, around Strada Sfântul Vineri and Strada Vasile Adamache.", "شرق ساحة أونيري، حول شارع سفانتول فينيري وشارع فاسيلي أداماكي.", "מזרחית לכיכר אוניריי, סביב רחוב ספנטול וינרי ורחוב וסילה אדמקה."),
        go: p("Metro to Piața Unirii, then a 10-minute walk.", "المترو إلى بياتسا أونيري، ثم 10 دقائق مشياً.", "מטרו לפיאצה אוניריי, ואז 10 דקות הליכה."),
        food: [
          { n: "FEDROM", d: p("Federation of Jewish Communities: kosher meals and community contacts", "اتحاد الجاليات اليهودية: وجبات كوشير ومعلومات الجالية", "איחוד הקהילות היהודיות: ארוחות כשרות ואנשי קשר בקהילה"), area: "Bucharest", tag: "order", href: "https://www.fedrom.org/" },
          { n: "Chabad of Romania", d: p("Shabbat meals to order", "وجبات السبت بالطلب", "סעודות שבת בהזמנה"), area: "Bucharest", tag: "order", href: "https://www.chabad.org/" },
        ] },
    },
  },
  search: {
    airports: [
      { code: "OTP", city: BUH, name: p("Henri Coandă International", "مطار هنري كواندا الدولي", "נמל התעופה הנרי קואנדה") },
      { code: "CLJ", city: p("Cluj-Napoca", "كلوج نابوكا", "קלוז׳-נאפוקה"), name: p("Cluj International", "مطار كلوج الدولي", "נמל התעופה קלוז׳") },
    ],
    cities: [p("Brașov", "براشوف", "בראשוב"), p("Sibiu", "سيبيو", "סיביו"), p("Sinaia", "سينايا", "סינאיה")],
  },
};
