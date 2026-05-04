// Generate responsive WebP variants from source images in _research/assets/
// Output: ./images/<slug>-<width>.webp (480w / 768w / 1280w)
//
// Run: node scripts/build-images.mjs

import { fileURLToPath } from "node:url";
import { dirname, resolve, basename, extname } from "node:path";
import { mkdir, readdir, stat, copyFile } from "node:fs/promises";
import sharp from "sharp";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, "..");
const SRC = resolve(root, "_research", "assets");
const OUT = resolve(root, "images");

const SIZES = [480, 768, 1280];

async function processFile(file) {
  const stem = basename(file, extname(file));
  const inPath = resolve(SRC, file);
  const meta = await sharp(inPath).metadata();
  if (!meta.width) return;

  for (const size of SIZES) {
    if (size > (meta.width ?? 0)) continue;
    const outPath = resolve(OUT, `${stem}-${size}.webp`);
    await sharp(inPath).resize({ width: size }).webp({ quality: 82 }).toFile(outPath);
    process.stdout.write(`  ${file} → ${stem}-${size}.webp\n`);
  }
  // Also copy original at intrinsic size as a webp fallback for the largest visible width
  const origOut = resolve(OUT, `${stem}.webp`);
  await sharp(inPath).webp({ quality: 85 }).toFile(origOut);
}

async function main() {
  await mkdir(OUT, { recursive: true });
  const files = (await readdir(SRC)).filter((f) => /\.(jpe?g|png)$/i.test(f));
  process.stdout.write(`Processing ${files.length} source images…\n`);
  for (const f of files) {
    try {
      await processFile(f);
    } catch (e) {
      process.stderr.write(`  ERR ${f}: ${e.message}\n`);
    }
  }
  process.stdout.write("Done.\n");
}

main().catch((e) => {
  process.stderr.write(e.stack + "\n");
  process.exit(1);
});
