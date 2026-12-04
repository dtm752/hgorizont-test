import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import {
  AUTHOR_ROUTES,
  DAY_ROUTES,
  OG_IMAGE,
  SITE_URL,
} from "@/data/site-data";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Picture } from "@/components/Picture";

export const Route = createFileRoute("/marshruty/")({
  head: () => ({
    meta: [
      { title: "Маршруты и путешествия — Хрустальный горизонт" },
      {
        name: "description",
        content:
          "Однодневные походы, авторские маршруты и многодневные путешествия по Южному Уралу. Демонстрационные программы и ориентировочная стоимость.",
      },
      { property: "og:title", content: "Маршруты и путешествия — Хрустальный горизонт" },
      {
        property: "og:description",
        content: "От похода на один день до многодневной экспедиции по Южному Уралу.",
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
  component: TravelCatalogPage,
});

const DEMO_PRICES: Record<string, string> = {
  "medvezhiy-hrebet": "от 17 900 ₽",
  "kamennyy-labirint": "от 4 200 ₽",
  "siniye-skaly": "от 4 500 ₽",
  "dva-lica-urala": "от 18 900 ₽",
  "gory-i-reka": "от 26 900 ₽",
  "vkus-urala": "от 4 900 ₽",
  "sportivnyy-ural": "от 3 900 ₽",
  "gorizont-komandy": "от 9 900 ₽",
  "pervye-gory": "от 2 900 ₽",
  "shkola-sledopyta": "от 2 500 ₽",
  "taganay-podgotovka": "от 19 900 ₽",
  "kirgiziya-podgotovka": "от 29 900 ₽",
};

function TravelCatalogPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader lang="ru" />

      <main className="flex-1">
        <section className="border-b border-border bg-stone-surface py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <p className="editorial-eyebrow text-turquoise">Каталог путешествий</p>
            <h1 className="mt-3 max-w-4xl text-4xl leading-[1.05] font-semibold sm:text-6xl">
              От одного дня
              <span className="italic text-turquoise"> до большой экспедиции</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Горные тропы, скальные гребни, реки и маршруты с ночёвкой.
              Выберите формат и настроение путешествия — программу можно
              адаптировать под сезон, состав и подготовку группы.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
              <span className="border border-sand bg-sand-soft px-3 py-2 font-semibold text-foreground">
                Демонстрационная версия
              </span>
              <span>Стоимость и детали программ приведены как ориентир для презентации проекта</span>
            </div>
          </div>
        </section>

        <section className="py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="editorial-eyebrow text-turquoise">Главные маршруты</p>
                <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">Южный Урал за один день</h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
                Выезд из Белорецка, сопровождение гида и возвращение в тот же день.
                Группы до 15 участников.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {DAY_ROUTES.map((route) => (
                <article key={route.slug} className="flex flex-col border border-border bg-card">
                  <Link to={route.slug} className="block overflow-hidden">
                    <Picture
                      name={route.imageName}
                      alt={route.imageAltRu}
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="editorial-eyebrow text-turquoise">{route.tagRu} · {route.elevationRu}</p>
                    <h3 className="mt-3 text-2xl font-semibold">
                      <Link to={route.slug} className="hover:text-turquoise">{route.titleRu}</Link>
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{route.summaryRu}</p>
                    <div className="mt-6 flex items-end justify-between gap-3 border-t border-border pt-4">
                      <div>
                        <p className="text-[10px] font-semibold tracking-wider text-muted-foreground uppercase">Демо-ориентир за участника</p>
                        <p className="mt-1 text-xl font-semibold text-foreground">
                          {route.titleRu === "Ялангас" ? "от 4 500 ₽" : route.titleRu === "Айгир" ? "от 3 900 ₽" : "от 3 500 ₽"}
                        </p>
                      </div>
                      <Link to={route.slug} className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-primary uppercase hover:text-turquoise">
                        Подробнее <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-border bg-stone-warm py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="mb-8">
              <p className="editorial-eyebrow text-turquoise">Авторские путешествия</p>
              <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">Маршруты с характером</h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                Каменные лабиринты, ночёвки на хребтах, сочетание пеших и водных этапов,
                семейные и командные выезды. Ниже — примеры программ и ориентиры стоимости
                на одного участника.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {AUTHOR_ROUTES.map((route) => (
                <article key={route.slug} className="flex flex-col border border-border bg-card p-6">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[10px] font-semibold tracking-[0.14em] text-turquoise uppercase">{route.category}</span>
                    <span className="shrink-0 text-xs text-muted-foreground">{route.duration}</span>
                  </div>
                  <h3 className="mt-3 text-2xl font-semibold">{route.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{route.pitch}</p>
                  <p className="mt-4 text-xs text-muted-foreground">Подойдёт: {route.forWhom}</p>
                  <div className="mt-5 flex items-end justify-between gap-3 border-t border-border pt-4">
                    <div>
                      <p className="text-[10px] font-semibold tracking-wider text-muted-foreground uppercase">Демо-стоимость</p>
                      <p className="mt-1 text-xl font-semibold">{DEMO_PRICES[route.slug] ?? "по запросу"}</p>
                    </div>
                    <Link
                      to="/marshruty/$slug"
                      params={{ slug: route.slug }}
                      className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-primary uppercase hover:text-turquoise"
                    >
                      Программа <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="grid bg-graphite text-graphite-foreground lg:grid-cols-12">
          <div className="relative min-h-[300px] lg:col-span-5 lg:min-h-[480px]">
            <Picture name="rafting" alt="Сплав по реке Белой среди скал Южного Урала" sizes="(min-width: 1024px) 42vw, 100vw" className="h-full w-full object-cover" />
          </div>
          <div className="flex flex-col justify-center px-4 py-12 sm:px-10 lg:col-span-7 lg:px-16">
            <p className="editorial-eyebrow text-sand">Водные путешествия · май — август</p>
            <h2 className="mt-3 text-4xl font-semibold sm:text-5xl">Урал с воды</h2>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-graphite-foreground/85">
              Сплав по Белой — от спокойных семейных участков до многодневного маршрута.
              Водную часть проводит партнёр-организатор, а мы помогаем собрать путешествие,
              логистику и наземную программу.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-5">
              <p><span className="block text-[10px] tracking-wider text-sand uppercase">Демо-ориентир</span><strong className="mt-1 block text-2xl">от 8 900 ₽</strong><span className="text-xs text-graphite-foreground/70">за участника · 1–2 дня</span></p>
              <Link to="/programmy" className="inline-flex items-center gap-2 border border-sand/60 px-5 py-3 text-sm font-medium hover:bg-sand/10">
                Варианты программ <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        <section className="py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div>
                <p className="editorial-eyebrow text-turquoise">Путешествия на несколько дней</p>
                <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">Остаться в горах подольше</h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
                Готовые сценарии для тех, кто приезжает на Южный Урал не на один выходной.
                Трансфер, размещение и питание можно собрать в единый пакет.
              </p>
            </div>
            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {[
                { title: "Первые горы Урала", duration: "2 дня", price: "от 12 900 ₽", description: "Белорецк как база, лесные тропы, кварцитовые останцы и Каменная река. Подойдёт для первого путешествия с ночёвкой." },
                { title: "Скалы и река", duration: "2 дня", price: "от 18 900 ₽", description: "Синие скалы и Арская скала с обзором долины, затем сплав по Белой с партнёром." },
                { title: "Большой Урал", duration: "3 дня", price: "от 27 900 ₽", description: "Ялангас, Инзерские Зубчатки и Айгир — три разных характера Южного Урала." },
                { title: "Горная неделя", duration: "7 дней", price: "от 54 900 ₽", description: "Радиальные выходы из Белорецка или водная экспедиция по историческому маршруту № 59." },
              ].map((trip) => (
                <article key={trip.title} className="flex flex-col border border-border bg-card p-6">
                  <p className="text-xs font-semibold tracking-wider text-turquoise uppercase">{trip.duration}</p>
                  <h3 className="mt-3 text-xl font-semibold">{trip.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{trip.description}</p>
                  <p className="mt-5 border-t border-border pt-4 text-xl font-semibold">{trip.price}<span className="block text-[10px] font-normal text-muted-foreground">демонстрационная стоимость</span></p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-border bg-stone-surface py-12 sm:py-16">
          <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div>
              <p className="editorial-eyebrow text-turquoise">За пределами привычного</p>
              <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">Зимние маршруты, Таганай и Кыргызстан</h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                Сезонные выходы, подготовительные программы и путешествия в горы за пределами
                Южного Урала. Для семей и компаний — отдельные сценарии и командные выезды.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <Link to="/zima" className="inline-flex items-center gap-2 border border-border px-5 py-3 text-sm font-medium hover:border-primary">
                Зимние маршруты <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link to="/programmy" className="inline-flex items-center gap-2 bg-primary px-5 py-3 text-sm font-medium text-primary-foreground hover:bg-turquoise">
                Все программы <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter lang="ru" />
    </div>
  );
}
