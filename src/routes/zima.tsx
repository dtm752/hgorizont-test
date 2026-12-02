import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Check } from "lucide-react";
import { CONTACTS, OG_IMAGE } from "@/data/site-data";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const Route = createFileRoute("/zima")({
  head: () => ({
    meta: [
      { title: "Зимние выходы в горы — Хрустальный горизонт" },
      {
        name: "description",
        content:
          "Зимние походы по Южному Уралу из Белорецка: заснеженные хребты, лёд на деревьях, короткий световой день и группа до 15 человек. Снегоступы и тёплое снаряжение обсуждаем заранее.",
      },
      { property: "og:title", content: "Зимние выходы — Хрустальный горизонт" },
      {
        property: "og:description",
        content:
          "Тот же хребет зимой выглядит совсем иначе. Зимние выходы из Белорецка с гидом-проводником.",
      },
      { property: "og:url", content: "https://dtm752.github.io/hgorisont-test/zima" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: "https://dtm752.github.io/hgorisont-test/zima" }],
  }),
  component: WinterPage,
});

const POINTS = [
  "Тот же хребет зимой выглядит иначе: снег на камнях, тишина и другой свет",
  "Короткий световой день — значит выходим рано и не растягиваем маршрут",
  "Снегоступы и тёплые слои обсуждаем заранее, чтобы не искать на месте",
  "Группа до 15 человек · выезд из Белорецка · даты и цена по запросу",
];

const WINTER_FAQ = [
  {
    q: "Нужны ли свои снегоступы?",
    a: "Обсуждаем до выезда: часть снаряжения можно взять в аренду, наличие уточняется. Обувь и тёплые слои — личные, их не выдаём.",
  },
  {
    q: "Что надеть зимой в горы?",
    a: "Три слоя: термобельё, утепляющий слой и мембранная куртка, плюс шапка, перчатки и запасные носки. Полный список присылаем после подтверждения участия, под конкретный маршрут и прогноз.",
  },
  {
    q: "А если сильный мороз?",
    a: "Выход переносится: при штормовом прогнозе или сильном ветре идти в горы не нужно. Решение принимает гид, условия переноса фиксируются до подтверждения участия.",
  },
];

function WinterStructuredData() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: "Зимние выходы в горы Южного Урала",
        serviceType: "Зимний поход с гидом-проводником",
        provider: { "@id": "https://dtm752.github.io/hgorisont-test/#organization" },
        areaServed: { "@type": "Place", name: "Южный Урал, Республика Башкортостан" },
        url: "https://dtm752.github.io/hgorisont-test/zima",
        description:
          "Зимние походы по Южному Уралу из Белорецка: заснеженные хребты, короткий световой день, группа до 15 человек.",
      },
      {
        "@type": "FAQPage",
        mainEntity: WINTER_FAQ.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }}
    />
  );
}

function WinterPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader lang="ru" />

      <main className="flex-1">
        <section className="border-b border-border bg-stone-surface py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <p className="editorial-eyebrow text-turquoise">Круглый год</p>
            <h1 className="mt-3 max-w-3xl text-4xl leading-[1.05] font-semibold sm:text-6xl">
              Зимние выходы:{" "}
              <span className="italic text-turquoise">тот же Урал, другая тишина</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Летом на хребте шумно от ветра и людей, зимой — только снег под
              ногами. Мы водим в горы круглый год: маршрут короче, выход раньше,
              а требования к снаряжению — строже. Обсуждаем всё до выезда, а не
              на тропе.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/booking"
                hash="request"
                className="inline-flex items-center gap-2 bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-turquoise"
              >
                <span>Спросить про зимний выход</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href={CONTACTS.vkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-border px-6 py-3.5 text-sm font-medium text-foreground transition-colors hover:border-primary"
              >
                <span>Фото и маршруты в VK</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>

        <section className="py-14 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <img
                src="assets/img/gallery-11.jpg"
                alt="Заснеженный хребет Южного Урала"
                className="aspect-[16/10] w-full border border-border object-cover"
              />
              <ul className="mt-8 space-y-3">
                {POINTS.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm leading-relaxed text-foreground/90"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-turquoise" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <aside className="lg:col-span-5">
              <div className="border border-border bg-card p-6 sm:p-8">
                <p className="editorial-eyebrow text-turquoise">Что учесть</p>
                <p className="mt-3 text-sm leading-relaxed text-foreground/90">
                  Зимой день короткий, а одежда тяжелее: маршрут строим с запасом
                  по времени и с вариантом разворота. При сильном морозе или
                  ветре выход переносится — это не срыв программы, а нормальное
                  решение.
                </p>
                <p className="mt-4 border-t border-border pt-4 text-xs leading-relaxed text-muted-foreground">
                  Список зимней экипировки и возможность аренды снегоступов
                  уточняются при заявке.
                </p>
              </div>

              <img
                src="assets/img/gallery-10.jpg"
                alt="Лёд на ветвях деревьев"
                className="mt-6 aspect-[4/5] w-full border border-border object-cover"
              />
            </aside>
          </div>
        </section>

        <section className="border-t border-border bg-card py-14 sm:py-20">
          <div className="mx-auto max-w-3xl px-4 sm:px-8">
            <h2 className="text-3xl font-semibold sm:text-4xl">Частые вопросы</h2>
            <div className="mt-6 divide-y divide-border border-y border-border">
              {WINTER_FAQ.map((item) => (
                <div key={item.q} className="py-5">
                  <h3 className="text-base font-semibold">{item.q}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {item.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter lang="ru" />
      <WinterStructuredData />
    </div>
  );
}
