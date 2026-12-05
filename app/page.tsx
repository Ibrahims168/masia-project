import type { Metadata } from "next";
import { Top, PartnersStrip, Packages } from "@/components/Top";
import { Quiz } from "@/components/Quiz";
import { WhyMasia } from "@/components/WhyMasia";
import { Services, Faq, Contact, Footer } from "@/components/Sections";
import { Destinations } from "@/components/Destinations";
import { Newsletter } from "@/components/Newsletter";
import { Reveal } from "@/components/Reveal";
import { PauseOffscreen } from "@/components/PauseOffscreen";

import { BackToTop } from "@/components/BackToTop";
import { FloatingWhatsApp } from "@/components/StickyCta";
import { t } from "@/lib/i18n";
import { WHATSAPP, EMAIL } from "@/lib/config";
import { AnchorScroll } from "@/components/AnchorScroll";
import { VisaCheck } from "@/components/VisaCheck";
import { Jewish } from "@/components/Jewish";
import { Reviews } from "@/components/Reviews";
import { About } from "@/components/About";
import { InstaFeed } from "@/components/InstaFeed";
import { WhatsAppDeals } from "@/components/WhatsAppDeals";
import { SelfBook } from "@/components/SelfBook";
import { SITE_URL, SOCIAL } from "@/lib/config";
import { DESTINATIONS, countryOf } from "@/lib/destinations";

export const metadata: Metadata = { alternates: { canonical: "/" } };

// Tells search engines this is a travel agency (name, logo, area, social profile).
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  name: "Masia",
  alternateName: "Masia Global Journey",
  url: SITE_URL,
  logo: `${SITE_URL}/brand/masia-logo.jpg`,
  image: `${SITE_URL}/img/hero-phiphi-poster.jpg`,
  description: "Certified travel agency for Asia, Europe, the Caucasus, North America and Morocco: flights, hotels, transfers, tours, honeymoons and kosher / Jewish-heritage trips in one plan.",
  areaServed: [...new Set(["Indonesia", "Sri Lanka", "Singapore", ...DESTINATIONS.filter((d) => d.recommend !== false).map((d) => countryOf(d).en)])],
  sameAs: Object.values(SOCIAL).filter(Boolean),
  telephone: `+${WHATSAPP}`,
  email: EMAIL,
  contactPoint: { "@type": "ContactPoint", telephone: `+${WHATSAPP}`, contactType: "customer service", availableLanguage: ["Hebrew", "English", "Arabic"] },
};

// FAQ answers as structured data (Hebrew, the site default), so Google can show them in results.
const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: t.faq.map((x) => ({ "@type": "Question", name: x.q.he, acceptedAnswer: { "@type": "Answer", text: x.a.he } })),
};

export default function Home() {
  return (
    <main>
      <Top />
      {/* Order follows the visitor: browse → what we do → how → proof → who we are → niche → deals & tools → questions → contact */}
      <Packages />
      <PartnersStrip />
      <Destinations />
      <Quiz />
      <Services />
      <Jewish />
      <WhatsAppDeals />
      <SelfBook />
      <Newsletter />
      <About />
      <WhyMasia />
      <VisaCheck />
      <InstaFeed />
      <Reviews />
      <Faq />
      <Contact />
      <Footer />
      <Reveal />
      <PauseOffscreen />
      <BackToTop />
      <FloatingWhatsApp />
      <AnchorScroll />
      {/* "<" escaped so no text in the data can ever close the <script> tag */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd).replace(/</g, "\\u003c") }} />
    </main>
  );
}
