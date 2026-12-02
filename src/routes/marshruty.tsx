import { createFileRoute, Outlet } from "@tanstack/react-router";

/**
 * Layout раздела «Маршруты». Собственная страница раздела живёт в
 * marshruty.index.tsx, страницы маршрутов — в marshruty.$slug.tsx.
 * Без <Outlet /> дочерние маршруты не рендерились вовсе.
 */
export const Route = createFileRoute("/marshruty")({
  component: () => <Outlet />,
});
