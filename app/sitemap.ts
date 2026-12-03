import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/config";

// Served at /sitemap.xml so search engines find every page.
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: SITE_URL, lastModified: now, changeFrequency: "weekly", priority: 1 },
    ...["accessibility", "privacy", "terms"].map((p) => ({ url: `${SITE_URL}/${p}`, lastModified: now, changeFrequency: "yearly" as const, priority: 0.3 })),
  ];
}
