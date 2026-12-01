/**
 * Собирает все фотографии со страницы организации и делает монтаж-контактный
 * лист, чтобы можно было выбрать нужные кадры (например, Айгир и джип).
 *
 * Запуск: node scripts/collect-photos.mjs
 * Результат: docs/photo-candidates.png и папка .tmp-photos с крупными версиями.
 */
import sharp from "sharp";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, ".tmp-photos");
const PAGE = "https://cryst-horizon.orgs.biz/";

const HEADERS = {
  "User-Agent":
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36",
  Referer: PAGE,
  Accept: "image/*",
};

async function main() {
  await mkdir(outDir, { recursive: true });

  const page = await fetch(PAGE, {
    headers: { "User-Agent": HEADERS["User-Agent"] },
  }).then((response) => response.text());

  const urls = Array.from(
    page.matchAll(/https:\/\/(?:pp|sun9-\d+)\.userapi\.com\/s\/v1\/[^"'\s)]+/g),
    (match) => match[0].replace(/&amp;/g, "&"),
  );

  const unique = [...new Set(urls)].slice(0, 24);
  console.log(`found ${urls.length} urls, unique ${unique.length}`);

  const tiles = [];
  for (const [index, url] of unique.entries()) {
    try {
      const response = await fetch(url, { headers: HEADERS });
      if (!response.ok) continue;
      const buffer = Buffer.from(await response.arrayBuffer());
      const meta = await sharp(buffer).metadata();
      if (!meta.width || meta.width < 200) continue;
      const name = String(index + 1).padStart(2, "0");
      await writeFile(path.join(outDir, `${name}.jpg`), buffer);
      tiles.push({
        name,
        tile: await sharp(buffer).resize({ width: 320, height: 240, fit: "cover" }).png().toBuffer(),
      });
      console.log(`${name}: ${meta.width}x${meta.height}`);
    } catch (error) {
      console.log(`${index + 1}: пропущено (${String(error.message).slice(0, 40)})`);
    }
  }

  const cols = 4;
  const tileW = 320;
  const tileH = 240;
  const rows = Math.ceil(tiles.length / cols);
  const composite = tiles.map((item, i) => ({
    input: item.tile,
    left: (i % cols) * tileW,
    top: Math.floor(i / cols) * tileH,
  }));

  await sharp({
    create: {
      width: cols * tileW,
      height: rows * tileH,
      channels: 3,
      background: "#ffffff",
    },
  })
    .composite(composite)
    .png()
    .toFile(path.join(root, "docs", "photo-candidates.png"));

  console.log(`montage: ${tiles.length} photos in order ${tiles.map((t) => t.name).join(", ")}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
