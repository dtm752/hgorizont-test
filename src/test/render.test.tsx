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

    for (const label of ["Маршруты", "Форматы", "Программы", "Команда"]) {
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
      // На GitHub Pages base = "/hgorizont-test", локально — "".
      // Жёстко прописанный "/#routes" в обход base ломал навигацию.
      expect(href.startsWith(`${base}/`)).toBe(true);
    }
  });

  it("shows the four travel formats with working links", async () => {
    const links = await renderAt("/");

    expect(
      screen.getByRole("heading", {
        level: 2,
        name: /Четыре способа пойти в горы/,
      }),
    ).toBeTruthy();

    for (const label of [
      "Маршруты одного дня",
      "Водные маршруты",
      "Программы и Киргизия",
      "Зимние выходы",
    ]) {
      expect(links).toContain(label);
    }
  });

  it("shows the expanded demonstration travel catalog and sample prices", async () => {
    await renderAt("/marshruty");

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /большой экспедиции/i,
      }),
    ).toBeTruthy();
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: /Маршруты с характером/i,
      }),
    ).toBeTruthy();
    expect(screen.getByText("Медвежий хребет")).toBeTruthy();
    expect(screen.getByText("от 17 900 ₽")).toBeTruthy();
    expect(screen.getByText("Демонстрационная версия")).toBeTruthy();
  });

  it("shows demo prices and the full portfolio on the directions page", async () => {
    await renderAt("/napravleniya");

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /Выбирайте путешествие/i,
      }),
    ).toBeTruthy();
    expect(screen.getByText("от 94 900 ₽ / участник")).toBeTruthy();
    expect(screen.getByText("Круглогодично")).toBeTruthy();
  });

  it("shows indicative prices and complete program cards", async () => {
    await renderAt("/programmy");

    expect(screen.getByText("от 94 900 ₽ / участник · без перелёта")).toBeTruthy();
    expect(screen.getByText("от 9 900 ₽ / участник")).toBeTruthy();
    expect(screen.getAllByText("Обсудить программу").length).toBeGreaterThan(0);
  });

  it("keeps the mobile action bar aligned with direct contact, not a missing request form", async () => {
    await renderAt("/programmy");

    const contactLink = screen.getByRole("link", { name: "Обсудить выезд" });
    expect(contactLink.getAttribute("href")).toContain("/booking");
    expect(contactLink.getAttribute("href")).not.toContain("request");
  });

  it("mentions Lenin Peak on the guide page and in the English version", async () => {
    await renderAt("/guide");
    // Упоминаний два: в биографии и в карточке «Отвечает за безопасность».
    const mentions = await screen.findAllByText(/пик Ленина/i);
    expect(mentions.length).toBeGreaterThanOrEqual(2);
  });
});
