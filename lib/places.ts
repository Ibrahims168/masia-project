// Airports and popular cities/areas for the search box autocomplete (transfers pick-up / drop-off, departure city).
// Names in all three site languages so visitors can type in Hebrew, Arabic or English, or just the airport code.
import type { Lang } from "@/lib/i18n";
import { COUNTRIES as DEST_COUNTRIES } from "@/lib/destinations/countries";

type T3 = Record<Lang, string>;
// any: "Bangkok (all airports)" — a city that has more than one airport.
export type Place = { id: string; kind: "airport" | "city" | "country"; code?: string; name: T3; city: T3; country: T3; any?: boolean };

const p = (en: string, ar: string, he: string): T3 => ({ en, ar, he });

// Countries (shared)
const C = {
  il: p("Israel", "إسرائيل", "ישראל"), jo: p("Jordan", "الأردن", "ירדן"), ae: p("United Arab Emirates", "الإمارات", "איחוד האמירויות"),
  tr: p("Turkey", "تركيا", "טורקיה"), eg: p("Egypt", "مصر", "מצרים"), cy: p("Cyprus", "قبرص", "קפריסין"), ge: p("Georgia", "جورجيا", "גאורגיה"),
  th: p("Thailand", "تايلاند", "תאילנד"), jp: p("Japan", "اليابان", "יפן"), vn: p("Vietnam", "فيتنام", "וייטנאם"),
  id: p("Indonesia", "إندونيسيا", "אינדונזיה"), mv: p("Maldives", "المالديف", "האיים המלדיביים"), lk: p("Sri Lanka", "سريلانكا", "סרי לנקה"),
  sg: p("Singapore", "سنغافورة", "סינגפור"), fr: p("France", "فرنسا", "צרפת"), it: p("Italy", "إيطاليا", "איטליה"),
  cz: p("Czech Republic", "التشيك", "צ׳כיה"), nl: p("Netherlands", "هولندا", "הולנד"), ch: p("Switzerland", "سويسرا", "שווייץ"),
  gr: p("Greece", "اليونان", "יוון"), gb: p("United Kingdom", "المملكة المتحدة", "בריטניה"), es: p("Spain", "إسبانيا", "ספרד"),
  at: p("Austria", "النمسا", "אוסטריה"), hu: p("Hungary", "المجر", "הונגריה"), de: p("Germany", "ألمانيا", "גרמניה"),
  hk: p("Hong Kong", "هونغ كونغ", "הונג קונג"), my: p("Malaysia", "ماليزيا", "מלזיה"), kr: p("South Korea", "كوريا الجنوبية", "דרום קוריאה"),
  qa: p("Qatar", "قطر", "קטאר"), pt: p("Portugal", "البرتغال", "פורטוגל"), ph: p("Philippines", "الفلبين", "הפיליפינים"),
  cn: p("China", "الصين", "סין"), in: p("India", "الهند", "הודו"), tz: p("Tanzania", "تنزانيا", "טנזניה"), sc: p("Seychelles", "سيشل", "סיישל"),
  mu: p("Mauritius", "موريشيوس", "מאוריציוס"), ma: p("Morocco", "المغرب", "מרוקו"), hr: p("Croatia", "كرواتيا", "קרואטיה"), me: p("Montenegro", "الجبل الأسود", "מונטנגרו"),
};
type CK = keyof typeof C;

const air = (code: string, country: CK, city: T3, name: T3): Place => ({ id: code, kind: "airport", code, name, city, country: C[country] });
const city = (id: string, country: CK, name: T3, area?: T3): Place => ({ id, kind: "city", name, city: area ?? name, country: C[country] });

// Cities reused by airports and areas
const BKK = p("Bangkok", "بانكوك", "בנגקוק"), HKT = p("Phuket", "فوكيت", "פוקט"), KBV = p("Krabi", "كرابي", "קראבי"), USM = p("Koh Samui", "كو ساموي", "קוסמוי");
const TYO = p("Tokyo", "طوكيو", "טוקיו"), OSA = p("Osaka", "أوساكا", "אוסקה"), BALI = p("Bali", "بالي", "באלי"), PAR = p("Paris", "باريس", "פריז");
const ROM = p("Rome", "روما", "רומא"), SANT = p("Santorini", "سانتوريني", "סנטוריני"), MAL = p("Malé", "ماليه", "מאלה");

export const PLACES: Place[] = [
  // Departure hubs
  air("TLV", "il", p("Tel Aviv", "تل أبيب", "תל אביב"), p("Ben Gurion Airport", "مطار بن غوريون", "נתב״ג בן גוריון")),
  air("ETM", "il", p("Eilat", "إيلات", "אילת"), p("Ramon Airport", "مطار رامون", "נמל התעופה רמון")),
  air("AMM", "jo", p("Amman", "عمّان", "עמאן"), p("Queen Alia Airport", "مطار الملكة علياء", "נמל התעופה המלכה עליא")),
  air("AQJ", "jo", p("Aqaba", "العقبة", "עקבה"), p("King Hussein Airport", "مطار الملك حسين", "נמל התעופה המלך חוסיין")),
  air("DXB", "ae", p("Dubai", "دبي", "דובאי"), p("Dubai International", "مطار دبي الدولي", "נמל התעופה הבינלאומי דובאי")),
  air("AUH", "ae", p("Abu Dhabi", "أبوظبي", "אבו דאבי"), p("Zayed International", "مطار زايد الدولي", "נמל התעופה זאיד")),
  air("IST", "tr", p("Istanbul", "إسطنبول", "איסטנבול"), p("Istanbul Airport", "مطار إسطنبول", "נמל התעופה איסטנבול")),
  air("SAW", "tr", p("Istanbul", "إسطنبول", "איסטנבול"), p("Sabiha Gökçen", "مطار صبيحة كوكجن", "סביהה גוקצ׳ן")),
  air("CAI", "eg", p("Cairo", "القاهرة", "קהיר"), p("Cairo International", "مطار القاهرة الدولي", "נמל התעופה קהיר")),
  air("LCA", "cy", p("Larnaca", "لارنكا", "לרנקה"), p("Larnaca International", "مطار لارنكا الدولي", "נמל התעופה לרנקה")),
  air("TBS", "ge", p("Tbilisi", "تبليسي", "טביליסי"), p("Tbilisi International", "مطار تبليسي الدولي", "נמל התעופה טביליסי")),
  // Thailand
  air("BKK", "th", BKK, p("Suvarnabhumi Airport", "مطار سوفارنابومي", "סוברנבומי")),
  air("DMK", "th", BKK, p("Don Mueang Airport", "مطار دون موانغ", "דון מואנג")),
  air("HKT", "th", HKT, p("Phuket International", "مطار فوكيت الدولي", "נמל התעופה פוקט")),
  air("KBV", "th", KBV, p("Krabi International", "مطار كرابي الدولي", "נמל התעופה קראבי")),
  air("USM", "th", USM, p("Samui Airport", "مطار ساموي", "נמל התעופה סמוי")),
  air("CNX", "th", p("Chiang Mai", "شيانغ ماي", "צ׳יאנג מאי"), p("Chiang Mai International", "مطار شيانغ ماي", "נמל התעופה צ׳יאנג מאי")),
  // Japan
  air("NRT", "jp", TYO, p("Narita Airport", "مطار ناريتا", "נריטה")),
  air("HND", "jp", TYO, p("Haneda Airport", "مطار هانيدا", "הנדה")),
  air("KIX", "jp", OSA, p("Kansai International", "مطار كانساي الدولي", "קנסאי")),
  // Vietnam
  air("SGN", "vn", p("Ho Chi Minh City", "هو تشي منه", "הו צ׳י מין"), p("Tan Son Nhat Airport", "مطار تان سون نيات", "טאן סון נהאט")),
  air("HAN", "vn", p("Hanoi", "هانوي", "האנוי"), p("Noi Bai Airport", "مطار نوي باي", "נוי באי")),
  air("DAD", "vn", p("Da Nang", "دا نانغ", "דה נאנג"), p("Da Nang International", "مطار دا نانغ الدولي", "נמל התעופה דה נאנג")),
  // Indonesia, Maldives, Sri Lanka, Singapore
  air("DPS", "id", BALI, p("Ngurah Rai Airport (Denpasar)", "مطار نغوراه راي (دنباسار)", "נגורה ראי (דנפסר)")),
  air("MLE", "mv", MAL, p("Velana International", "مطار فيلانا الدولي", "נמל התעופה ולנה")),
  air("CMB", "lk", p("Colombo", "كولومبو", "קולומבו"), p("Bandaranaike International", "مطار باندارانايكا الدولي", "בנדרנאיקה")),
  air("SIN", "sg", p("Singapore", "سنغافورة", "סינגפור"), p("Changi Airport", "مطار شانغي", "צ׳אנגי")),
  // Europe
  air("CDG", "fr", PAR, p("Charles de Gaulle Airport", "مطار شارل ديغول", "שארל דה גול")),
  air("ORY", "fr", PAR, p("Orly Airport", "مطار أورلي", "אורלי")),
  air("NCE", "fr", p("Nice", "نيس", "ניס"), p("Nice Côte d'Azur", "مطار نيس كوت دازور", "נמל התעופה ניס")),
  air("FCO", "it", ROM, p("Fiumicino Airport", "مطار فيوميتشينو", "פיומיצ׳ינו")),
  air("MXP", "it", p("Milan", "ميلانو", "מילאנו"), p("Malpensa Airport", "مطار مالبينسا", "מלפנסה")),
  air("VCE", "it", p("Venice", "البندقية", "ונציה"), p("Marco Polo Airport", "مطار ماركو بولو", "מרקו פולו")),
  air("PRG", "cz", p("Prague", "براغ", "פראג"), p("Václav Havel Airport", "مطار فاتسلاف هافل", "ואצלב האבל")),
  air("AMS", "nl", p("Amsterdam", "أمستردام", "אמסטרדם"), p("Schiphol Airport", "مطار سخيبول", "סכיפהול")),
  air("ZRH", "ch", p("Zurich", "زيورخ", "ציריך"), p("Zurich Airport", "مطار زيورخ", "נמל התעופה ציריך")),
  air("GVA", "ch", p("Geneva", "جنيف", "ז׳נבה"), p("Geneva Airport", "مطار جنيف", "נמל התעופה ז׳נבה")),
  air("ATH", "gr", p("Athens", "أثينا", "אתונה"), p("Athens International", "مطار أثينا الدولي", "נמל התעופה אתונה")),
  air("JTR", "gr", SANT, p("Santorini Airport", "مطار سانتوريني", "נמל התעופה סנטוריני")),
  air("LHR", "gb", p("London", "لندن", "לונדון"), p("Heathrow Airport", "مطار هيثرو", "הית׳רו")),
  air("BCN", "es", p("Barcelona", "برشلونة", "ברצלונה"), p("El Prat Airport", "مطار إل برات", "אל פראט")),
  air("VIE", "at", p("Vienna", "فيينا", "וינה"), p("Vienna International", "مطار فيينا الدولي", "נמל התעופה וינה")),
  air("BUD", "hu", p("Budapest", "بودابست", "בודפשט"), p("Ferenc Liszt Airport", "مطار فيرينتس ليست", "פרנץ ליסט")),
  air("MUC", "de", p("Munich", "ميونخ", "מינכן"), p("Munich Airport", "مطار ميونخ", "נמל התעופה מינכן")),
  air("FRA", "de", p("Frankfurt", "فرانكفورت", "פרנקפורט"), p("Frankfurt Airport", "مطار فرانكفورت", "נמל התעופה פרנקפורט")),
  air("BER", "de", p("Berlin", "برلين", "ברלין"), p("Brandenburg Airport", "مطار براندنبورغ", "נמל התעופה ברנדנבורג")),
  air("MAD", "es", p("Madrid", "مدريد", "מדריד"), p("Barajas Airport", "مطار باراخاس", "בראחס")),
  air("LIS", "pt", p("Lisbon", "لشبونة", "ליסבון"), p("Humberto Delgado Airport", "مطار لشبونة", "נמל התעופה ליסבון")),
  air("DBV", "hr", p("Dubrovnik", "دوبروفنيك", "דוברובניק"), p("Dubrovnik Airport", "مطار دوبروفنيك", "נמל התעופה דוברובניק")),
  air("TIV", "me", p("Tivat", "تيفات", "טיבאט"), p("Tivat Airport", "مطار تيفات", "נמל התעופה טיבאט")),
  air("RAK", "ma", p("Marrakech", "مراكش", "מרקש"), p("Menara Airport", "مطار المنارة", "נמל התעופה מנרה")),
  // More of Asia & islands
  air("HKG", "hk", p("Hong Kong", "هونغ كونغ", "הונג קונג"), p("Hong Kong International", "مطار هونغ كونغ الدولي", "נמל התעופה הונג קונג")),
  air("KUL", "my", p("Kuala Lumpur", "كوالالمبور", "קואלה לומפור"), p("Kuala Lumpur International", "مطار كوالالمبور الدولي", "נמל התעופה קואלה לומפור")),
  air("LGK", "my", p("Langkawi", "لنكاوي", "לנגקאווי"), p("Langkawi International", "مطار لنكاوي", "נמל התעופה לנגקאווי")),
  air("ICN", "kr", p("Seoul", "سيول", "סיאול"), p("Incheon International", "مطار إنتشون الدولي", "אינצ׳ון")),
  air("DOH", "qa", p("Doha", "الدوحة", "דוחה"), p("Hamad International", "مطار حمد الدولي", "נמל התעופה חמד")),
  air("MNL", "ph", p("Manila", "مانيلا", "מנילה"), p("Ninoy Aquino International", "مطار نينوي أكينو", "נינוי אקינו")),
  air("PEK", "cn", p("Beijing", "بكين", "בייג׳ינג"), p("Beijing Capital", "مطار بكين الدولي", "נמל התעופה בייג׳ינג")),
  air("PVG", "cn", p("Shanghai", "شنغهاي", "שנגחאי"), p("Pudong International", "مطار بودونغ الدولي", "פודונג")),
  air("DEL", "in", p("Delhi", "دلهي", "דלהי"), p("Indira Gandhi International", "مطار أنديرا غاندي", "אינדירה גנדי")),
  air("GOI", "in", p("Goa", "غوا", "גואה"), p("Goa International", "مطار غوا", "נמל התעופה גואה")),
  air("ZNZ", "tz", p("Zanzibar", "زنجبار", "זנזיבר"), p("Abeid Amani Karume Airport", "مطار زنجبار", "נמל התעופה זנזיבר")),
  air("SEZ", "sc", p("Mahé", "ماهي", "מאהה"), p("Seychelles International", "مطار سيشل الدولي", "נמל התעופה סיישל")),
  air("MRU", "mu", p("Mauritius", "موريشيوس", "מאוריציוס"), p("Sir Seewoosagur Ramgoolam", "مطار موريشيوس", "נמל התעופה מאוריציוס")),

  // Cities and hotel areas (transfer drop-offs)
  city("bkk-city", "th", p("Bangkok city center", "وسط بانكوك", "מרכז בנגקוק"), BKK),
  city("sukhumvit", "th", p("Sukhumvit", "سوخومفيت", "סוקומוויט"), BKK),
  city("pattaya", "th", p("Pattaya", "باتايا", "פטאיה")),
  city("huahin", "th", p("Hua Hin", "هوا هين", "הואה הין")),
  city("patong", "th", p("Patong Beach", "شاطئ باتونغ", "חוף פטונג"), HKT),
  city("kata", "th", p("Kata & Karon", "كاتا وكارون", "קטה וקרון"), HKT),
  city("aonang", "th", p("Ao Nang", "آو نانغ", "אאו נאנג"), KBV),
  city("phiphi", "th", p("Koh Phi Phi", "جزيرة في في", "קו פי פי"), KBV),
  city("chaweng", "th", p("Chaweng", "تشاوينغ", "צ׳אוונג"), USM),
  city("shinjuku", "jp", p("Shinjuku", "شينجوكو", "שינג׳וקו"), TYO),
  city("ginza", "jp", p("Ginza", "غينزا", "גינזה"), TYO),
  city("kyoto", "jp", p("Kyoto", "كيوتو", "קיוטו")),
  city("osaka", "jp", p("Osaka city center", "وسط أوساكا", "מרכז אוסקה"), OSA),
  city("halong", "vn", p("Ha Long Bay", "خليج ها لونغ", "מפרץ הא לונג")),
  city("hoian", "vn", p("Hoi An", "هوي آن", "הוי אן")),
  city("ubud", "id", p("Ubud", "أوبود", "אובוד"), BALI),
  city("seminyak", "id", p("Seminyak", "سيمينياك", "סמיניאק"), BALI),
  city("nusadua", "id", p("Nusa Dua", "نوسا دوا", "נוסה דואה"), BALI),
  city("kuta", "id", p("Kuta", "كوتا", "קוטה"), BALI),
  city("male", "mv", p("Malé seaplane terminal", "محطة الطائرات المائية – ماليه", "טרמינל מטוסי הים – מאלה"), MAL),
  city("kandy", "lk", p("Kandy", "كاندي", "קנדי")),
  city("galle", "lk", p("Galle", "غالي", "גאלה")),
  city("marina", "sg", p("Marina Bay", "مارينا باي", "מרינה ביי"), p("Singapore", "سنغافورة", "סינגפור")),
  city("paris-c", "fr", p("Paris city center", "وسط باريس", "מרכז פריז"), PAR),
  city("disney", "fr", p("Disneyland Paris", "ديزني لاند باريس", "דיסנילנד פריז"), PAR),
  city("rome-c", "it", p("Rome city center", "وسط روما", "מרכז רומא"), ROM),
  city("florence", "it", p("Florence", "فلورنسا", "פירנצה")),
  city("prague-c", "cz", p("Prague Old Town", "البلدة القديمة – براغ", "העיר העתיקה – פראג"), p("Prague", "براغ", "פראג")),
  city("ams-c", "nl", p("Amsterdam city center", "وسط أمستردام", "מרכז אמסטרדם"), p("Amsterdam", "أمستردام", "אמסטרדם")),
  city("interlaken", "ch", p("Interlaken", "إنترلاكن", "אינטרלאקן")),
  city("lucerne", "ch", p("Lucerne", "لوسيرن", "לוצרן")),
  city("zermatt", "ch", p("Zermatt", "زيرمات", "צרמאט")),
  city("fira", "gr", p("Fira", "فيرا", "פירה"), SANT),
  city("oia", "gr", p("Oia", "أويا", "אויה"), SANT),
  city("athens-c", "gr", p("Athens city center", "وسط أثينا", "מרכז אתונה"), p("Athens", "أثينا", "אתונה")),
];

// Countries added through the destination registry (lib/destinations/countries): their airports and main cities
// join the search automatically, so a new country needs no change here.
for (const c of DEST_COUNTRIES) {
  const ck = c.iso as CK;
  if (!(ck in C)) (C as Record<string, T3>)[ck] = c.name;
  const names = new Map(c.search.airports.map((a) => [a.code, a]));
  for (const a of [...(c.dest.airports ?? []), ...c.search.airports]) {
    if (PLACES.some((x) => x.code === a.code)) continue;
    PLACES.push(air(a.code, ck, a.city, names.get(a.code)?.name ?? a.city));
  }
  for (const n of [...(c.dest.cities ?? []), ...c.search.cities]) {
    if (PLACES.some((x) => x.city.en === n.en || x.name.en === n.en)) continue;
    PLACES.push(city(`dc-${c.iso}-${n.en.toLowerCase().replace(/[^a-z]+/g, "-")}`, ck, n));
  }
}

// Shown before the visitor types anything.
// Destinations ("where do you want to go?"): countries + every city (from airports and areas), one entry per city.
const COUNTRIES: Place[] = Object.entries(C).map(([k, c]) => ({ id: `cc-${k}`, kind: "country", name: c, city: c, country: c }));
const AIRPORT_CITIES: Place[] = [];
for (const pl of PLACES) {
  if (pl.kind !== "airport" || AIRPORT_CITIES.some((x) => x.name.en === pl.city.en)) continue;
  AIRPORT_CITIES.push({ id: `c-${pl.code}`, kind: "city", name: pl.city, city: pl.city, country: pl.country });
}
const DESTS: Place[] = [...COUNTRIES, ...AIRPORT_CITIES, ...PLACES.filter((x) => x.kind === "city")];
const ANY_CITIES: Place[] = AIRPORT_CITIES
  .filter((c) => PLACES.filter((x) => x.kind === "airport" && x.city.en === c.name.en).length > 1)
  .map((c) => ({ ...c, id: `any-${c.id}`, any: true }));
const ALL = [...PLACES, ...COUNTRIES, ...AIRPORT_CITIES, ...ANY_CITIES];

// Shown before the visitor types anything.
export const POPULAR_PICKUP = ["BKK", "HKT", "KBV", "DPS", "MLE", "NRT", "CDG", "FCO"];
export const POPULAR_FROM = ["TLV", "AMM", "DXB", "IST", "CAI"];
export const POPULAR_DEST = ["c-BKK", "c-HKT", "c-KBV", "c-MLE", "c-DPS", "c-NRT", "c-CDG", "c-JTR"];

const ANY = p("all airports", "كل المطارات", "כל שדות התעופה");
// Words that only add length to an airport name ("Phuket International Airport" → "Phuket").
const FILLER = new Set(["airport", "international", "intl", "נמל", "התעופה", "הבינלאומי", "נתב״ג", "–", "مطار", "الدولي"]);

// Main line in the list, Skyscanner style: "Bangkok Suvarnabhumi", "Phuket", "Bangkok (all airports)".
export function placeTitle(pl: Place, lang: Lang) {
  if (pl.any) return `${pl.city[lang]} (${ANY[lang]})`;
  if (pl.kind !== "airport") return pl.name[lang];
  const short = pl.name[lang].replace(/\(.*?\)/g, "").split(/\s+/).filter((w) => w && !FILLER.has(w.toLowerCase())).join(" ");
  return !short || pl.city[lang].includes(short) || short.includes(pl.city[lang]) ? pl.city[lang] : `${pl.city[lang]} ${short}`;
}
// Second line: where it is.
export function placeSub(pl: Place, lang: Lang, countryWord: string) {
  if (pl.kind === "country") return countryWord;
  return pl.kind === "city" && !pl.any && pl.city[lang] !== pl.name[lang] ? `${pl.city[lang]}, ${pl.country[lang]}` : pl.country[lang];
}

// What goes into the field (and the lead e-mail) once a place is chosen.
export function placeLabel(pl: Place, lang: Lang) {
  if (pl.kind === "country" || pl.any) return placeTitle(pl, lang);
  if (pl.kind === "airport") return `${placeTitle(pl, lang)} (${pl.code})`;
  return pl.city[lang] === pl.name[lang] ? `${pl.name[lang]}, ${pl.country[lang]}` : `${pl.name[lang]}, ${pl.city[lang]}`;
}

const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[׳'`"]/g, "").trim();

// mode: "all" (transfers: airports + areas), "airports" (departure city), "dest" (countries + cities).
// Matches any language, airport codes (also partial: "hk" → HKT, HKG) and countries. Best matches first.
export function searchPlaces(q: string, opts: { mode?: "all" | "airports" | "dest"; limit?: number } = {}) {
  const n = norm(q);
  if (!n) return [];
  const mode = opts.mode ?? "all";
  const pool = mode === "dest" ? DESTS : mode === "airports" ? [...ANY_CITIES, ...PLACES.filter((x) => x.kind === "airport")] : [...ANY_CITIES, ...PLACES];
  const out: { pl: Place; score: number }[] = [];
  for (const pl of pool) {
    const names = [pl.name, pl.city].flatMap((x) => [x.en, x.he, x.ar]).map(norm);
    const words = names.flatMap((x) => x.split(/[\s,–()-]+/));
    const countries = [pl.country.en, pl.country.he, pl.country.ar].map(norm);
    const code = pl.code ? norm(pl.code) : "";
    let score = 0;
    if (code && code === n) score = 100;
    else if (names.some((x) => x === n)) score = 90;
    else if (code && n.length >= 2 && code.startsWith(n)) score = 75;
    else if (names.some((x) => x.startsWith(n))) score = 65;
    else if (words.some((w) => w.startsWith(n))) score = 55;
    else if (names.some((x) => x.includes(n))) score = 40;
    else if (countries.some((x) => x.startsWith(n))) score = 25;
    if (!score) continue;
    // Destinations: countries and main cities before small areas. Transfers: airports first.
    score += mode === "dest" ? ({ country: 6, city: pl.id.startsWith("c-") ? 4 : 0, airport: 0 })[pl.kind] : pl.any ? 6 : pl.kind === "airport" ? 5 : 0;
    out.push({ pl, score });
  }
  return out.sort((a, b) => b.score - a.score).slice(0, opts.limit ?? 8).map((x) => x.pl);
}

export const placesById = (ids: string[]) => ids.map((id) => ALL.find((x) => x.id === id)!).filter(Boolean);
