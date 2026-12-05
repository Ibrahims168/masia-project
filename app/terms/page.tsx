import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "תנאי שימוש | Masia",
  description: "תנאי השימוש באתר Masia ובשירותי תכנון והזמנת הטיולים שלנו.",
  alternates: { canonical: "/terms" },
};

export default function Page() {
  return <LegalPage doc="terms" />;
}
