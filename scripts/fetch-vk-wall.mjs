/**
 * Собирает фотографии со стены ВКонтакте (стена доступна только «поисковому»
 * User-Agent: обычный браузерный получает JS-оболочку без данных).
 *
 * Запуск: node scripts/fetch-vk-wall.mjs [owner_id] [выходной каталог]
 *
 * Скрипт скачивает превью 640 px для отбора глазами; полноразмерные кадры
 * потом ставит scripts/install-photo.mjs.
 */
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const OWNER = process.argv[2] ?? "14287712";
const OUT = path.resolve(process.argv[3] ?? ".tmp-vk");
const UA = "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)";
const PAGES = [0, 10, 20, 30];

async function fetchPage(offset) {
  const url = `https://vk.com/wall${OWNER}?own=1&offset=${offset}`;
  const res = await fetch(url, { headers: { "User-Agent": UA, "Accept-Language": "ru" } });
  if (!res.ok) throw new Error(`HTTP ${res.status} для ${url}`);
  return (await res.text()).replace(/&amp;/g, "&");
}

function photoUrls(html) {
  const found = [...html.matchAll(/https:\/\/(?:pp|sun)[\w.-]*\.userapi\.com\/[^"'\s<>()\\]+\.(?:jpg|png)[^"'\s<>()\\]*/g)].map(
    (m) => m[0],
  );
  const unique = new Map();
  for (const raw of found) {
    try {
      const parsed = new URL(raw);
      unique.set(parsed.origin + parsed.pathname, raw);
    } catch {
      /* пропускаем битые ссылки */
    }
  }
  return [...unique.values()];
}

/** Превью 640 px: `quality` и `as` обязательны, `cs` задаёт размер отдачи. */
function thumbUrl(url) {
  const parsed = new URL(url);
  parsed.searchParams.set("quality", "95");
  parsed.searchParams.set("from", "bu");
  parsed.searchParams.set("cs", "640x0");
  if (!parsed.searchParams.has("as")) {
    parsed.searchParams.set(
      "as",
      "32x24,48x36,72x54,108x81,160x120,240x180,360x270,480x360,540x405,640x480,720x540,1080x810,1280x960",
    );
  }
  return parsed.toString();
}

async function main() {
  await mkdir(OUT, { recursive: true });

  const seen = new Map();
  for (const offset of PAGES) {
    const html = await fetchPage(offset).catch((error) => {
      console.log(`offset ${offset}: ${error.message}`);
      return "";
    });
    const urls = photoUrls(html);
    console.log(`offset ${offset}: найдено ${urls.length} картинок`);
    for (const url of urls) {
      const key = new URL(url).origin + new URL(url).pathname;
      if (!seen.has(key)) seen.set(key, url);
    }
    await new Promise((resolve) => setTimeout(resolve, 600));
  }

  console.log(`уникальных ссылок: ${seen.size}`);
  let index = 0;
  for (const url of seen.values()) {
    index += 1;
    const name = `vk-${String(index).padStart(3, "0")}.jpg`;
    try {
      const res = await fetch(thumbUrl(url), {
        headers: { "User-Agent": UA, Referer: "https://vk.com/", Accept: "image/*,*/*" },
      });
      if (!res.ok) {
        console.log(`  ${name}: HTTP ${res.status}`);
        continue;
      }
      const buffer = Buffer.from(await res.arrayBuffer());
      await writeFile(path.join(OUT, name), buffer);
      await writeFile(path.join(OUT, `${name}.src.txt`), url, "utf8");
      console.log(`  ${name}  ${Math.round(buffer.length / 1024)} KB`);
    } catch (error) {
      console.log(`  ${name}: ${error.message}`);
    }
    await new Promise((resolve) => setTimeout(resolve, 200));
  }
  console.log(`готово: ${OUT}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
