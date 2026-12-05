// ---- Edit these before going live -------------------------------------------
// WhatsApp number in international format without "+" (e.g. "970599123456").
// Set NEXT_PUBLIC_WHATSAPP in Vercel → Settings → Environment Variables, or type it here.
export const WHATSAPP = process.env.NEXT_PUBLIC_WHATSAPP || "972552991289"; // 055-299-1289
// Shown under the contact form ("prefer to talk directly?"). Phone is dialled as +WHATSAPP.
export const PHONE = "055-299-1289";
export const EMAIL = "info@masiaofficials.com";
// WhatsApp deals group invite link (WhatsApp → group → Invite via link), e.g. "https://chat.whatsapp.com/AbC123...".
// Until set, the "Join the group" button opens a chat with WHATSAPP asking to be added.
export const WHATSAPP_GROUP = process.env.NEXT_PUBLIC_WHATSAPP_GROUP || "https://chat.whatsapp.com/CXMoS17dysL4Af6Tug9Xxd";
// "Book it yourself" section: Travelor affiliate link (keeps our fid so bookings are credited). Empty = section hidden.
export const TRAVELOR_URL = "https://www.travelor.com/he?fid=86848";

// Packages shown on the home page. Details (itinerary, inclusions) live in lib/i18n.ts under pkd. No prices shown for now.
// deal = the "special deal" label on the card (who the offer is for): couples | friends | family | groups | honeymoon | solo | golden.
export type Deal = "couples" | "friends" | "family" | "groups" | "honeymoon" | "solo" | "golden";
export type PackageItem = { id: string; img: string; nights: number; deal?: Deal };

// Special deals (mainly Greece & Europe), one audience per deal. Set SHOW_DEALS = false to go back to the regular packages list.
export const SHOW_DEALS = true;
const DEAL_PACKAGES: PackageItem[] = [
  { id: "dAthens", img: "pk/athens", nights: 4, deal: "friends" },
  { id: "dSantorini", img: "pk/santorini", nights: 5, deal: "honeymoon" },
  { id: "dRome", img: "pk/rome", nights: 4, deal: "couples" },
  { id: "dThessaloniki", img: "pk/thessaloniki", nights: 4, deal: "solo" },
  { id: "dCyprus", img: "pk/cyprus", nights: 5, deal: "family" },
  { id: "dCrete", img: "pk/crete", nights: 6, deal: "golden" },
  { id: "dBudapest", img: "pk/budapest", nights: 4, deal: "groups" },
];
const YEAR_ROUND_PACKAGES: PackageItem[] = [
  { id: "europe", img: "eu/rome", nights: 7 },
  { id: "swiss", img: "eu/swiss", nights: 6 },
  { id: "santorini", img: "eu/santorini", nights: 5 },
  { id: "phuket", img: "phuket", nights: 5 },
  { id: "tokyo", img: "japan", nights: 6 },
];
export const PACKAGES = SHOW_DEALS ? DEAL_PACKAGES : YEAR_ROUND_PACKAGES;

// "Trusted partners" strip. Only keep airlines/partners you really work with, or set SHOW_PARTNERS = false.
export const SHOW_PARTNERS = true;
// logo = file in public/partners/*.svg; h = display height in px (tuned per logo so they look the same visual size).
export const PARTNERS = [
  { name: "El Al", logo: "elal", h: 22 },
  { name: "Arkia", logo: "arkia", h: 32 },
  { name: "Israir", logo: "israir", h: 26 },
  { name: "Thai Airways", logo: "thai", h: 34 },
  { name: "Singapore Airlines", logo: "sia", h: 18 },
  { name: "Cathay Pacific", logo: "cathay", h: 21 },
  { name: "Japan Airlines", logo: "jal", h: 12 },
  { name: "Emirates", logo: "emirates", h: 50 },
  { name: "Qatar Airways", logo: "qatar", h: 34 },
  { name: "Etihad Airways", logo: "etihad", h: 38 },
  { name: "AirAsia", logo: "airasia", h: 50 },
  { name: "Bangkok Airways", logo: "bangkok", h: 50 },
];

export const DEPARTURES = ["Amman (AMM)", "Tel Aviv (TLV)", "Istanbul (IST)", "Dubai (DXB)", "Cairo (CAI)"];

// ---- Masia brand details: fill these in before going live ---------------------
// Live site address (used for SEO and link previews).
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://masiaofficials.com";
// FormSubmit (or similar) endpoint that delivers the contact and newsletter forms to Masia's inbox,
// e.g. "https://formsubmit.co/ajax/you@masia.com". Until set, the forms show an error instead of sending.
// Default "/api/lead" = our own route (app/api/lead/route.ts), which e-mails a designed lead card to info@masiaofficials.com.
// It sends through the Hostinger mailbox and needs SMTP_PASS set in Vercel; see that file for details.
export const FORM_ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT || "/api/lead";
// Social profiles; leave a value empty to hide its icon.
export const SOCIAL = {
  instagram: "https://www.instagram.com/masia_officials",
  facebook: "https://www.facebook.com/share/1FiMw1yGqU/",
};

// ---- Legal pages (accessibility statement, privacy, terms): fill these in before going live ----
// Empty values show as "[to be completed]" on the pages, so nothing is ever made up.
export const BUSINESS = {
  legalName: "",        // registered business name, e.g. "מסיה טורס בע״מ"
  regNumber: "",        // company / licensed-dealer number (ח.פ. / ע.מ.)
  address: "",          // office address
  email: "",            // contact e-mail for privacy & accessibility requests
  phone: "055-299-1289",
  a11yContact: "",      // name of the accessibility coordinator (רכז/ת נגישות)
  updated: "נובמבר 2026 / November 2026",
};

// Floating accessibility menu (components/A11yMenu.tsx). Hidden for now; set to true to show it.
export const SHOW_A11Y_MENU = false;
