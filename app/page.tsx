import { Top, PartnersStrip, Packages } from "@/components/Top";
import { Quiz } from "@/components/Quiz";
import { WhyMasia } from "@/components/WhyMasia";
import { Destinations, Services, Faq, Contact, Footer } from "@/components/Sections";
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

// Tells search engines this is a travel agency (name, logo, area, social profile).
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  name: "Masia",
  alternateName: "Masia Global Journey",
  url: SITE_URL,
  logo: `${SITE_URL}/brand/masia-logo.jpg`,
  image: `${SITE_URL}/img/hero-phiphi-poster.jpg`,
  description: "Certified travel agency for Asia and Europe: flights, hotels, transfers, tours, honeymoons and kosher / Jewish-heritage trips in one plan.",
  areaServed: ["Thailand", "Japan", "Maldives", "Indonesia", "Sri Lanka", "Vietnam", "Singapore", "France", "Italy", "Czechia", "Netherlands", "Switzerland", "Greece"],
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
    </main>
  );
}
