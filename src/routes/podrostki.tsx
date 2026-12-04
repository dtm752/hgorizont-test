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
          "Концепция похода для родителей и подростков находится в подготовке. Имя, образование и опыт психолога-партнёра, условия участия и правила конфиденциальности ещё не подтверждены; набор не открыт.",
      },
      {
        property: "og:title",
        content: "Родители и подростки в походе — Хрустальный горизонт",
      },
      {
        property: "og:description",
        content:
          "Проект совместного маршрута для родителей и подростков. Программа не предлагается к бронированию до подтверждения специалиста и условий проведения.",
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
    text: "Предполагаемый этап после запуска: разговор специалиста с родителем о запросе, границах и темах, которые не следует затрагивать. Сейчас специалист не подтверждён.",
  },
  {
    label: "На тропе",
    text: "Предполагаемый этап: пешая часть с остановками и упражнениями, которые должен подготовить и вести подтверждённый специалист.",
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
            <p className="editorial-eyebrow text-sand">Концепция программы · в подготовке</p>
            <h1 className="mt-3 max-w-4xl text-4xl leading-[1.03] font-semibold sm:text-6xl">
              Родители и подростки:{" "}
              <span className="italic text-turquoise-soft">маршрут для разговора</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-graphite-foreground/85 sm:text-lg">
              Это проект формата, в котором пешая часть должна помогать разговору, а не
              заменять работу специалиста. Имя, образование и опыт психолога-партнёра,
              модель его участия и правила конфиденциальности будут согласованы
              и опубликованы до открытия набора. Сейчас запись на программу не ведётся.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={CONTACTS.vkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-turquoise px-6 py-3.5 text-sm font-medium text-accent-foreground transition-colors hover:bg-turquoise/90"
              >
                <span>Уточнить статус программы</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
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
              Сначала — подтверждение специалиста и условий. Только после этого можно будет
              объявить формат, даты и порядок участия.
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
                  <span className="font-semibold">Психолог-партнёр</span> — конкретный специалист пока не подтверждён. До открытия набора необходимо проверить и согласовать его имя, образование, опыт, модель участия и правила конфиденциальности.
                </p>
                <p className="mt-4 border-t border-border pt-4 text-xs leading-relaxed text-muted-foreground">
                  Роли не смешиваются: гид не занимается терапией, психолог не
                  ведёт группу по склону.
                </p>
              </div>

              <div className="mt-6 border border-border bg-stone-warm p-6 sm:p-8">
                <p className="editorial-eyebrow text-turquoise">Что входит</p>
                <p className="mt-3 text-sm leading-relaxed text-foreground/90">
                  Предполагаемый состав: организация маршрута, работа гида и специалиста, чай и перекус. Фактический состав, трансфер, питание и условия участия будут определены после подтверждения специалиста. Цена и даты пока не объявляются.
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
