import { createFileRoute } from "@tanstack/react-router";
import { SITE_URL } from "@/data/site-data";
import { findDayRouteBySlug } from "@/data/day-routes";
import { RouteDetailPage } from "@/components/RouteDetailPage";
import { TouristTripStructuredData } from "@/components/TouristTripStructuredData";

const aigirRoute = findDayRouteBySlug("/marshrut-aigir");

export const Route = createFileRoute("/marshrut-aigir")({
  head: () => ({
    meta: [
      { title: "Айгир · Зубы Шурале (689 м) — маршрут | Хрустальный горизонт" },
      {
        name: "description",
        content:
          "Пеший маршрут к скалам Зубы Шурале на хребте Караташ с видами на долину Малого Инзера. Выезды из Белорецка.",
      },
      { property: "og:title", content: "Айгир · Зубы Шурале — Хрустальный горизонт" },
      {
        property: "og:description",
        content:
          "Зубчатые скалы, лесные тропы и долина Малого Инзера. Ближайшие даты уточняются у организатора.",
      },
      { property: "og:url", content: `${SITE_URL}/marshrut-aigir` },
      { property: "og:type", content: "article" },
      {
        property: "og:image",
        content: `${SITE_URL}/assets/img/webp/aigir-real.webp`,
      },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/marshrut-aigir` }],
  }),
  component: () => (
    <>
      <RouteDetailPage route={aigirRoute} />
      <TouristTripStructuredData route={aigirRoute} />
    </>
  ),
});