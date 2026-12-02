/**
 * Скачивает фотографии со страницы каталога «Хрустального горизонта»
 * (cryst-horizon.orgs.biz) — это фото владельца, а не сторонние картинки.
 *
 * Запуск: node scripts/fetch-owner-photos.mjs [выходной каталог]
 */
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const PAGE = "https://cryst-horizon.orgs.biz/";
const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36";
const outDir = path.resolve(process.argv[2] ?? ".tmp-photos");

async function get(url) {
  const res = await fetch(url, {
    headers: { "User-Agent": UA, Referer: PAGE, Accept: "image/*,*/*" },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} для ${url.slice(0, 90)}`);
  return Buffer.from(await res.arrayBuffer());
}

/**
 * Просит у VK кадр шириной 1280: параметр `cs` управляет размером отдачи,
 * а набор `as` должен остаться исходным, иначе CDN отдаёт 404.
 */
function bigVariant(url) {
  const parsed = new URL(url);
  if (!parsed.searchParams.has("as")) return parsed.toString();
  parsed.searchParams.set("from", "bu");
  parsed.searchParams.set("cs", "1280x0");
  return parsed.toString();
}

async function main() {
  await mkdir(outDir, { recursive: true });

  const page = await get(PAGE).catch(async () => {
    const res = await fetch(PAGE, { headers: { "User-Agent": UA } });
    if (!res.ok) throw new Error(`не удалось открыть страницу: HTTP ${res.status}`);
    return Buffer.from(await res.arrayBuffer());
  });
  // В HTML ссылки приходят с &amp; — без декодирования параметры as/cs теряются
  // и CDN отвечает 404.
  const html = page.toString("utf8").replace(/&amp;/g, "&");

  const urls = [
    ...new Set(
      [...html.matchAll(/https:\/\/(?:pp|sun)[\w.-]*\.userapi\.com\/[^"'\s<>()]+?\.jpg(?:\?[^"'\s<>()]*)?/g)].map(
        (m) => m[0],
      ),
    ),
  ];

  console.log(`найдено фотографий: ${urls.length}`);
  let index = 0;
  for (const url of urls) {
    index += 1;
    const name = `photo-${String(index).padStart(2, "0")}.jpg`;
    try {
      const buffer = await get(bigVariant(url));
      await writeFile(path.join(outDir, name), buffer);
      console.log(`  ${name}  ${Math.round(buffer.length / 1024)} KB`);
    } catch (error) {
      console.log(`  ${name}  пропущено: ${error.message}`);
    }
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  console.log(`готово: ${outDir}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
