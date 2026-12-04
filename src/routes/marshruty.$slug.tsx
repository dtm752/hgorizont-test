import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, Check, X } from "lucide-react";
import { OG_IMAGE, SITE_URL } from "@/data/site-data";
import { findRouteDetail } from "@/data/route-details";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const Route = createFileRoute("/marshruty/$slug")({
  loader: ({ params }) => {
    const detail = findRouteDetail(params.slug);
    if (!detail) throw notFound();
    return { detail };
  },
  head: ({ params }) => {
    const detail = findRouteDetail(params.slug);
    const title = detail
      ? `${detail.heading} — Хрустальный горизонт`
      : "Авторский маршрут — Хрустальный горизонт";
    const description = detail ? detail.subtitle : "Авторские маршруты по Южному Уралу.";
    const url = `${SITE_URL}/marshruty/${params.slug}`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:url", content: url },
        { property: "og:type", content: "article" },
        { property: "og:image", content: OG_IMAGE },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:image", content: OG_IMAGE },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: RouteDetail,
  notFoundComponent: RouteNotFound,
});

function RouteStructuredData({ slug }: { slug: string }) {
  const detail = findRouteDetail(slug);
  if (!detail) return null;
  const graph = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: detail.heading,
    description: detail.lead,
    url: `${SITE_URL}/marshruty/${slug}`,
    provider: { "@id": `${SITE_URL}/#organization` },
    itinerary: {
      "@type": "ItemList",
      itemListElement: detail.program.map((step, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: { "@type": "TouristAttraction", name: step.label, description: step.text },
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

function RouteNotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader lang="ru" />
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-4 py-24 sm:px-8">
        <p className="editorial-eyebrow text-turquoise">Маршрут не найден</p>
        <h1 className="mt-3 text-4xl font-semibold sm:text-5xl">
          Такого маршрута у нас пока нет
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          Возможно, ссылка устарела. Посмотрите все авторские маршруты — их
          двенадцать, и почти для каждого есть подробное описание.
        </p>
        <Link
          to="/marshruty"
          className="mt-8 inline-flex w-fit items-center gap-2 bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground hover:bg-turquoise"
        >
          <span>Все маршруты</span>
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </main>
      <SiteFooter lang="ru" />
    </div>
  );
}

const DEMO_ROUTE_PRICES: Record<string, string> = {
  "medvezhiy-hrebet": "от 17 900 ₽ / участник",
  "kamennyy-labirint": "от 4 200 ₽ / участник",
  "siniye-skaly": "от 4 500 ₽ / участник",
  "dva-lica-urala": "от 18 900 ₽ / участник",
  "gory-i-reka": "от 26 900 ₽ / участник",
  "vkus-urala": "от 4 900 ₽ / участник",
  "sportivnyy-ural": "от 3 900 ₽ / участник",
  "gorizont-komandy": "от 9 900 ₽ / участник",
  "pervye-gory": "от 2 900 ₽ / участник",
  "shkola-sledopyta": "от 2 500 ₽ / участник",
  "taganay-podgotovka": "от 19 900 ₽ / участник",
  "kirgiziya-podgotovka": "от 29 900 ₽ / участник",
};

function RouteDetail() {
  const { slug } = Route.useParams();
  const detail = findRouteDetail(slug);

  if (!detail) return <RouteNotFound />;

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader lang="ru" />

      <main className="flex-1">
        <section className="border-b border-border bg-stone-surface py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <Link
              to="/marshruty"
              className="inline-flex items-center gap-2 text-xs font-medium tracking-wider text-turquoise uppercase hover:text-foreground"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Все авторские маршруты</span>
            </Link>
            <h1 className="mt-6 max-w-4xl text-4xl leading-[1.05] font-semibold sm:text-6xl">
              {detail.heading}
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {detail.subtitle}
            </p>
            <p className="mt-6 max-w-3xl text-base leading-relaxed text-foreground/85">
              {detail.lead}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/booking"
                hash="request"
                className="inline-flex items-center gap-2 bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-turquoise"
              >
                <span>Обсудить маршрут</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <span className="text-xs text-muted-foreground">
                Группа до 15 человек · выезд из Белорецка ·{" "}
                {detail.priceFrom
                  ? `стоимость ${detail.priceFrom}`
                  : `демо-ориентир: ${DEMO_ROUTE_PRICES[detail.slug] ?? "по запросу"}`}
              </span>
            </div>
          </div>
        </section>

        <section className="py-14 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="text-3xl font-semibold sm:text-4xl">Как проходит маршрут</h2>
              <div className="mt-8 divide-y divide-border border-y border-border">
                {detail.program.map((step) => (
                  <div key={step.label} className="py-5">
                    <p className="text-xs font-semibold tracking-widest text-turquoise uppercase">
                      {step.label}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-foreground/90">
                      {step.text}
                    </p>
                  </div>
                ))}
              </div>

              <h2 className="mt-12 text-3xl font-semibold sm:text-4xl">Что вы увидите</h2>
              <ul className="mt-6 space-y-3">
                {detail.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-foreground/90">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-turquoise" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <h2 className="mt-12 text-3xl font-semibold sm:text-4xl">Вопросы и ответы</h2>
              <div className="mt-6 divide-y divide-border border-y border-border">
                {detail.faq.map((item) => (
                  <div key={item.q} className="py-5">
                    <h3 className="text-base font-semibold">{item.q}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {item.a}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <aside className="lg:col-span-5">
              <div className="border border-border bg-card p-6 sm:p-8">
                <p className="editorial-eyebrow text-turquoise">Кому подходит</p>
                <ul className="mt-4 space-y-2.5">
                  {detail.suits.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground/90">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-turquoise" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <p className="editorial-eyebrow mt-6 text-muted-foreground">
                  Кому не подходит
                </p>
                <ul className="mt-3 space-y-2.5">
                  {detail.notSuits.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground">
                      <X className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border border-border bg-stone-warm p-6 sm:p-8">
                <p className="editorial-eyebrow text-turquoise">Что входит</p>
                <p className="mt-3 text-sm leading-relaxed text-foreground/90">
                  {detail.included}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  <span className="font-semibold text-foreground">Опции: </span>
                  {detail.options}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  <span className="font-semibold text-foreground">Не входит: </span>
                  {detail.excluded}
                </p>
              </div>

              <div className="mt-6 border border-border bg-card p-6 sm:p-8">
                <p className="editorial-eyebrow text-turquoise">Что взять с собой</p>
                <p className="mt-3 text-sm leading-relaxed text-foreground/90">
                  {detail.bring}
                </p>
                <p className="editorial-eyebrow mt-6 text-turquoise">Подготовка</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {detail.preparation}
                </p>
                <p className="editorial-eyebrow mt-6 text-turquoise">Плохая погода</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {detail.weather}
                </p>
              </div>
            </aside>
          </div>
        </section>

        <section className="bg-graphite py-16 text-graphite-foreground">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <p className="editorial-eyebrow text-sand">Следующий шаг</p>
              <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
                Напишите — подберём даты под вашу группу
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-graphite-foreground/80">
                Расскажите, сколько вас и когда планируете выезд. Ответим по
                свободным датам, стоимости и тому, что взять с собой.
              </p>
            </div>
            <div className="lg:col-span-4 lg:justify-self-end">
              <Link
                to="/booking"
                hash="request"
                className="inline-flex items-center gap-2 bg-turquoise px-6 py-3.5 text-sm font-medium text-accent-foreground hover:bg-turquoise/90"
              >
                <span>Собрать заявку</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter lang="ru" />
      <RouteStructuredData slug={slug} />
    </div>
  );
}
