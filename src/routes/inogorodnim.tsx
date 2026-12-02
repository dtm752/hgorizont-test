import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Train, Car, BedDouble, CloudSun } from "lucide-react";
import { CONTACTS, OG_IMAGE } from "@/data/site-data";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const Route = createFileRoute("/inogorodnim")({
  head: () => ({
    meta: [
      { title: "Иногородним — как добраться и что учесть | Хрустальный горизонт" },
      {
        name: "description",
        content:
          "Приезжаете из Уфы, Магнитогорска, Челябинска или Екатеринбурга? Рассказываем, как добраться до Белорецка, где остановиться, какие форматы подходят и как собрать программу на 2–7 дней.",
      },
      { property: "og:title", content: "Иногородним — Хрустальный горизонт" },
      {
        property: "og:description",
        content:
          "Логистика для приезжих групп: дорога до Белорецка, жильё, форматы на 2–7 дней и что учесть перед выездом в горы.",
      },
      { property: "og:url", content: "https://dtm752.github.io/hgorisont-test/inogorodnim" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: "https://dtm752.github.io/hgorisont-test/inogorodnim" }],
  }),
  component: VisitorsPage,
});

const STEPS = [
  {
    icon: Train,
    title: "Добраться до Белорецка",
    text: "Выезды начинаются в Белорецке — здесь же конечная точка маршрутов. До города ходит поезд, а на машине из Уфы, Магнитогорска и Челябинска дорога занимает несколько часов. Точное время в пути зависит от вашей точки старта: подскажем под ваш маршрут.",
  },
  {
    icon: BedDouble,
    title: "Где остановиться",
    text: "Накануне выезда удобнее переночевать в городе, чем ехать ночью. Подскажем варианты размещения под ваш бюджет и состав группы — от гостиницы до базы отдыха. Бронируете вы сами, мы помогаем выбрать и подсказать расположение.",
  },
  {
    icon: CloudSun,
    title: "Что учесть по сезону",
    text: "Пешие маршруты идут круглый год, сплавы — с мая по август. В июне на хребтах ещё бывает снег, в июле жарко на открытых участках, в сентябре рано темнеет. Список одежды присылаем заранее под конкретный маршрут и прогноз.",
  },
  {
    icon: Car,
    title: "Если вы своей группой",
    text: "Для группы из другого города собираем программу на 2–7 дней: несколько выходов, сплав, баня, гастрономия. Можно приехать на своей машине — тогда мы подстроим маршрут под ваш транспорт и время.",
  },
];

function VisitorsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader lang="ru" />

      <main className="flex-1">
        <section className="border-b border-border bg-stone-surface py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <p className="editorial-eyebrow text-turquoise">Иногородним</p>
            <h1 className="mt-3 max-w-3xl text-4xl leading-[1.05] font-semibold sm:text-6xl">
              Вы не из Белорецка?{" "}
              <span className="italic text-turquoise">Это решаемо</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              К нам приезжают из Уфы, Магнитогорска, Челябинска и Екатеринбурга.
              Дорога не должна быть длиннее похода — поэтому логистику
              продумываем заранее, а не «на месте разберёмся».
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/booking"
                hash="request"
                className="inline-flex items-center gap-2 bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-turquoise"
              >
                <span>Собрать заявку</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href={CONTACTS.vkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-border px-6 py-3.5 text-sm font-medium text-foreground transition-colors hover:border-primary"
              >
                <span>Спросить в VK</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>

        <section className="py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="grid gap-px border border-border bg-border sm:grid-cols-2">
              {STEPS.map((step) => (
                <article key={step.title} className="bg-card p-6 sm:p-8">
                  <step.icon className="h-5 w-5 text-turquoise" />
                  <h2 className="mt-4 text-2xl font-semibold">{step.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {step.text}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-border bg-card py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="editorial-eyebrow text-turquoise">Как это выглядит</p>
                <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">
                  Два дня, три дня, неделя
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  Если вы едете издалека, один день в горах — слишком мало за
                  такую дорогу. Поэтому для приезжих чаще собираем программы на
                  несколько дней: с разными маршрутами, водой и отдыхом между
                  выходами.
                </p>
              </div>
              <div className="lg:col-span-7">
                <ol className="divide-y divide-border border-y border-border">
                  <li className="py-4">
                    <p className="text-xs font-semibold tracking-wider text-turquoise uppercase">
                      2 дня
                    </p>
                    <p className="mt-1 text-sm text-foreground/90">
                      Один выход на хребет и один спокойный день — например,
                      Ялангас и прогулка по городу, если вы устали с дороги.
                    </p>
                  </li>
                  <li className="py-4">
                    <p className="text-xs font-semibold tracking-wider text-turquoise uppercase">
                      3 дня
                    </p>
                    <p className="mt-1 text-sm text-foreground/90">
                      Горы и вода: подъём на хребет, сплав по реке и вечер у
                      костра. Формат, который чаще всего берут приезжие группы.
                    </p>
                  </li>
                  <li className="py-4">
                    <p className="text-xs font-semibold tracking-wider text-turquoise uppercase">
                      7 дней
                    </p>
                    <p className="mt-1 text-sm text-foreground/90">
                      Недельное путешествие с радиальными выходами из Белорецка
                      или водный маршрут по следам Всесоюзного маршрута № 59.
                    </p>
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-graphite py-16 text-graphite-foreground sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <p className="editorial-eyebrow text-sand">Первый шаг</p>
              <h2 className="mt-3 text-3xl font-semibold sm:text-5xl">
                Напишите, откуда вы едете
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-graphite-foreground/80">
                Укажите город, число участников и сколько дней готовы выделить.
                Предложим маршрут, подскажем дорогу и жильё, назовём сроки. Без
                обязательств и без предоплаты на этом шаге.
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
        </section>
      </main>

      <SiteFooter lang="ru" />
    </div>
  );
}
