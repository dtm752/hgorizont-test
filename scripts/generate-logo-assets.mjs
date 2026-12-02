/**
 * Готовит производные версии логотипа из выбранного исходника.
 *
 * Запуск: node scripts/generate-logo-assets.mjs
 *
 * Исходник — design/logo-master.png (1405×505, прозрачный фон). Это вариант
 * «01_original_main_logo»: прозрачный фон, чистые края, палитра ближе к
 * токенам сайта (--turquoise 198°, --sand 86°), без оливкового оттенка
 * и без JPEG-артефактов второго варианта.
 *
 * Скрипт не меняет дизайн, а собирает:
 *   - logo-approved.webp / -640 / -1280 — полный лок-ап с подписью
 *     «Горы. Реки. Люди.» (подвал, обложки, alt-контексты);
 *   - logo-header.webp / -640 — лок-ап без подписи (шапка): по профилю
 *     чернил подпись начинается с y≈446, поэтому обрез идёт по y=416;
 *   - og-image.jpg 1200×630 — обложка для соцсетей.
 */
import sharp from "sharp";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const assets = path.join(root, "public", "assets");
const SRC = path.join(root, "design", "logo-master.png");

/** Высота лок-апа без подписи: подпись начинается с y≈446, поэтому режем по 442. */
const HEADER_HEIGHT = 442;

const webp = { quality: 92, alphaQuality: 100, effort: 6 };
const sharpen = { sigma: 0.7 };

async function main() {
  const meta = await sharp(SRC).metadata();
  console.log(`source: ${meta.width}x${meta.height} (alpha: ${meta.hasAlpha})`);

  if (HEADER_HEIGHT >= meta.height) {
    throw new Error("HEADER_HEIGHT должен быть меньше высоты исходника");
  }

  const full = (width) =>
    sharp(SRC).resize({ width, kernel: "lanczos3" }).sharpen(sharpen).webp(webp);

  const header = (width) =>
    sharp(SRC)
      .extract({ left: 0, top: 0, width: meta.width, height: HEADER_HEIGHT })
      .resize({ width, kernel: "lanczos3" })
      .sharpen(sharpen)
      .webp(webp);

  // Полный лок-ап: 1280 — базовая версия, 640 — для Retina в подвале.
  await full(1280).toFile(path.join(assets, "logo-approved.webp"));
  await full(1280).toFile(path.join(assets, "logo-approved-1280.webp"));
  await full(640).toFile(path.join(assets, "logo-approved-640.webp"));

  // Шапка: без подписи, чтобы название читалось крупнее.
  await header(1280).toFile(path.join(assets, "logo-header.webp"));
  await header(1280).toFile(path.join(assets, "logo-header-1280.webp"));
  await header(640).toFile(path.join(assets, "logo-header-640.webp"));

  // Обложка для соцсетей: мягкий фон из палитры сайта + логотип по центру.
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

  const logoForCard = await sharp(SRC)
    .resize({ width: 900, kernel: "lanczos3" })
    .sharpen(sharpen)
    .png()
    .toBuffer();

  await sharp(background)
    .composite([{ input: logoForCard, gravity: "center" }])
    .jpeg({ quality: 88, mozjpeg: true })
    .toFile(path.join(assets, "og-image.jpg"));

  const width = 1280;
  console.log(
    [
      `logo-approved.webp   ${width}×${Math.round(meta.height * (width / meta.width))}`,
      `logo-header.webp     ${width}×${Math.round(HEADER_HEIGHT * (width / meta.width))}`,
      "og-image.jpg         1200×630",
    ].join("\n"),
  );
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
