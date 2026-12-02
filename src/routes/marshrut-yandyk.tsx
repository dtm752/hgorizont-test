import { createFileRoute } from "@tanstack/react-router";
import { DAY_ROUTES } from "@/data/site-data";
import { RouteDetailPage } from "@/components/RouteDetailPage";

const yandykRoute = DAY_ROUTES[2]!;

export const Route = createFileRoute("/marshrut-yandyk")({
  head: () => ({
    meta: [
      { title: "Яндык (929 м, хребет Маярдак) — маршрут | Хрустальный горизонт" },
      {
        name: "description",
        content:
          "Мягкий горный маршрут на вершину Яндык (929 м, хребет Маярдак) из Белорецка: лесная тропа, травянистые склоны и кварцитовые останцы.",
      },
      { property: "og:title", content: "Яндык (929 м) — Хрустальный горизонт" },
      {
        property: "og:description",
        content:
          "Тихий горный день на хребте Маярдак. Подробности и даты выезда уточняются у организатора.",
      },
      { property: "og:url", content: "https://dtm752.github.io/hgorisont-test/marshrut-yandyk" },
      { property: "og:type", content: "article" },
      {
        property: "og:image",
        content: "https://dtm752.github.io/hgorisont-test/assets/img/webp/yandyk.webp",
      },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://dtm752.github.io/hgorisont-test/marshrut-yandyk" }],
  }),
  component: () => <RouteDetailPage route={yandykRoute} />,
});