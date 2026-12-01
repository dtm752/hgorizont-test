/**
 * Добавляет шесть фотографий из архива в галерею (gallery-7…gallery-12)
 * вместе с производными размерами.
 *
 * Запуск: node scripts/add-gallery-photos.mjs
 * Требует .tmp-photos (создаётся scripts/collect-photos.mjs).
 */
import sharp from "sharp";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const imgDir = path.join(root, "public", "assets", "img");
const webpDir = path.join(imgDir, "webp");
const pool = path.join(root, ".tmp-photos");

const MAP = [
  { source: "06.jpg", name: "gallery-7" },
  { source: "08.jpg", name: "gallery-8" },
  { source: "12.jpg", name: "gallery-9" },
  { source: "18.jpg", name: "gallery-10" },
  { source: "20.jpg", name: "gallery-11" },
  { source: "14.jpg", name: "gallery-12" },
];

async function main() {
  for (const item of MAP) {
    const input = path.join(pool, item.source);
    const meta = await sharp(input).metadata();
    const width = Math.min(meta.width ?? 1200, 1280);

    await sharp(input)
      .resize({ width, withoutEnlargement: true })
      .jpeg({ quality: 84, mozjpeg: true })
      .toFile(path.join(imgDir, `${item.name}.jpg`));

    for (const w of [400, 800, 1200]) {
      await sharp(input)
        .resize({ width: w, withoutEnlargement: true })
        .webp({ quality: 82 })
        .toFile(path.join(webpDir, `${item.name}-${w}w.webp`));
    }

    await sharp(input)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 84 })
      .toFile(path.join(webpDir, `${item.name}.webp`));

    console.log(`${item.name}: ${meta.width}x${meta.height} -> ${width}px`);
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
