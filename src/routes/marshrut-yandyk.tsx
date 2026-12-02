import { createFileRoute } from "@tanstack/react-router";
import { SITE_URL } from "@/data/site-data";
import { findDayRouteBySlug } from "@/data/day-routes";
import { RouteDetailPage } from "@/components/RouteDetailPage";
import { TouristTripStructuredData } from "@/components/TouristTripStructuredData";

const yandykRoute = findDayRouteBySlug("/marshrut-yandyk");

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
      { property: "og:url", content: `${SITE_URL}/marshrut-yandyk` },
      { property: "og:type", content: "article" },
      {
        property: "og:image",
        content: `${SITE_URL}/assets/img/webp/yandyk.webp`,
      },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/marshrut-yandyk` }],
  }),
  component: () => (
    <>
      <RouteDetailPage route={yandykRoute} />
      <TouristTripStructuredData route={yandykRoute} />
    </>
  ),
});