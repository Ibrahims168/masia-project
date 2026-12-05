"use client";
import { useEffect } from "react";
import { StatusPage } from "@/components/StatusPage";

// Shown when a page fails while rendering. The visitor sees a friendly message with retry / home / WhatsApp;
// the technical details go to the server and browser logs only (Next.js hides them from production pages).
export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => { console.error("[page error]", error.digest || error.message); }, [error]);
  return <StatusPage kind="error" onRetry={reset} />;
}
