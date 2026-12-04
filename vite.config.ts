import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { tanstackRouter } from "@tanstack/router-plugin/vite";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";

const BASE = "/hgorizont-test/";

/**
 * GitHub Pages не умеет SPA-фолбэк: на глубокий URL он отдаёт 404.html.
 * Раньше этот файл лежал в public/ с вручную вписанным base — при смене
 * base редирект уводил в никуда. Теперь 404.html генерируется из этого же
 * base, поэтому разъехаться они не могут.
 */
function spaFallback(): Plugin {
  return {
    name: "dsh-spa-fallback",
    apply: "build",
    generateBundle() {
      this.emitFile({
        type: "asset",
        fileName: "404.html",
        source: `<!doctype html><html lang="ru"><head><meta charset="utf-8"><title>Загрузка…</title><script>const p=location.pathname+location.search+location.hash;location.replace(${JSON.stringify(BASE)}+"?p="+encodeURIComponent(p));</script></head><body>Загрузка…</body></html>`,
      });
    },
  };
}

/**
 * Тестовая площадка (GitHub Pages) не должна конкурировать с боевым доменом:
 * canonical у страниц всегда указывает на https://hgorizont.ru, а сама
 * тестовая копия получает noindex. Включается переменной SITE_TARGET=test
 * (задана в workflow деплоя), поэтому боевая сборка остаётся индексируемой.
 */
function testNoindex(): Plugin {
  return {
    name: "dsh-test-noindex",
    apply: "build",
    transformIndexHtml(html: string) {
      if (process.env["SITE_TARGET"] !== "test") return html;
      return html.replace(
        "</head>",
        '    <meta name="robots" content="noindex,nofollow" />\n  </head>',
      );
    },
  };
}

export default defineConfig({
  base: BASE,
  plugins: [
    tanstackRouter({ target: "react", autoCodeSplitting: true }),
    react(),
    tailwindcss(),
    tsconfigPaths(),
    spaFallback(),
    testNoindex(),
  ],
  build: { outDir: "dist" },
});
