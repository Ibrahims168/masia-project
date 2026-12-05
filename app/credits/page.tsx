import type { Metadata } from "next";
import photo from "@/lib/photo-credits.json";
import dest from "@/lib/dest-credits.json";
import sight from "@/lib/sight-credits.json";
import { Wordmark } from "@/components/Top";

// Photo credits: the attribution that Creative Commons BY / BY-SA licences require ("credit the author, name the
// licence, link to it"). Generated from lib/*-credits.json, so adding a photo's record there is enough.
export const metadata: Metadata = {
  title: "קרדיט לתמונות · Photo credits | Masia",
  description: "Authors and licences of the photos used on the Masia website.",
  alternates: { canonical: "/credits" },
};

type Credit = { name: string; file: string; license: string; artist: string; page: string };

const LICENSE_URL: Record<string, string> = {
  "CC0": "https://creativecommons.org/publicdomain/zero/1.0/",
  "FAL": "https://artlibre.org/licence/lal/en/",
};
function licenseUrl(l: string) {
  if (LICENSE_URL[l]) return LICENSE_URL[l];
  const m = /^CC (BY(?:-SA)?) (\d\.\d)(?: ([a-z]{2}))?$/.exec(l);
  return m ? `https://creativecommons.org/licenses/${m[1].toLowerCase()}/${m[2]}/${m[3] ? m[3] + "/" : ""}` : undefined;
}

const ALL: Credit[] = [...(photo as Credit[]), ...(dest as Credit[]), ...(sight as Credit[])];
// one line per source file (several crops can come from the same photo)
const rows = [...new Map(ALL.map((c) => [c.page, c])).values()].sort((a, b) => a.file.localeCompare(b.file));

export default function Page() {
  return (
    <main dir="ltr" lang="en" className="min-h-screen">
      <header className="bg-gradient-to-br from-[#16295A] via-[#0B1A3D] to-[#051127] text-white">
        <div className="mx-auto max-w-4xl px-4 py-5 sm:px-6">
          <a href="/" aria-label="Masia"><Wordmark className="text-[28px]" sizes="90px" /></a>
        </div>
        <div className="mx-auto max-w-4xl px-4 pb-10 pt-4 sm:px-6">
          <h1 className="text-3xl font-extrabold sm:text-5xl">Photo credits <span lang="he" dir="rtl" className="block text-2xl text-white/70 sm:text-3xl">קרדיט לתמונות</span></h1>
          <p className="mt-3 max-w-2xl text-white/70">Many photos on this site are by photographers who share their work under free licences. Thank you. Each photo below links to its original page, author and licence.</p>
        </div>
      </header>
      <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <p className="text-sm text-ink-soft">{rows.length} photos</p>
        <ul className="mt-4 divide-y divide-sand-300 text-[14px]">
          {rows.map((c) => {
            const lu = licenseUrl(c.license);
            return (
              <li key={c.page} className="flex flex-col gap-0.5 py-2.5 sm:flex-row sm:items-baseline sm:gap-3">
                <a href={c.page} target="_blank" rel="noopener noreferrer" className="min-w-0 flex-1 break-words font-semibold text-gold-deep underline-offset-2 hover:underline">{c.file.replace(/_/g, " ").replace(/\.(jpe?g|png|webp)$/i, "")}</a>
                <span className="text-ink-soft">{c.artist || "Unknown author"}</span>
                {lu ? <a href={lu} target="_blank" rel="noopener noreferrer license" className="shrink-0 text-ink-soft underline underline-offset-2">{c.license}</a> : <span className="shrink-0 text-ink-soft">{c.license}</span>}
              </li>
            );
          })}
        </ul>
        <p className="mt-8 text-sm text-ink-soft">Some photos were cropped or resized. Photos not listed here are Masia&apos;s own or used under licence.</p>
      </section>
    </main>
  );
}
