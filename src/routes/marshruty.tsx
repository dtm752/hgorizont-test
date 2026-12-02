import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { AUTHOR_ROUTE_CATEGORIES, AUTHOR_ROUTES, OG_IMAGE, TRAVEL_FORMATS } from "@/data/site-data";
import { ALL_ROUTE_DETAILS } from "@/data/route-details";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const Route = createFileRoute("/marshruty")({
  head: () => ({
    meta: [
      { title: "Авторские маршруты — Хрустальный горизонт" },
      {
        name: "description",
        content:
          "Двенадцать авторских маршрутов по Южному Уралу: сложные тропы, пеший маршрут с рекой, гастрономические и спортивные выходы, детские программы и подготовка к Киргизии.",
      },
      { property: "og:title", content: "Авторские маршруты — Хрустальный горизонт" },
      {
        property: "og:description",
        content:
          "Не только Ялангас, Айгир и Яндык: медвежий хребет, каменный лабиринт, два лица Урала и подготовка к большим горам.",
      },
      { property: "og:url", content: "https://dtm752.github.io/hgorisont-test/marshruty" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: "https://dtm752.github.io/hgorisont-test/marshruty" }],
  }),
  component: AuthorRoutesPage,
});

function AuthorRoutesStructuredData() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ItemList",
        name: "Авторские маршруты «Хрустального горизонта»",
        numberOfItems: AUTHOR_ROUTES.length,
        itemListElement: AUTHOR_ROUTES.map((route, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "TouristTrip",
            name: route.title,
            description: route.pitch,
            touristType: route.forWhom,
            provider: { "@id": "https://dtm752.github.io/hgorisont-test/#organization" },
            itinerary: {
              "@type": "ItemList",
              itemListElement: [
                {
                  "@type": "ListItem",
                  position: 1,
                  item: {
                    "@type": "TouristAttraction",
                    name: route.title,
                    description: `${route.duration}. ${route.forWhom}`,
                  },
                },
              ],
            },
          },
        })),
      },
    ],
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
            <p className="editorial-eyebrow text-turquoise">Авторские маршруты</p>
            <h1 className="mt-3 max-w-3xl text-4xl leading-[1.05] font-semibold sm:text-6xl">
              Двенадцать маршрутов,{" "}
              <span className="italic text-turquoise">которых нет у других</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Мы не только повторяем известные тропы. Ниже — собственные программы
              «Хрустального горизонта»: от каменного лабиринта на день до
              подготовки к Киргизии. Каждый маршрут ведёт гид, который знает эту
              тропу.
            </p>
          </div>
        </section>

        <section className="py-14 sm:py-20">
          <div className="mx-auto max-w-7xl space-y-14 px-4 sm:px-8">
            {AUTHOR_ROUTE_CATEGORIES.map((category) => {
              const routes = AUTHOR_ROUTES.filter((route) => route.category === category);
              if (routes.length === 0) return null;
              return (
                <div key={category}>
                  <div className="flex items-end justify-between gap-4 border-b border-border pb-3">
                    <h2 className="text-2xl font-semibold sm:text-3xl">{category}</h2>
                    <span className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                      {routes.length} {routes.length === 1 ? "маршрут" : "маршрута"}
                    </span>
                  </div>
                  <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {routes.map((route) => (
                      <article
                        key={route.slug}
                        id={route.slug}
                        className="flex scroll-mt-24 flex-col border border-border bg-card p-6"
                      >
                        <div className="flex items-center justify-between gap-3 text-[11px] font-semibold tracking-wider uppercase">
                          <span className="text-turquoise">{route.duration}</span>
                          <span className="text-muted-foreground">{route.level}</span>
                        </div>
                        <h3 className="mt-3 text-2xl font-semibold">{route.title}</h3>
                        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                          {route.pitch}
                        </p>
                        <p className="mt-4 border-t border-border pt-4 text-xs leading-relaxed text-foreground/80">
                          {route.forWhom}
                        </p>
                        <Link
                          to={
                            ALL_ROUTE_DETAILS.some((detail) => detail.slug === route.slug)
                              ? "/marshruty/$slug"
                              : "/booking"
                          }
                          params={
                            ALL_ROUTE_DETAILS.some((detail) => detail.slug === route.slug)
                              ? { slug: route.slug }
                              : undefined
                          }
                          hash={
                            ALL_ROUTE_DETAILS.some((detail) => detail.slug === route.slug)
                              ? undefined
                              : "request"
                          }
                          className="mt-4 inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-primary uppercase hover:text-turquoise"
                        >
                          <span>
                            {ALL_ROUTE_DETAILS.some((detail) => detail.slug === route.slug)
                              ? "Подробнее о маршруте"
                              : "Спросить про выезд"}
                          </span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                      </article>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="border-t border-border bg-stone-surface py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="editorial-eyebrow text-turquoise">Другие форматы</p>
                <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">
                  Если одного дня мало
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
                Маршруты на этой странице — выходы на день. Дальше можно уйти в
                сплав, многодневную программу или дождаться зимнего сезона.
              </p>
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
                      {format.fits[0]}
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
              <p className="editorial-eyebrow text-turquoise">Нужен другой формат?</p>
              <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">
                Соберём маршрут под вашу группу
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                Если ничего не подошло — напишите. Соберём программу под состав,
                уровень и даты: от прогулки с детьми до нескольких дней с
                рюкзаком.
              </p>
            </div>
            <Link
              to="/booking"
              hash="request"
              className="inline-flex shrink-0 items-center gap-2 border border-primary bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground transition-colors hover:border-turquoise hover:bg-turquoise"
            >
              <span>Собрать заявку</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter lang="ru" />
      <AuthorRoutesStructuredData />
    </div>
  );
}
