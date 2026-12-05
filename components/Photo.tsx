import type React from "react";
import Image, { getImageProps, type ImageProps } from "next/image";
import meta from "@/lib/image-meta.json";

/**
 * Every site photo goes through here. A photo is named by its key, the path under public/img without
 * ".jpg" (e.g. "eu/rome", "hero/paris"). On top of next/image (AVIF/WebP at the displayed size), it adds:
 *  - a colour preview from lib/image-meta.json (regenerate with `node scripts/image-meta.mjs`), so cards and
 *    banners show the photo's colours at once instead of an empty box. It is the ~100-byte thumbnail itself as a
 *    CSS background, scaled up smoothly by the browser (next/image's "blur" wraps it in an SVG filter about five
 *    times larger, which with ~190 photos added ~100 KB to the home page HTML). Icons and avatars (64px or smaller)
 *    get none: they load almost at once;
 *  - the photo's focal point (FOCAL below), so the subject stays in frame whether the photo is cropped to a
 *    tall carousel card, a wide modal banner or a small round thumbnail.
 * A `style.objectPosition` passed by the caller wins over FOCAL.
 */

type Meta = Record<string, { w: number; h: number; b: string }>;
const META = meta as Meta;

// Where the subject sits ("x% y%"), for photos whose subject is off-centre. Others crop around the middle.
// (Card, hero and mobile-hero masters under card/, hero/, hero-m/ are already cropped around their subject.)
export const FOCAL: Record<string, string> = {
  // Asia
  bangkok: "42% 18%",
  krabi: "62% 62%",
  samui: "60% 55%",
  japan: "58% 20%",
  china: "45% 40%",
  vietnam: "58% 55%",
  srilanka: "12% 45%",
  maldives: "55% 45%",
  // Europe
  "eu/paris": "50% 35%",
  "eu/rome": "45% 55%",
  "eu/venice": "62% 36%",
  "eu/athens": "55% 40%",
  "eu/crete": "45% 45%",
  "dest/portugal": "60% 55%",
  // Caucasus & beyond
  "dest/azerbaijan": "56% 30%",
  "dest/georgia": "58% 34%",
  "dest/uae": "53% 25%",
  "dest/turkey": "42% 55%",
  // Jewish heritage (several are tall photos: keep the doorway / façade in frame)
  "jw/london": "45% 65%",
  "jw/rome": "50% 60%",
  "jw/bukhara": "50% 62%",
  "jw/vienna": "50% 60%",
  "jw/rhodes": "50% 60%",
  // People & sections
  "travel/solo": "50% 30%",
  "travel/honeymoon": "50% 60%",
  "travel/couples": "50% 45%",
  "sections/newsletter": "70% 50%",
};

/** "/img/eu/rome.jpg" → "eu/rome" (for data that stores full paths). */
export const imgKey = (src: string) => src.replace(/^\/img\//, "").replace(/\.jpe?g$/i, "");
export const imgSrc = (key: string) => `/img/${key}.jpg`;
/** True when public/img/<key>.jpg exists (listed in lib/image-meta.json). */
export const hasImg = (key: string) => key in META;
/** A destination's carousel-card photo: its own portrait shot (card/<destination key>) when there is one, else its main photo. */
export const cardImg = (d: { k: string; img: string }) => (hasImg(`card/${d.k}`) ? `card/${d.k}` : d.img);

type PhotoProps = Omit<ImageProps, "src" | "alt" | "placeholder" | "blurDataURL"> & { img: string; alt?: string };

const tiny = (sizes?: string) => !!sizes && /^d+px$/.test(sizes) && parseInt(sizes, 10) <= 64;

/** Inline style with the colour preview behind the photo (hidden once the opaque photo paints over it). */
function previewStyle(img: string, pos: string | undefined, style: React.CSSProperties | undefined, sizes?: string): React.CSSProperties | undefined {
  const m = META[img];
  const base = pos ? { objectPosition: pos, ...style } : style;
  if (!m || tiny(sizes)) return base;
  return { backgroundImage: `url(${m.b})`, backgroundSize: "cover", backgroundPosition: pos ?? "50% 50%", ...base };
}

export function Photo({ img, alt = "", style, fill, width, height, sizes, ...rest }: PhotoProps) {
  const m = META[img];
  const pos = FOCAL[img];
  return (
    <Image
      src={imgSrc(img)}
      alt={alt}
      fill={fill}
      // fixed-size photos get their real proportions, so the browser reserves the space (no layout shift)
      width={fill ? undefined : (width ?? m?.w)}
      height={fill ? undefined : (height ?? m?.h)}
      sizes={sizes}
      style={previewStyle(img, pos, style, sizes)}
      {...rest}
    />
  );
}

/**
 * Art-directed full-bleed photo (hero slides): portrait screens (phones, portrait tablets) get a dedicated
 * tall crop (`mobile`, e.g. hero-m/paris, 9:16), everything else the wide cinematic master (`img`, 2:1).
 * The browser downloads only the one that matches, each as AVIF/WebP at the right width.
 * Falls back to a plain <Photo> when the mobile crop does not exist.
 */
export function ArtPhoto({ img, mobile, media = "(max-aspect-ratio: 1/1)", alt = "", sizes = "100vw", className, style, ...rest }:
  Omit<PhotoProps, "fill" | "width" | "height"> & { mobile: string; media?: string }) {
  if (!hasImg(mobile)) return <Photo img={img} alt={alt} fill sizes={sizes} className={className} style={style} {...rest} />;
  const common = { alt, sizes, fill: true as const, ...rest };
  const { props: { srcSet: mobileSet } } = getImageProps({ ...common, src: imgSrc(mobile) });
  // fetchPriority: getImageProps does not add it for `priority`, and the LCP photo should not queue behind small icons
  const { props } = getImageProps({ ...common, ...(rest.priority ? { fetchPriority: "high" as const } : {}), src: imgSrc(img), className, style: previewStyle(img, FOCAL[img], style) });
  return (
    <picture>
      <source media={media} srcSet={mobileSet} sizes={sizes} />
      <img {...props} alt={alt} />
    </picture>
  );
}
