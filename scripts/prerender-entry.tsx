/**
 * Серверная точка входа для пререндера (SSG).
 *
 * Собирается отдельным проходом `vite build --ssr` (см. scripts/prerender.mjs) и
 * исполняется в Node уже после клиентской сборки: на каждый маршрут из
 * src/routeTree.gen.ts рендерится полноценный HTML, который затем кладётся в
 * dist/<route>/index.html. Клиентский бандл при этом не меняется — в браузере
 * тот же роутер просто перерисовывает разметку поверх статической (SPA-режим).
 *
 * Почему отдельная точка входа, а не `renderToString` из основного приложения:
 * vite.config.ts содержит плагины, рассчитанные на браузер (Tailwind, HMR,
 * code-splitting роутов). Для пререндера достаточно React + router + данные.
 */
import { renderToString } from "react-dom/server";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { RouterProvider, createMemoryHistory, type AnyRouter } from "@tanstack/react-router";
import { getRouter } from "../src/router";
import { routeTree } from "../src/routeTree.gen";
import { AUTHOR_ROUTES } from "../src/data/site-data";

const JOURNAL_SLUGS = [
  "podgotovka-k-pervomu-vyezdu",
  "pogoda-i-trupa-kak-my-prinyimaem-reshenie",
  "yazovaya-tekhnika-zachem",
  "deti-v-gorah-pervye-gory",
  "splav-po-beley-chto-nuzhno-znat",
  "zima-na-ural-ne-bojtes",
];

/** Маршрут, для которого удалось отрендерить HTML. */
export interface PrerenderedPage {
  /** Путь без basepath: "/" или "/marshrut-aigir". */
  path: string;
  /** Язык документа: <html lang>. */
  lang: "ru" | "en";
  /** <title>, собранный из head() (последний выигрывает). */
  title: string | undefined;
  /** meta-теги из head(), в порядке применения (лист — последний). */
  metas: Array<Record<string, string>>;
  /** link-теги из head() (canonical, alternate и т.п.). */
  links: Array<Record<string, string>>;
  /** Готовый HTML приложения (внутренность #root). */
  html: string;
  /** Код ответа, который отдал бы сервер: 200 для успешных страниц. */
  status: number;
}

interface RouteLike {
  id?: string;
  path?: string;
  fullPath?: string;
  children?: Array<RouteLike>;
  options?: { path?: string };
}

/** Собирает полные пути (с `$param`) из дерева маршрутов. */
function collectRoutePaths(route: RouteLike, parentFullPath = ""): string[] {
  const own = route.path ?? route.options?.path ?? "";
  let fullPath: string;
  if (own === "/") {
    // Корень и index-роуты разделов: "/" и "/marshruty" соответственно.
    fullPath = parentFullPath || "/";
  } else if (own.startsWith("/")) {
    // Дочерние файловые роуты объявляют путь от корня: /booking, /$slug.
    fullPath = parentFullPath && parentFullPath !== "/" ? `${parentFullPath}${own}` : own;
  } else {
    fullPath = `${parentFullPath === "/" ? "" : parentFullPath}/${own}`;
  }
  const paths: string[] = [fullPath];
  for (const child of route.children ?? []) {
    paths.push(...collectRoutePaths(child, fullPath));
  }
  return paths;
}

/** Значения динамических сегментов по конкретным маршрутам. */
const ROUTE_PARAMS: Record<string, { token: string; values: string[] }> = {
  "/marshruty/$slug": { token: "slug", values: AUTHOR_ROUTES.map((r) => r.slug) },
  "/jurnal/$slug": { token: "slug", values: JOURNAL_SLUGS },
};

/** Разворачивает маршрут с $param в конкретные страницы, используя параметры ТОЛЬКО для своего маршрута. */
function expandRoutePath(routePath: string): string[] {
  let expanded = [routePath];
  for (const [routePattern, param] of Object.entries(ROUTE_PARAMS)) {
    // Проверяем, что routePath начинается с routePattern (до $)
    const patternPrefix = routePattern.split("$")[0];
    if (!routePath.startsWith(patternPrefix)) continue;

    const token = `$${param.token}`;
    if (!routePath.includes(token)) continue;

    expanded = expanded.flatMap((path) =>
      path.includes(token) ? param.values.map((value) => path.replace(token, value)) : [path],
    );
  }
  return expanded;
}

/**
 * Все страницы сайта в одном месте: список маршрутов выводится из routeTree.gen.ts,
 * поэтому новый файл в src/routes автоматически попадёт в пререндер.
 */
export function getPrerenderPaths(): string[] {
  const routePaths = collectRoutePaths(routeTree as unknown as RouteLike);
  const pages = new Set<string>();
  for (const routePath of routePaths) {
    for (const page of expandRoutePath(routePath)) {
      if (page.includes("$")) {
        // Лучше упасть на сборке, чем записать dist/$slug/index.html.
        throw new Error(
          `Для маршрута ${routePath} не заданы значения динамического параметра: дополните ROUTE_PARAMS`,
        );
      }
      pages.add(page);
    }
  }
  return [...pages].sort((a, b) => (a === "/" ? -1 : b === "/" ? 1 : a.localeCompare(b)));
}

/** head(), собранный по всей цепочке matches: лист перекрывает родителя. */
interface MergedHead {
  title: string | undefined;
  metas: Array<Record<string, string>>;
  links: Array<Record<string, string>>;
}

function mergeHead(router: AnyRouter): MergedHead {
  let title: string | undefined;
  const metas: Array<Record<string, string>> = [];
  const links: Array<Record<string, string>> = [];

  for (const match of router.state.matches) {
    const metaEntries = (match.meta ?? []) as Array<Record<string, unknown>>;
    for (const entry of metaEntries) {
      const entryTitle = entry["title"];
      if (typeof entryTitle === "string") {
        title = entryTitle;
        continue;
      }
      const tag: Record<string, string> = {};
      for (const [key, value] of Object.entries(entry)) {
        if (typeof value === "string") tag[key] = value;
      }
      if (tag["name"] || tag["property"] || tag["httpEquiv"]) metas.push(tag);
    }
    const linkEntries = (match.links ?? []) as Array<Record<string, unknown>>;
    for (const entry of linkEntries) {
      const tag: Record<string, string> = {};
      for (const [key, value] of Object.entries(entry)) {
        if (typeof value === "string") tag[key] = value;
      }
      if (tag["rel"] && tag["href"]) {
        // У вложенных маршрутов head() вызывается на каждом уровне: canonical
        // родителя (/marshruty) перекрывается canonical листа (/marshruty/$slug).
        const existing = links.findIndex(
          (link) => link["rel"] === tag["rel"] && link["hreflang"] === tag["hreflang"],
        );
        if (existing >= 0) links.splice(existing, 1);
        links.push(tag);
      }
    }
  }

  return { title, metas, links };
}

function getLang(path: string): "ru" | "en" {
  return path === "/en" ? "en" : "ru";
}

/** Рендерит одну страницу: маршрут → готовый HTML + head. */
export async function renderPage(path: string): Promise<PrerenderedPage> {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  const queryClient = new QueryClient();
  const router = getRouter(queryClient);
  // Роутер строит location относительно basepath, поэтому в memory history
  // кладём адрес в точности таким, каким он будет в браузере.
  const history = createMemoryHistory({ initialEntries: [`${base}${path}`] });
  // update() типизирован полным RouterConstructorOptions, но в рантайме меняет
  // только переданные опции: routeTree, context и basepath уже в роутере.
  router.update({ history } as unknown as Parameters<typeof router.update>[0]);
  await router.load();

  const html = renderToString(
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>,
  );

  const failed = router.state.matches.some((match) => match.status === "error");
  const { title, metas, links } = mergeHead(router);
  if (html.length < 100) {
    throw new Error(`Маршрут ${path} отрендерился пустым (${html.length} символов)`);
  }

  return { path, lang: getLang(path), title, metas, links, html, status: failed ? 500 : 200 };
}

/** Рендерит все маршруты дерева. */
export async function renderAllPages(): Promise<PrerenderedPage[]> {
  const pages: PrerenderedPage[] = [];
  for (const path of getPrerenderPaths()) {
    pages.push(await renderPage(path));
  }
  return pages;
}
