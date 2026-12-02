import { DAY_ROUTES, type DayRouteInfo } from "@/data/site-data";

/**
 * Маршрут одного дня по slug.
 *
 * Раньше страницы брали `DAY_ROUTES[1]` и `DAY_ROUTES[0]`: перестановка
 * элементов в site-data молча подменяла контент страницы, а canonical оставался
 * прежним. Поиск по slug делает связку «URL ↔ маршрут» явной.
 */
export function findDayRouteBySlug(slug: DayRouteInfo["slug"]): DayRouteInfo {
  const route = DAY_ROUTES.find((item) => item.slug === slug);
  if (!route) {
    throw new Error(`DAY_ROUTES не содержит маршрут ${slug}`);
  }
  return route;
}
