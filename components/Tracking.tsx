"use client";
import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { META_PIXEL_IDS, trackWhatsApp } from "@/lib/track";
import { ping, signal } from "@/lib/crm";

// Meta Pixel base code (PageView on load), a PageView on every client-side route change, and the WhatsApp
// "Contact" event for every WhatsApp button or link on the site (one listener, so new buttons are covered too).
// Rendered only when TRACKING_ON (app/layout.tsx). GA4 is loaded separately with @next/third-parties.
const WHATSAPP_LINK = /^https?:\/\/(wa\.me|(api|chat|web)\.whatsapp\.com)\//i;

export function Tracking() {
  const pathname = usePathname();
  const first = useRef(true);

  // the base code already sends the first PageView; later route changes send their own
  useEffect(() => {
    if (!pathname.startsWith("/admin")) ping(true); // CRM: a page view (lib/crm.ts); the dashboard itself is not a visit
    if (first.current) { first.current = false; return; }
    (window as unknown as { fbq?: (...a: unknown[]) => void }).fbq?.("track", "PageView");
  }, [pathname]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (a && WHATSAPP_LINK.test(a.href)) { trackWhatsApp(); signal("whatsapp", location.pathname); }
    };
    document.addEventListener("click", onClick, true); // capture: runs even if a handler stops the click
    // CRM heartbeat: "who is on the site now" counts tabs that pinged in the last minute (visible tabs only).
    const beat = setInterval(() => { if (document.visibilityState === "visible" && !location.pathname.startsWith("/admin")) ping(false); }, 30_000);
    return () => { document.removeEventListener("click", onClick, true); clearInterval(beat); };
  }, []);

  return (
    <>
      <Script id="meta-pixel" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: `
!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
${META_PIXEL_IDS.map((id) => `fbq('init','${id}');`).join("")}fbq('track','PageView');` }} />
      <noscript>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {META_PIXEL_IDS.map((id) => <img key={id} height="1" width="1" style={{ display: "none" }} alt="" src={`https://www.facebook.com/tr?id=${id}&ev=PageView&noscript=1`} />)}
      </noscript>
    </>
  );
}
