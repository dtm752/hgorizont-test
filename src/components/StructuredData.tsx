import { DAY_ROUTES, FAQ_RU } from "@/data/site-data";

const SITE = "https://dtm752.github.io/hgorisont-test";

/**
 * Микроразметка Schema.org для главной страницы: карточки маршрутов как
 * `TouristTrip` и блок «Частые вопросы» как `FAQPage`. Помогает поисковикам
 * показывать расширенные сниппеты и понимать, что сайт продаёт туры.
 */
export function StructuredData() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      ...DAY_ROUTES.map((route) => ({
        "@type": "TouristTrip",
        name: `${route.titleRu} — ${route.elevationRu}`,
        description: route.detailLeadRu,
        image: `${SITE}/assets/img/webp/${route.imageName}.webp`,
        touristType: ["Семьи", "Новички", "Опытные туристы"],
        itinerary: {
          "@type": "ItemList",
          itemListElement: route.timelineRu.map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: {
              "@type": "TouristAttraction",
              name: item.title,
              description: item.text,
            },
          })),
        },
        provider: { "@id": `${SITE}/#organization` },
      })),
      {
        "@type": "FAQPage",
        mainEntity: FAQ_RU.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };

  const json = JSON.stringify(graph).replace(/</g, "\\u003c");

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
