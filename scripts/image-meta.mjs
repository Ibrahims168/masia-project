// Builds lib/image-meta.json: intrinsic size + a tiny blurred preview for every photo in public/img,
// used by <Photo> (components/Photo.tsx) for a smooth blur-up while the real image loads.
// Re-run after adding or replacing a photo:  node scripts/image-meta.mjs
//
// Optional: `node scripts/image-meta.mjs --normalize path/to/new.jpg` first resizes a new photo to the
// site's master size (max 2400px, sRGB, progressive mozjpeg q82, metadata stripped) in place.
// next/image serves AVIF/WebP at the right size from these masters, so they only need to be sharp, not small.
import sharp from "sharp";
import { readdir, writeFile, readFile } from "node:fs/promises";
import path from "node:path";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1")), "..");
const IMG = path.join(ROOT, "public", "img");
const OUT = path.join(ROOT, "lib", "image-meta.json");
const SKIP = new Set(["sights"]); // unused legacy thumbnails

async function normalize(file) {
  const buf = await readFile(file);
  const info = await sharp(buf).rotate().resize({ width: 2400, height: 2400, fit: "inside", withoutEnlargement: true })
    .toColourspace("srgb").jpeg({ quality: 82, mozjpeg: true, progressive: true }).toFile(file);
  console.log(`normalized ${path.relative(ROOT, file)} → ${info.width}x${info.height}, ${(info.size / 1024) | 0} KB`);
}

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    if (e.isDirectory()) { if (!SKIP.has(e.name)) out.push(...(await walk(path.join(dir, e.name)))); }
    else if (/\.jpe?g$/i.test(e.name)) out.push(path.join(dir, e.name));
  }
  return out;
}

const args = process.argv.slice(2);
if (args[0] === "--normalize") { for (const f of args.slice(1)) await normalize(path.resolve(f)); }

const meta = {};
for (const file of (await walk(IMG)).sort()) {
  const key = path.relative(IMG, file).split(path.sep).join("/").replace(/\.jpe?g$/i, "");
  const { width, height } = await sharp(file).metadata();
  // 10px-wide WebP, slightly blurred: ~100 bytes each, enough for a soft colour wash of the composition
  const tiny = await sharp(file).resize(10).blur(0.6).webp({ quality: 45 }).toBuffer();
  meta[key] = { w: width, h: height, b: `data:image/webp;base64,${tiny.toString("base64")}` };
}
await writeFile(OUT, JSON.stringify(meta, null, 0).replace(/},"/g, '},\n"') + "\n");
console.log(`${Object.keys(meta).length} photos → ${path.relative(ROOT, OUT)}`);
