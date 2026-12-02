import { SITE_URL, type DayRouteInfo } from "@/data/site-data";

interface TouristTripStructuredDataProps {
  route: DayRouteInfo;
}

/**
 * Микроразметка `TouristTrip` для страницы однодневного маршрута.
 *
 * Раньше разметка трёх туров жила только на главной: те же поездки имели
 * собственные URL (`/marshrut-aigir` и т.д.) без своей разметки, и страницы
 * конкурировали друг с другом в выдаче. Теперь `TouristTrip` объявляется на
 * своём URL, а `url` совпадает с canonical.
 *
 * Цену (`offers`) сознательно не публикуем: priceFrom пуст, а выдуманная цена в
 * разметке — нарушение правил Google и обещание, которое сайт не выполняет.
 */
export function TouristTripStructuredData({ route }: TouristTripStructuredDataProps) {
  const url = `${SITE_URL}${route.slug}`;

  const graph = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: `${route.titleRu} — ${route.elevationRu}`,
    description: route.detailLeadRu,
    image: `${SITE_URL}/assets/img/webp/${route.imageName}.webp`,
    url,
    touristType: ["Семьи", "Новички", "Опытные туристы"],
    provider: { "@id": `${SITE_URL}/#organization` },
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
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }}
    />
  );
}
