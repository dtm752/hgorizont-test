import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  RouterProvider,
  createMemoryHistory,
  createRouter,
} from "@tanstack/react-router";
import { routeTree } from "@/routeTree.gen";

/**
 * Проверяет то, на что жаловался владелец: меню должно показывать подписи,
 * а не ключи вида "header.nav.routes". Раньше i18n вырезался сборщиком, и
 * тесты данных этого не замечали.
 */
async function renderAt(path: string) {
  const queryClient = new QueryClient();
  const router = createRouter({
    routeTree,
    context: { queryClient },
    history: createMemoryHistory({ initialEntries: [path] }),
    defaultPreloadStaleTime: 0,
  });

  render(
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>,
  );

  await screen.findByRole("banner");
  const links = screen
    .getAllByRole("link", { hidden: true })
    .map((el) => el.textContent?.trim() ?? "");
  return links;
}

describe("rendered navigation", () => {
  it("shows Russian menu labels, not translation keys", async () => {
    const links = await renderAt("/");

    for (const label of [
      "Маршруты",
      "Сплавы",
      "Многодневные",
      "Команда",
      "Наш подход",
      "Вопросы",
      "Галерея",
      "Проекты",
    ]) {
      expect(links).toContain(label);
    }
    expect(links.some((label) => label.includes("header.nav."))).toBe(false);
    expect(links).not.toContain("footer.ctaRu");
  });

  it("builds in-page anchors from the router base path", async () => {
    await renderAt("/");

    const base = import.meta.env.BASE_URL.replace(/\/$/, "");
    const hrefs = Array.from(
      document.querySelectorAll("header a[href]"),
      (el) => el.getAttribute("href") ?? "",
    );

    expect(hrefs.length).toBeGreaterThan(0);
    for (const href of hrefs) {
      // На GitHub Pages base = "/khrustalny-gorizont-test", локально — "".
      // Жёстко прописанный "/#routes" в обход base ломал навигацию.
      expect(href.startsWith(`${base}/`)).toBe(true);
    }
  });
});
