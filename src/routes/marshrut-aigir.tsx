import { createFileRoute } from "@tanstack/react-router";
import { DAY_ROUTES } from "@/data/site-data";
import { RouteDetailPage } from "@/components/RouteDetailPage";

const aigirRoute = DAY_ROUTES[1]!;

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
      { property: "og:url", content: "https://dtm752.github.io/hgorisont-test/marshrut-aigir" },
      { property: "og:type", content: "article" },
      {
        property: "og:image",
        content: "https://dtm752.github.io/hgorisont-test/assets/img/webp/aigir-real.webp",
      },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://dtm752.github.io/hgorisont-test/marshrut-aigir" }],
  }),
  component: () => <RouteDetailPage route={aigirRoute} />,
});