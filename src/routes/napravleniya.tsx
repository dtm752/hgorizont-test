import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { DIRECTIONS, OG_IMAGE, SITE_URL } from "@/data/site-data";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const Route = createFileRoute("/napravleniya")({
  head: () => ({
    meta: [
      { title: "Проекты — Хрустальный горизонт" },
      {
        name: "description",
        content:
          "Однодневные походы из Белорецка, сплавы с партнёром, многодневные программы и специальные направления «Хрустального горизонта».",
      },
      { property: "og:title", content: "Проекты — Хрустальный горизонт" },
      {
        property: "og:description",
        content:
          "Полный портфель: от однодневного Ялангаса до Киргизии на 8–9 дней. Кому подходит, формат и статус каждого направления.",
      },
      { property: "og:url", content: `${SITE_URL}/napravleniya` },
      { property: "og:type", content: "website" },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [
      { rel: "canonical", href: `${SITE_URL}/napravleniya` },
    ],
  }),
  component: DirectionsPage,
});

function DirectionsStructuredData() {
  const graph = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Направления «Хрустального горизонта»",
    numberOfItems: DIRECTIONS.length,
    itemListElement: DIRECTIONS.map((direction, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Service",
        name: direction.title,
        description: direction.summary,
        serviceType: direction.eyebrow,
        provider: { "@id": `${SITE_URL}/#organization` },
        url: `${SITE_URL}/napravleniya#${direction.slug}`,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(graph).replace(/</g, "\\u003c"),
      }}
    />
  );
}

const DEMO_DIRECTION_PRICES: Record<string, string> = {
  day: "от 3 500 ₽ / участник",
  rafting: "от 8 900 ₽ / участник",
  multiday: "от 12 900 ₽ / участник",
  kyrgyzstan: "от 94 900 ₽ / участник",
  taganay: "от 18 900 ₽ / участник",
  "solnechnaya-dolina": "от 7 900 ₽ / участник",
  teambuilding: "от 9 900 ₽ / участник",
  social: "по партнёрской модели",
  winter: "от 3 900 ₽ / участник",
};

function DirectionsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader lang="ru" />

      <main className="flex-1">
        <section className="border-b border-border bg-stone-warm py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <p className="editorial-eyebrow text-turquoise">Все форматы путешествий</p>
            <h1 className="mt-3 max-w-3xl text-4xl leading-[1.05] font-semibold sm:text-6xl">
              Выбирайте путешествие{" "}
              <span className="italic text-turquoise">по душе</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              От однодневного похода до недельной экспедиции: горы, реки,
              семейные и командные маршруты, сезонные программы и поездки за пределы
              Южного Урала. Здесь собраны основные форматы компании и ориентиры
              стоимости демонстрационной версии.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/programmy"
                className="inline-flex items-center gap-2 bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-turquoise"
              >
                <span>Подробные программы</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                to="/marshruty"
                className="inline-flex items-center gap-2 border border-border px-6 py-3.5 text-sm font-medium text-foreground transition-colors hover:border-primary"
              >
                <span>Каталог маршрутов</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        <section className="py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="grid gap-6 md:grid-cols-2">
              {DIRECTIONS.map((direction) => (
                <article
                  key={direction.slug}
                  id={direction.slug}
                  className="flex scroll-mt-24 flex-col border border-border bg-card p-6 sm:p-8"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="editorial-eyebrow text-turquoise">
                      {direction.eyebrow}
                    </p>
                    <span className="border border-sand bg-sand-soft px-2.5 py-1 text-[11px] font-semibold tracking-wider text-foreground uppercase">
                      {direction.status}
                    </span>
                  </div>
                  <h2 className="mt-3 text-3xl font-semibold">{direction.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {direction.summary}
                  </p>
                  <dl className="mt-6 grid gap-3 border-t border-border pt-5 text-sm sm:grid-cols-3">
                    <div>
                      <dt className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                        Кому подходит
                      </dt>
                      <dd className="mt-1 text-foreground/90">{direction.forWhom}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                        Формат
                      </dt>
                      <dd className="mt-1 text-foreground/90">{direction.format}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                        Ориентировочная стоимость
                      </dt>
                      <dd className="mt-1 font-semibold text-foreground/90">
                        {DEMO_DIRECTION_PRICES[direction.slug] ?? "по запросу"}
                      </dd>
                    </div>
                  </dl>
                  <Link
                    to="/booking"
                    hash="request"
                    className="mt-6 inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-primary uppercase hover:text-turquoise"
                  >
                    <span>Собрать заявку</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-graphite text-graphite-foreground py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <p className="editorial-eyebrow text-sand">Не нашли свой формат?</p>
                <h2 className="mt-3 text-3xl font-semibold sm:text-5xl">
                  Соберём программу под вашу группу
                </h2>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-graphite-foreground/80">
                  Приезжаете из другого города или хотите пройти маршрут своей
                  компанией? Подберём формат, рассчитаем логистику и предложим
                  программу под состав группы, сезон и желаемую нагрузку.
                </p>
              </div>
              <div className="lg:col-span-4 lg:justify-self-end">
                <Link
                  to="/booking"
                  hash="request"
                  className="inline-flex items-center gap-2 bg-turquoise px-6 py-3.5 text-sm font-medium text-accent-foreground transition-colors hover:bg-turquoise/90"
                >
                  <span>Собрать заявку</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter lang="ru" />
      <DirectionsStructuredData />
    </div>
  );
}
