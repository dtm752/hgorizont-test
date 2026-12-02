import React from "react";
import ReactDOM from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { RouterProvider } from "@tanstack/react-router";
import { getRouter } from "./router";
import "./i18n";
import "./styles.css";

const base = import.meta.env.BASE_URL.replace(/\/$/, "");
const params = new URLSearchParams(window.location.search);
const fallbackPath = params.get("p");
if (fallbackPath) {
  window.history.replaceState(null, "", fallbackPath);
}

/**
 * Статический хостинг отдаёт пререндеренную страницу dist/<route>/index.html
 * по адресу со слэшем на конце (`/hgorizont-test/marshrut-aigir/`, GitHub Pages
 * редиректит на него). Роутер сопоставляет маршруты без слэша, поэтому адрес
 * нормализуется до создания роутера — иначе первый рендер приложения не находит
 * маршрут и затирает уже отрисованный HTML пустым экраном.
 */
const pathname = window.location.pathname;
const isSiteRoot = pathname === "/" || pathname === base || pathname === `${base}/`;
if (!isSiteRoot && pathname.endsWith("/")) {
  window.history.replaceState(
    null,
    "",
    pathname.replace(/\/+$/, "") + window.location.search + window.location.hash,
  );
}

const queryClient = new QueryClient();
const router = getRouter(queryClient);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  </React.StrictMode>,
);
