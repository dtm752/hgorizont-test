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
const queryClient = new QueryClient();
const router = getRouter(queryClient);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  </React.StrictMode>,
);
