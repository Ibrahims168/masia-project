import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "מדיניות פרטיות | Masia",
  description: "כיצד Masia אוספת, משתמשת ושומרת על המידע האישי שאתם משאירים באתר ובפניות לתכנון טיול.",
  alternates: { canonical: "/privacy" },
};

export default function Page() {
  return <LegalPage doc="privacy" />;
}
