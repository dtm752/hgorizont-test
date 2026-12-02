import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { RouterProvider, createMemoryHistory, createRouter } from "@tanstack/react-router";
import { routeTree } from "@/routeTree.gen";
import { FaqSection } from "@/components/FaqSection";
import { FAQ_RU, SITE_URL } from "@/data/site-data";
import { findDayRouteBySlug } from "@/data/day-routes";

/** Секции robots.txt: директивы, объявленные для конкретного User-agent. */
function directivesForRobots(userAgent: string): string[] {
  const robots = readFileSync(join(process.cwd(), "public", "robots.txt"), "utf8");
  const directives: string[] = [];
  let current: string | null = null;
  for (const line of robots.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const separator = trimmed.indexOf(":");
    if (separator < 0) continue;
    const key = trimmed.slice(0, separator).trim().toLowerCase();
    const value = trimmed.slice(separator + 1).trim();
    if (key === "user-agent") {
      current = value.toLowerCase();
      continue;
    }
    if (current === userAgent.toLowerCase()) directives.push(`${key}: ${value}`);
  }
  return directives;
}

describe("robots.txt", () => {
  it("объявляет sitemap на том же хосте, что и canonical", () => {
    const directives = directivesForRobots("*");
    const sitemap = directives.find((line) => line.startsWith("sitemap:"));
    expect(sitemap).toBe(`sitemap: ${new URL(SITE_URL).origin}/sitemap.xml`);
  });

  it("для Яндекса разрешает обход и игнорирует параметр ?p= при склейке", () => {
    const directives = directivesForRobots("Yandex");
    expect(directives).toContain("allow: /");
    expect(directives).toContain("clean-param: p /");
  });

  it("не запрещает обход ни одной группе", () => {
    const robots = readFileSync(join(process.cwd(), "public", "robots.txt"), "utf8");
    expect(robots).not.toMatch(/^\s*Disallow:\s*\//m);
  });
});

describe("FAQ в DOM", () => {
  it("держит ответы всех пунктов в HTML, закрытые скрывает через hidden", () => {
    render(
      <FaqSection
        eyebrow="FAQ"
        heading="Вопросы и ответы"
        note="Коротко о выездах"
        items={FAQ_RU}
      />,
    );

    for (const item of FAQ_RU) {
      expect(document.body.textContent).toContain(item.a);
    }

    const buttons = screen.getAllByRole("button");
    expect(buttons).toHaveLength(FAQ_RU.length);

    buttons.forEach((button, index) => {
      const panelId = button.getAttribute("aria-controls");
      expect(panelId).toBeTruthy();
      const panel = document.getElementById(panelId!);
      expect(panel).not.toBeNull();
      expect(panel!.textContent).toBe(FAQ_RU[index]!.a);
      // Первый пункт открыт по умолчанию, остальные присутствуют в DOM, но скрыты.
      expect(panel!.hasAttribute("hidden")).toBe(index !== 0);
    });
  });
});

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
}

function touristTripOnPage(): Record<string, unknown> | undefined {
  const graphs = Array.from(
    document.querySelectorAll('script[type="application/ld+json"]'),
    (script) => JSON.parse(script.textContent ?? "{}") as Record<string, unknown>,
  );
  return graphs.find((graph) => graph["@type"] === "TouristTrip");
}

describe("TouristTrip на страницах однодневных маршрутов", () => {
  const pages = [
    { path: "/marshrut-aigir", title: "Айгир" },
    { path: "/marshrut-yalangas", title: "Ялангас" },
    { path: "/marshrut-yandyk", title: "Яндык" },
  ];

  for (const page of pages) {
    it(`${page.path}: разметка совпадает с URL и контентом страницы`, async () => {
      await renderAt(page.path);

      const heading = await screen.findByRole("heading", { level: 1 });
      expect(heading.textContent).toBe(page.title);

      const trip = touristTripOnPage();
      expect(trip).toBeDefined();
      expect(trip!["url"]).toBe(`${SITE_URL}${page.path}`);
      expect(String(trip!["name"])).toContain(page.title);
      expect(trip!["provider"]).toEqual({ "@id": `${SITE_URL}/#organization` });

      const itinerary = trip!["itinerary"] as {
        itemListElement: Array<{ position: number }>;
      };
      expect(itinerary.itemListElement.length).toBeGreaterThan(0);
      expect(itinerary.itemListElement.map((item) => item.position)).toEqual(
        itinerary.itemListElement.map((_, index) => index + 1),
      );
    });
  }
});

describe("поиск маршрута по slug", () => {
  it("возвращает тот маршрут, который объявлен в URL", () => {
    expect(findDayRouteBySlug("/marshrut-aigir").titleRu).toBe("Айгир");
    expect(findDayRouteBySlug("/marshrut-yalangas").titleRu).toBe("Ялангас");
    expect(findDayRouteBySlug("/marshrut-yandyk").titleRu).toBe("Яндык");
  });

  it("падает на неизвестном slug, а не отдаёт первый элемент массива", () => {
    expect(() => findDayRouteBySlug("/marshrut-unknown" as never)).toThrow(
      /DAY_ROUTES не содержит/,
    );
  });
});
