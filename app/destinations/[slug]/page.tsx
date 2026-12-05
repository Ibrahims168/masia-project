import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DESTINATIONS, destByKey, countryOf } from "@/lib/destinations";
import { SITE_URL } from "@/lib/config";
import { DestinationPage } from "@/components/DestinationPage";

// One static page per destination in the registry (/destinations/<key>): adding a country adds its page,
// its sitemap entry and its structured data automatically.
export const dynamicParams = false;
export function generateStaticParams() {
  return DESTINATIONS.map((d) => ({ slug: d.k }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const d = destByKey((await params).slug);
  if (!d) return {};
  const title = `${d.n.he}: מדריך טיול, ויזה ומידע מעשי | Masia`;
  const description = `${d.d.he} ${d.intro?.he ?? ""}`.trim().slice(0, 300);
  const url = `/destinations/${d.k}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: "article", locale: "he_IL", images: [{ url: `/img/${d.img}.jpg`, alt: d.n.he }] },
    twitter: { card: "summary_large_image", images: [`/img/${d.img}.jpg`] },
  };
}

export default async function Page({ params }: Props) {
  const d = destByKey((await params).slug);
  if (!d) notFound();
  const url = `${SITE_URL}/destinations/${d.k}`;
  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "TouristDestination",
      name: d.n.en,
      alternateName: [d.n.he, d.n.ar],
      description: d.intro?.en ?? d.d.en,
      url,
      image: `${SITE_URL}/img/${d.img}.jpg`,
      containedInPlace: { "@type": "Country", name: countryOf(d).en },
      includesAttraction: d.sights.map((s) => ({ "@type": "TouristAttraction", name: s.en })),
      ...(d.checked ? { dateModified: d.checked } : {}),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Masia", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "יעדים", item: `${SITE_URL}/destinations` },
        { "@type": "ListItem", position: 3, name: d.n.he, item: url },
      ],
    },
  ];
  return (
    <>
      <DestinationPage k={d.k} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
    </>
  );
}
