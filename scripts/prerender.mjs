/**
 * Пререндер (SSG): после клиентской сборки рендерит каждый маршрут в статический
 * HTML и кладёт его в dist/<route>/index.html.
 *
 * Зачем: GitHub Pages отдаёт на глубокие URL 404 с пустым #root, и поисковики
 * такие страницы не индексируют. Статический файл на каждый маршрут снимает и
 * статус 404, и зависимость контента от исполнения JS.
 *
 * Как работает:
 *   1. `vite build` (см. package.json) собирает обычное SPA в dist/.
 *   2. Этот скрипт собирает серверную точку входа scripts/prerender-entry.tsx
 *      отдельным SSG-проходом (`build.ssr`) в .tmp/prerender/.
 *   3. Точка входа рендерит все маршруты из src/routeTree.gen.ts через
 *      renderToString и отдаёт HTML + head() (title, description, canonical, og).
 *   4. Каждая страница собирается из dist/index.html: подменяются title/meta/
 *      canonical, в #root вставляется готовый HTML, файл пишется в dist/<route>/.
 *
 * Клиентский бандл не меняется: в браузере тот же роутер перерисовывает
 * разметку поверх статической, то есть SPA-режим (dev, 404-фолбэк) сохранён.
 *
 * Переменная окружения PRERENDER_DIST_DIR подменяет каталог сборки — нужна для
 * проверки скрипта в изолированном окружении, где dist/ недоступен на запись.
 */
import { build } from "vite";
import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const distDir = path.resolve(root, process.env.PRERENDER_DIST_DIR || "dist");
// Промежуточная SSG-сборка: каталог .tmp уже в .gitignore, в dist ему не место.
const ssrDir = path.join(root, ".tmp", "prerender");

/** Префиксы meta, которые head() маршрута переопределяет. */
const REPLACEABLE_PREFIXES = ["og:", "twitter:"];

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** Разбирает строку атрибутов тега в объект (значения в кавычках). */
function parseAttributes(source) {
  const attrs = {};
  const re = /([a-zA-Z][\w:-]*)\s*=\s*"([^"]*)"/g;
  let match;
  while ((match = re.exec(source)) !== null) attrs[match[1].toLowerCase()] = match[2];
  return attrs;
}

/** Рендерит `<meta>` или `<link>` из объекта атрибутов. */
function renderTag(tagName, attrs) {
  const parts = Object.entries(attrs).map(([key, value]) => `${key}="${escapeHtml(value)}"`);
  return `<${tagName} ${parts.join(" ")} />`;
}

/** Ключ meta-тега: name/property/http-equiv. */
function metaKey(attrs) {
  return attrs.name || attrs.property || attrs["http-equiv"] || "";
}

/** Тег относится к тем, что задаёт head() конкретного маршрута. */
function isReplaceableMeta(attrs) {
  const key = metaKey(attrs);
  return attrs.name === "description" || REPLACEABLE_PREFIXES.some((prefix) => key.startsWith(prefix));
}

/**
 * Собирает head страницы: статические og:site_name/og:locale из dist/index.html
 * плюс meta/link из head() маршрута; значения маршрута важнее общих заглушек.
 */
function buildHead(template, page) {
  const staticMetas = [];
  const metaRe = /<meta\b[^>]*>/gi;
  let match;
  while ((match = metaRe.exec(template)) !== null) {
    const attrs = parseAttributes(match[0]);
    if (isReplaceableMeta(attrs)) staticMetas.push(attrs);
  }

  const merged = new Map();
  for (const attrs of staticMetas) merged.set(metaKey(attrs), attrs);
  for (const attrs of page.metas) merged.set(metaKey(attrs), attrs);

  const description = merged.get("description");
  merged.delete("description");

  const tags = [];
  // description — первым, как в исходном index.html.
  if (description) tags.push(renderTag("meta", description));
  for (const [key, attrs] of merged) {
    if (key) tags.push(renderTag("meta", attrs));
  }
  for (const link of page.links) tags.push(renderTag("link", link));
  return tags.join("\n    ");
}

/** Убирает из шаблона теги, которые задаёт head() конкретного маршрута. */
function stripRouteTags(html) {
  return html
    .replace(/<title>[\s\S]*?<\/title>\s*/i, "")
    .replace(/<meta\b[^>]*>\s*/gi, (tag) => (isReplaceableMeta(parseAttributes(tag)) ? "" : tag))
    .replace(/<link\b[^>]*rel="canonical"[^>]*>\s*/gi, "");
}

/** Собирает готовый HTML страницы из шаблона клиентской сборки. */
function renderPageHtml(template, page, defaultTitle) {
  const title = page.title || defaultTitle;
  const head = buildHead(template, page);

  let html = stripRouteTags(template);
  html = html.replace(
    "</head>",
    `  <title>${escapeHtml(title)}</title>\n    ${head}\n  </head>`,
  );
  html = html.replace(/<html\b[^>]*>/i, `<html lang="${page.lang}">`);
  html = html.replace('<div id="root"></div>', `<div id="root">${page.html}</div>`);
  return html;
}

/** base сборки берём из шаблона: все ассеты ссылаются через него. */
function detectBase(template) {
  const match = template.match(/(?:src|href)="(\/[^"]*\/)assets\//);
  return match?.[1] ?? "/";
}

/** Собирает серверную точку входа отдельным проходом без клиентских плагинов. */
async function buildServerEntry(base) {
  await build({
    root,
    configFile: false,
    logLevel: "warn",
    base,
    resolve: {
      alias: { "@": path.join(root, "src") },
    },
    ssr: {
      // React и роутер живут в node_modules: в Node они импортируются как есть.
      external: ["react", "react-dom", "react-dom/server"],
    },
    build: {
      ssr: path.join(root, "scripts", "prerender-entry.tsx"),
      outDir: ssrDir,
      emptyOutDir: true,
      copyPublicDir: false,
      minify: false,
      manifest: false,
      reportCompressedSize: false,
    },
  });

  const files = await readdir(ssrDir);
  const entryFile =
    files.find((file) => file === "prerender-entry.js") ?? files.find((file) => file.endsWith(".js"));
  if (!entryFile) throw new Error(`SSG-сборка не дала JS-точку входа в ${ssrDir}`);
  return path.join(ssrDir, entryFile);
}

async function main() {
  const templatePath = path.join(distDir, "index.html");
  let template;
  try {
    template = await readFile(templatePath, "utf8");
  } catch {
    throw new Error(
      `Не найден ${path.relative(root, templatePath)}. Сначала выполните клиентскую сборку (vite build).`,
    );
  }
  const defaultTitle = (template.match(/<title>([\s\S]*?)<\/title>/i)?.[1] ?? "").trim();
  const base = detectBase(template);

  if (!template.includes('<div id="root"></div>')) {
    throw new Error(
      `${path.relative(root, templatePath)} уже содержит пререндеренный HTML. ` +
        `Шаблон берётся из свежей клиентской сборки: выполните npm run build целиком.`,
    );
  }

  const entryPath = await buildServerEntry(base);
  const entry = await import(pathToFileURL(entryPath).href);

  const pages = await entry.renderAllPages();
  let written = 0;
  for (const page of pages) {
    if (page.status !== 200) {
      throw new Error(`Маршрут ${page.path} отрендерился со статусом ${page.status}`);
    }
    const html = renderPageHtml(template, page, defaultTitle);
    const target =
      page.path === "/"
        ? path.join(distDir, "index.html")
        : path.join(distDir, ...page.path.split("/").filter(Boolean), "index.html");
    await mkdir(path.dirname(target), { recursive: true });
    await writeFile(target, html, "utf8");
    written += 1;
  }

  const aigir = pages.find((page) => page.path === "/marshrut-aigir");
  const aigirCanonical = aigir?.links.find((link) => link.rel === "canonical")?.href;
  console.log(
    `[prerender] ${written} страниц в ${path.relative(root, distDir) || "."}, base ${base}, ` +
      `canonical Айгира: ${aigirCanonical ?? "—"}`,
  );
}

await main().catch((error) => {
  console.error("[prerender] ошибка:", error);
  process.exitCode = 1;
});
