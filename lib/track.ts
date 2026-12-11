// Marketing tracking: Meta Pixel + Google Analytics 4 (loaded in components/Tracking.tsx and app/layout.tsx).
// Only event names are sent, never form contents or contact details.
import { sendGAEvent } from "@next/third-parties/google";

// Every Meta Pixel the site reports to: the site's own one, and the one in the MASIA Travel business portfolio
// (the portfolio that owns the Masia ad account), so ads there can optimise for website leads.
export const META_PIXEL_IDS = ["1700476604854732", "1712258963590044"];
export const GA_ID = "G-1KJXWYKV68";

/** Production site only: not `next dev` and not Vercel preview deployments, so test visits don't pollute the data. */
export const TRACKING_ON = process.env.NODE_ENV === "production" && process.env.NEXT_PUBLIC_VERCEL_ENV !== "preview";

type Fbq = (...args: unknown[]) => void;
const fbq: Fbq = (...args) => { (window as unknown as { fbq?: Fbq }).fbq?.(...args); };
const ga = (event: string) => { if (TRACKING_ON) sendGAEvent("event", event, {}); };

/** The quote (contact) form was sent successfully. */
export function trackLead() {
  fbq("track", "Lead");
  ga("generate_lead");
}

/** A WhatsApp button or link was clicked. */
export function trackWhatsApp() {
  fbq("track", "Contact");
  ga("contact_whatsapp");
}
