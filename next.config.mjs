const isDev = process.env.NODE_ENV !== "production";
// Vercel sets VERCEL_ENV to "production" | "preview" | "development". Preview deployments get the Vercel toolbar.
const isPreview = process.env.VERCEL_ENV === "preview";
const vercelLive = isPreview ? " https://vercel.live" : "";

// Content Security Policy: only this site's own scripts, styles, fonts and images (photos are served locally and
// through /_next/image), the form posts to /api/lead, and the only embedded third party is the OpenStreetMap
// iframe in the Jewish-trips section. 'unsafe-inline' scripts are needed by Next.js's inline bootstrap
// (no nonce-based rendering here); 'unsafe-eval' only in `next dev` (React Refresh).
// Marketing tracking (lib/track.ts): Meta Pixel and Google Analytics 4 load their scripts and send hits to these hosts.
const META = "https://connect.facebook.net https://www.facebook.com";
const GA = "https://www.googletagmanager.com https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com";
// Masia CRM (lib/crm.ts, app/admin): the Supabase project that stores leads and site activity.
const CRM = "https://yjraxxxnbtduwjchxuoj.supabase.co";
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://connect.facebook.net https://www.googletagmanager.com${vercelLive}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob: ${META} ${GA}${vercelLive}`,
  "font-src 'self' data:",
  `connect-src 'self'${isDev ? " ws: wss:" : ""} ${META} ${GA} ${CRM}${vercelLive}`,
  `frame-src https://www.openstreetmap.org${vercelLive}`,
  "media-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  // No upgrade-insecure-requests: every asset is same-origin and relative, HSTS already forces HTTPS, and Safari
  // applies the upgrade even to http://localhost, which breaks local `next start` testing.
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  // HTTPS only (Vercel serves production over HTTPS). No includeSubDomains/preload: other subdomains of the
  // domain (e.g. mail/webmail at the e-mail host) are not under this site's control.
  ...(isDev ? [] : [{ key: "Strict-Transport-Security", value: "max-age=63072000" }]),
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  // Always put <title>, description, canonical and Open Graph tags in <head>. By default Next.js 15 streams them
  // into <body> for visitors it doesn't recognise as bots, which some crawlers and link-preview fetchers miss.
  // All metadata here is static, so this costs nothing.
  htmlLimitedBots: /.*/,
  images: {
    // AVIF first (typically 20–30% smaller than WebP at the same quality), WebP for browsers without AVIF.
    formats: ["image/avif", "image/webp"],
    // Image qualities the site uses: 75 = default, 90 = the sharper photos in the WhatsApp-deals phone mockup.
    // (Next.js 16 requires every quality used by <Image> to be listed here.)
    qualities: [75, 90],
    // No long minimumCacheTTL on purpose: photos are replaced under the same file name, and a long cache
    // would keep serving the old optimized copy.
  },
  async rewrites() { return [{ source: "/crm", destination: "https://masiatravels.github.io/crm/index.html" }, { source: "/crm/:path*", destination: "https://masiatravels.github.io/crm/:path*" }]; }, async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // Preview/staging deployments must never be indexed (robots.ts also disallows everything there).
      ...(process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production"
        ? [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }]
        : []),
    ];
  },
};
export default nextConfig;
