import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { DAY_ROUTES, OG_IMAGE, TRAVEL_FORMATS, SITE_URL } from "@/data/site-data";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Picture } from "@/components/Picture";

export const Route = createFileRoute("/marshruty/")({
  head: () => ({
    meta: [
      { title: "Однодневные маршруты — Хрустальный горизонт" },
      {
        name: "description",
        content:
          "Три основных маршрута из Белорецка: Ялангас, Айгир и Яндык. Описание, нагрузка и подготовка к походу по Южному Уралу.",
      },
      { property: "og:title", content: "Однодневные маршруты — Хрустальный горизонт" },
      {
        property: "og:description",
        content: "Ялангас, Айгир и Яндык — три маршрута одного дня из Белорецка.",
      },
      { property: "og:url", content: `${SITE_URL}/marshruty` },
      { property: "og:type", content: "website" },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/marshruty` }],
  }),
  component: AuthorRoutesPage,
});

function RoutesStructuredData() {
  const graph = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Однодневные маршруты «Хрустального горизонта»",
    numberOfItems: DAY_ROUTES.length,
    itemListElement: DAY_ROUTES.map((route, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "TouristTrip",
        name: route.titleRu,
        description: route.summaryRu,
        provider: { "@id": `${SITE_URL}/#organization` },
        url: `${SITE_URL}${route.slug}`,
      },
    })),
  };

  const json = JSON.stringify(graph).replace(/</g, "\\u003c");

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

function AuthorRoutesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader lang="ru" />

      <main className="flex-1">
        <section className="border-b border-border bg-stone-surface py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <p className="editorial-eyebrow text-turquoise">Основной формат</p>
            <h1 className="mt-3 max-w-3xl text-4xl leading-[1.05] font-semibold sm:text-6xl">
              Три маршрута{" "}
              <span className="italic text-turquoise">одного дня</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Ялангас, Айгир и Яндык — основные однодневные походы «Хрустального
              горизонта» из Белорецка. Выберите маршрут, оцените нагрузку и
              обсудите с организатором ближайший выезд, стоимость и условия.
            </p>
          </div>
        </section>

        <section className="py-14 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-8 md:grid-cols-2 lg:grid-cols-3">
            {DAY_ROUTES.map((route) => (
              <article
                key={route.slug}
                className="flex flex-col border border-border bg-card"
              >
                <Link to={route.slug} className="block overflow-hidden">
                  <Picture
                    name={route.imageName}
                    alt={route.imageAltRu}
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </Link>
                <div className="flex flex-1 flex-col p-6">
                  <p className="editorial-eyebrow text-turquoise">
                    {route.tagRu} · {route.elevationRu}
                  </p>
                  <h2 className="mt-3 text-2xl font-semibold">
                    <Link to={route.slug} className="hover:text-turquoise">
                      {route.titleRu}
                    </Link>
                  </h2>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {route.summaryRu}
                  </p>
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                    <Link
                      to={route.slug}
                      className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-primary uppercase hover:text-turquoise"
                    >
                      <span>О маршруте</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      to="/booking"
                      hash="request"
                      className="text-xs font-medium text-muted-foreground underline underline-offset-4 hover:text-foreground"
                    >
                      Уточнить выезд
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="border-t border-border bg-stone-surface py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="editorial-eyebrow text-turquoise">Дополнительные форматы</p>
                <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">
                  Если одного дня мало
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                  Сплавы проводятся с партнёром. Многодневные и зимние выезды
                  согласуются отдельно — возможность, программа и условия
                  подтверждаются до договорённости.
                </p>
              </div>
              <Link
                to="/napravleniya"
                className="inline-flex shrink-0 items-center gap-2 border border-border px-5 py-3 text-xs font-semibold tracking-wider text-foreground uppercase transition-colors hover:border-primary"
              >
                <span>Все направления и их статус</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <ul className="mt-8 grid gap-px border border-border bg-border sm:grid-cols-3">
              {TRAVEL_FORMATS.filter((format) => format.id !== "day").map((format) => (
                <li key={format.id} className="flex flex-col justify-between bg-card p-6">
                  <div>
                    <p className="text-[10px] font-medium tracking-[0.16em] text-muted-foreground uppercase">
                      {format.duration} · {format.season}
                    </p>
                    <h3 className="mt-2 text-xl font-semibold text-foreground">
                      {format.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {format.summary}
                    </p>
                  </div>
                  <Link
                    to={format.to}
                    className="mt-5 inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-primary uppercase hover:text-turquoise"
                  >
                    <span>{format.linkLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="border-t border-border bg-card py-12 sm:py-16">
          <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div>
              <p className="editorial-eyebrow text-turquoise">Следующий шаг</p>
              <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">
                Выберем маршрут вместе
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                Напишите организатору — уточним ближайшие даты, стоимость,
                подготовку и условия участия.
              </p>
            </div>
            <Link
              to="/booking"
              hash="request"
              className="inline-flex shrink-0 items-center gap-2 border border-primary bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground transition-colors hover:border-turquoise hover:bg-turquoise"
            >
              <span>Связаться по маршруту</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter lang="ru" />
      <RoutesStructuredData />
    </div>
  );
}
