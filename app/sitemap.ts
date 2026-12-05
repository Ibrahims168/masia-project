import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/config";
import { DESTINATIONS } from "@/lib/destinations";

// Served at /sitemap.xml so search engines find every page, including one page per destination in the registry.
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: SITE_URL, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/destinations`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    ...DESTINATIONS.map((d) => ({
      url: `${SITE_URL}/destinations/${d.k}`,
      lastModified: d.checked ? new Date(d.checked) : now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...["accessibility", "privacy", "terms", "credits"].map((p) => ({ url: `${SITE_URL}/${p}`, lastModified: now, changeFrequency: "yearly" as const, priority: 0.3 })),
  ];
}
