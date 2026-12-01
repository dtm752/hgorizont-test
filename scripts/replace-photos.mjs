/**
 * Заменяет фотографии маршрутов реальными кадрами из архива и пересобирает
 * производные размеры (JPEG + WebP 400/800/1200/оригинал).
 *
 * Запуск: node scripts/replace-photos.mjs
 */
import sharp from "sharp";
import { copyFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const imgDir = path.join(root, "public", "assets", "img");
const webpDir = path.join(imgDir, "webp");
const pool = path.join(root, ".tmp-photos");

const REPLACEMENTS = [
  // Айгир: в архиве нет кадра именно Айгира — берём скалы над рекой.
  { source: "10.jpg", name: "aigir-real" },
  // Джип/квадро: в архиве нет — берём панораму холмов.
  { source: "24.jpg", name: "quad-passengers" },
];

async function main() {
  for (const item of REPLACEMENTS) {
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

    console.log(`${item.name}: ${width}px из ${item.source}`);
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
