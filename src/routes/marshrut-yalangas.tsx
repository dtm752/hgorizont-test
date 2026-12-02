import { createFileRoute } from "@tanstack/react-router";
import { DAY_ROUTES } from "@/data/site-data";
import { RouteDetailPage } from "@/components/RouteDetailPage";

const yalangasRoute = DAY_ROUTES[0]!;

export const Route = createFileRoute("/marshrut-yalangas")({
  head: () => ({
    meta: [
      { title: "Ялангас (1 297 м) — маршрут из Белорецка | Хрустальный горизонт" },
      {
        name: "description",
        content:
          "Однодневный горный маршрут на высшую точку хребта Ялангас (1 297 м) из Белорецка. Пеший подъём или квадро-заброска к началу тропы.",
      },
      { property: "og:title", content: "Ялангас (1 297 м) — Хрустальный горизонт" },
      {
        property: "og:description",
        content:
          "Открытый гребень Ялангаса и панорамы Южного Урала. Условия и ближайшие даты уточняются у организатора.",
      },
      { property: "og:url", content: "https://dtm752.github.io/hgorisont-test/marshrut-yalangas" },
      { property: "og:type", content: "article" },
      {
        property: "og:image",
        content: "https://dtm752.github.io/hgorisont-test/assets/img/webp/yalangas-ridge.webp",
      },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://dtm752.github.io/hgorisont-test/marshrut-yalangas" }],
  }),
  component: () => <RouteDetailPage route={yalangasRoute} />,
});