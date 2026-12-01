/**
 * Готовит производные версии логотипа и обложку для соцсетей.
 *
 * Запуск: node scripts/generate-logo-assets.mjs
 *
 * Исходник — public/assets/logo-approved.webp (320x143), единственный
 * утверждённый вариант логотипа. Скрипт не меняет дизайн, а готовит:
 *   - logo-header.webp / -640.webp  — лок-ап без подписи «Горы. Реки. Люди.»,
 *     чтобы в шапке читалось название, а не 3-пиксельный текст;
 *   - logo-approved-640.webp        — версия для Retina в подвале;
 *   - og-image.jpg                  — обложка 1200x630 для превью в VK/Telegram.
 */
import sharp from "sharp";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const assets = path.join(root, "public", "assets");
const SRC = path.join(assets, "logo-approved.webp");

/** Высота лок-апа без строки «Горы. Реки. Люди.» (по анализу прозрачности). */
const HEADER_HEIGHT = 122;

const webp = { quality: 92, alphaQuality: 100, effort: 6 };
const sharpen = { sigma: 0.8 };

async function main() {
  const meta = await sharp(SRC).metadata();
  console.log(`source: ${meta.width}x${meta.height}`);

  // Лок-ап для шапки: обрезаем подпись снизу, чтобы название было крупнее.
  await sharp(SRC)
    .extract({ left: 0, top: 0, width: meta.width, height: HEADER_HEIGHT })
    .webp(webp)
    .toFile(path.join(assets, "logo-header.webp"));

  await sharp(SRC)
    .extract({ left: 0, top: 0, width: meta.width, height: HEADER_HEIGHT })
    .resize({ width: meta.width * 2, kernel: "lanczos3" })
    .sharpen(sharpen)
    .webp(webp)
    .toFile(path.join(assets, "logo-header-640.webp"));

  // Полный лок-ап в 2x для подвала.
  await sharp(SRC)
    .resize({ width: meta.width * 2, kernel: "lanczos3" })
    .sharpen(sharpen)
    .webp(webp)
    .toFile(path.join(assets, "logo-approved-640.webp"));

  // Обложка для соцсетей: тёплый фон из палитры сайта + логотип по центру.
  const background = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#f7f4ec"/>
          <stop offset="1" stop-color="#e9efeb"/>
        </linearGradient>
      </defs>
      <rect width="1200" height="630" fill="url(#bg)"/>
      <rect x="0" y="606" width="1200" height="24" fill="#0f8f96"/>
    </svg>`,
  );

  const logo = await sharp(SRC)
    .resize({ width: 760, kernel: "lanczos3" })
    .sharpen(sharpen)
    .png()
    .toBuffer();

  await sharp(background)
    .composite([{ input: logo, gravity: "center" }])
    .jpeg({ quality: 88, mozjpeg: true })
    .toFile(path.join(assets, "og-image.jpg"));

  console.log("done: logo-header.webp, logo-header-640.webp, logo-approved-640.webp, og-image.jpg");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
