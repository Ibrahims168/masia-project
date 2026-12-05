import type { Metadata } from "next";
import { DestinationIndex } from "@/components/DestinationPage";

export const metadata: Metadata = {
  title: "כל היעדים: מדריכי טיול, ויזה ומורשת יהודית | Masia",
  description: "מדריכים ליעדים שאנחנו מתכננים אליהם טיולים: עונה מומלצת, טיסות מנתב״ג, ויזה לדרכון ישראלי, עלויות, מורשת יהודית ואזהרות מסע.",
  alternates: { canonical: "/destinations" },
};

export default function Page() {
  return <DestinationIndex />;
}
