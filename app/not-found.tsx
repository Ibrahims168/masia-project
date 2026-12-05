import type { Metadata } from "next";
import { StatusPage } from "@/components/StatusPage";

export const metadata: Metadata = { title: "העמוד לא נמצא | Masia", robots: { index: false } };

export default function NotFound() {
  return <StatusPage kind="404" />;
}
