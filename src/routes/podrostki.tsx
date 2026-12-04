import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Check, X } from "lucide-react";
import { CONTACTS, OG_IMAGE, SITE_URL } from "@/data/site-data";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const Route = createFileRoute("/podrostki")({
  head: () => ({
    meta: [
      { title: "Родители и подростки в походе — Хрустальный горизонт" },
      {
        name: "description",
        content:
          "Поход для родителей с трудными подростками: несколько часов рядом без экранов, разговор с психологом и горы, которые не дают отмахнуться. Гид-проводник и психолог, вместимость группы индивидуальна.",
      },
      {
        property: "og:title",
        content: "Родители и подростки в походе — Хрустальный горизонт",
      },
      {
        property: "og:description",
        content:
          "Поход, в котором можно поговорить: гид ведёт тропу, психолог помогает разговору. Не тренинг и не терапия.",
      },
      { property: "og:url", content: `${SITE_URL}/podrostki` },
      { property: "og:type", content: "website" },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/podrostki` }],
  }),
  component: TeensPage,
});

const STEPS = [
  {
    label: "До выхода",
    text: "Психолог разговаривает с родителем: что происходит дома, что хотелось бы изменить и о чём говорить не стоит. Без этого разговора формат не начинается.",
  },
  {
    label: "На тропе",
    text: "Час-два хода — и разговор становится другим: рядом нет экранов, двери и привычных ролей. Гид следит за маршрутом и темпом, психолог мягко предлагает темы и упражнения.",
  },
  {
    label: "Привал",
    text: "Чай из термоса, общий обед. Здесь чаще всего и происходит то, ради чего ехали: подросток говорит сам, без «скажи нормально».",
  },
  {
    label: "После",
    text: "Короткий круг: что каждый забирает домой и о чём хочется договориться. Без обещаний «начать новую жизнь с понедельника».",
  },
];

function TeensPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader lang="ru" />

      <main className="flex-1">
        <section className="border-b border-border bg-graphite py-16 text-graphite-foreground sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <p className="editorial-eyebrow text-sand">Совместно с психологом</p>
            <h1 className="mt-3 max-w-4xl text-4xl leading-[1.03] font-semibold sm:text-6xl">
              Родители и подростки:{" "}
              <span className="italic text-turquoise-soft">поход, в котором можно поговорить</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-graphite-foreground/85 sm:text-lg">
              Дома разговор часто заканчивается дверью в комнату. В горах дверь
              закрыть некуда: вы идёте рядом несколько часов, и молчать всё это
              время становится бессмысленно. Гид ведёт тропу, психолог помогает
              разговору — так, чтобы он не превратился в очередную ссору.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/booking"
                hash="request"
                className="inline-flex items-center gap-2 bg-turquoise px-6 py-3.5 text-sm font-medium text-accent-foreground transition-colors hover:bg-turquoise/90"
              >
                <span>Записаться на разговор с психологом</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href={CONTACTS.vkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-graphite-foreground/40 px-6 py-3.5 text-sm font-medium text-graphite-foreground transition-colors hover:bg-graphite-foreground/10"
              >
                <span>Спросить в VK</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
            <p className="mt-4 text-xs text-graphite-foreground/70">
              Сначала — разговор с родителем, потом тропа. Один день, вместимость индивидуальна · выезд из Белорецка · даты по запросу
            </p>
          </div>
        </section>

        <section className="py-14 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="text-3xl font-semibold sm:text-4xl">Как это устроено</h2>
              <div className="mt-8 divide-y divide-border border-y border-border">
                {STEPS.map((step) => (
                  <div key={step.label} className="grid gap-2 py-5 sm:grid-cols-12">
                    <p className="text-xs font-semibold tracking-widest text-turquoise uppercase sm:col-span-3">
                      {step.label}
                    </p>
                    <p className="text-sm leading-relaxed text-foreground/90 sm:col-span-9">
                      {step.text}
                    </p>
                  </div>
                ))}
              </div>

              <h2 className="mt-12 text-3xl font-semibold sm:text-4xl">
                Кому это подходит
              </h2>
              <ul className="mt-6 space-y-3">
                {[
                  "Родителям, у которых с подростком накопилось молчание, а не открытый конфликт",
                  "Тем, кто уже пробовал «поговорить по-взрослому» и упёрся в стену",
                  "Семьям, где подросток согласился поехать — даже без энтузиазма",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-foreground/90">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-turquoise" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <h2 className="mt-10 text-3xl font-semibold sm:text-4xl">
                Кому не подходит
              </h2>
              <ul className="mt-6 space-y-3">
                {[
                  "Если в семье острая ситуация — сначала специалист, потом горы",
                  "Если формат заменяет собой терапию: он не заменяет",
                  "Если подросток едет против воли — ничего не выйдет",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground">
                    <X className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <aside className="lg:col-span-5">
              <div className="border border-border bg-card p-6 sm:p-8">
                <p className="editorial-eyebrow text-turquoise">Кто ведёт</p>
                <p className="mt-3 text-sm leading-relaxed text-foreground/90">
                  <span className="font-semibold">Гид</span> — Андрей Иванюта:
                  лицензия гида-проводника, около 30 лет в горах. Отвечает за
                  маршрут, безопасность, темп и границы группы.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-foreground/90">
                  <span className="font-semibold">Психолог</span> — помощник, с
                  которым этот формат проводится не первый раз. Отвечает за
                  разговор, упражнения и правила конфиденциальности.
                </p>
                <p className="mt-4 border-t border-border pt-4 text-xs leading-relaxed text-muted-foreground">
                  Роли не смешиваются: гид не занимается терапией, психолог не
                  ведёт группу по склону.
                </p>
              </div>

              <div className="mt-6 border border-border bg-stone-warm p-6 sm:p-8">
                <p className="editorial-eyebrow text-turquoise">Что входит</p>
                <p className="mt-3 text-sm leading-relaxed text-foreground/90">
                  Работа гида и психолога, организация маршрута, чай и перекус,
                  групповая безопасность. Трансфер, питание и полная программа
                  согласуются под группу. Цена — по запросу.
                </p>
                <Link
                  to="/booking"
                  hash="request"
                  className="mt-5 inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-primary uppercase hover:text-turquoise"
                >
                  <span>Собрать заявку</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </aside>
          </div>
        </section>
      </main>

      <SiteFooter lang="ru" />
    </div>
  );
}
