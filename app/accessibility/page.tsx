import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "הצהרת נגישות | Masia",
  description: "הצהרת הנגישות של אתר Masia: התאמות הנגישות באתר ופרטי יצירת קשר בנושא נגישות.",
  alternates: { canonical: "/accessibility" },
};

export default function Page() {
  return <LegalPage doc="accessibility" />;
}
