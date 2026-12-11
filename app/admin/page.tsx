import type { Metadata } from "next";
import { Admin } from "@/components/Admin";

// Masia's private CRM dashboard. Signs in against the CRM database (lib/crm.ts); the page itself holds no data.
export const metadata: Metadata = {
  title: "Masia | ניהול",
  robots: { index: false, follow: false, nocache: true },
};

export default function Page() {
  return <Admin />;
}
