/**
 * Ставит фотографию владельца на сайт: скачивает по ссылке, сохраняет JPEG
 * и сразу готовит WebP-варианты (400 / 800 / 1200 + полный), как
 * scripts/convert-to-webp.mjs, но только для одного файла.
 *
 * Нужен для фотографий из VK: страницы vk.com отдают только JS-оболочку без
 * авторизации, а прямые ссылки на CDN (`pp.userapi.com`, `sun9-*`) работают.
 *
 * Запуск:
 *   node scripts/install-photo.mjs "<url>" <имя-ассета> [ширина]
 * Пример:
 *   node scripts/install-photo.mjs "https://pp.userapi.com/s/v1/if2/abc.jpg?..." quad-passengers 1920
 *
 * Ширина по умолчанию — 1280 px (хватает для hero и галереи).
 * Скрипт печатает готовую строку для IMAGE_WIDTHS в src/data/site-data.ts.
 */
import sharp from "sharp";
import { writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const imgDir = path.join(root, "public", "assets", "img");
const webpDir = path.join(imgDir, "webp");
const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36";

const url = process.argv[2];
const name = process.argv[3];
const requestedWidth = Number(process.argv[4] ?? 1280);

if (!url || !name) {
  console.error("использование: node scripts/install-photo.mjs <url> <имя-ассета>");
  process.exit(1);
}

if (!/^[a-z0-9-]+$/.test(name)) {
  console.error("имя ассета: только строчные латинские буквы, цифры и дефис");
  process.exit(1);
}

/** Для ссылок VK просит кадр шириной 1280: параметр `cs` управляет отдачей. */
function normalizeVkUrl(raw, width) {
  const parsed = new URL(raw);
  if (!/userapi\.com$/.test(parsed.hostname)) return raw;
  parsed.searchParams.set("from", "bu");
  parsed.searchParams.set("cs", `${width}x0`);
  // Без `quality` CDN отвечает 404 — проверено на живых ссылках.
  if (!parsed.searchParams.has("quality")) parsed.searchParams.set("quality", "95");
  if (!parsed.searchParams.has("as")) {
    // Без списка `as` CDN отвечает 404 — набор должен быть исходным для VK.
    parsed.searchParams.set(
      "as",
      "32x24,48x36,72x54,108x81,160x120,240x180,360x270,480x360,540x405,640x480,720x540,1080x810,1280x960",
    );
  }
  return parsed.toString();
}

async function main() {
  const target = normalizeVkUrl(url, requestedWidth);
  console.log(`качаю: ${target.slice(0, 120)}…`);

  const res = await fetch(target, {
    headers: { "User-Agent": UA, Referer: "https://vk.com/", Accept: "image/*,*/*" },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const buffer = Buffer.from(await res.arrayBuffer());

  const jpgPath = path.join(imgDir, `${name}.jpg`);
  await writeFile(jpgPath, buffer);

  const meta = await sharp(jpgPath).metadata();
  console.log(`сохранено: ${path.relative(root, jpgPath)} — ${meta.width}×${meta.height}, ${Math.round(buffer.length / 1024)} KB`);

  if (meta.width < 1000) {
    console.log(`ВНИМАНИЕ: ширина ${meta.width}px маловата для обложки маршрута (нужно ≥ 1200).`);
  }

  await sharp(jpgPath)
    .webp({ quality: 82, effort: 4 })
    .toFile(path.join(webpDir, `${name}.webp`));

  for (const width of [400, 800, 1200]) {
    await sharp(jpgPath)
      .resize(width, null, { withoutEnlargement: true })
      .webp({ quality: 80, effort: 4 })
      .toFile(path.join(webpDir, `${name}-${width}w.webp`));
  }

  console.log(`готово. Добавьте в IMAGE_WIDTHS:  "${name}": ${meta.width},`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
