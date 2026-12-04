import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Check } from "lucide-react";
import { OG_IMAGE, SITE_URL } from "@/data/site-data";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

interface Program {
  slug: string;
  eyebrow: string;
  title: string;
  lead: string;
  forWhom: string;
  format: string;
  points: string[];
  included: string;
  note: string;
}

const PROGRAMS: Program[] = [
  {
    slug: "taganay",
    eyebrow: "Школа альпинизма",
    title: "Таганай",
    lead: "Два дня, после которых горы становятся понятнее: снаряжение, движение по рельефу, лагерь и решения, от которых зависит группа.",
    forWhom: "Новичкам с опытом городских походов и тем, кто готовится к Киргизии",
    format: "2 дня · группа до 15 человек · сезон уточняем при наборе",
    points: [
      "Снаряжение: что действительно нужно, что можно арендовать, что опасно брать в горы",
      "Движение по рельефу: подъём по крутому склону, спуск по курумнику, страховка на простых участках",
      "Погода и тайминг: как читать прогноз и когда разворачиваться",
      "Лагерь: палатка на неровном месте, вода, еда, вечерний разбор дня",
    ],
    included: "Работа инструктора, учебный план, групповое снаряжение и аптечка.",
    note: "Программа в разработке: сезон и даты подтверждаем при наборе группы. При штормовом прогнозе выход переносится. Решение инструктора в горах не обсуждается. Участники до 18 лет — с сопровождающим.",
  },
  {
    slug: "solnechnaya-dolina",
    eyebrow: "Поездки",
    title: "Солнечная Долина",
    lead: "Не каждая поездка должна проверять на прочность. Иногда нужно уехать туда, где небо шире, и провести день в неспешном движении по холмам.",
    forWhom: "Семьям с детьми и небольшим компаниям на выходные",
    format: "1–2 дня · группа до 15 человек · даты и транспорт уточняются",
    points: [
      "Прогулка по окрестностям и подъём на смотровые точки",
      "Озёра и виды на Тургояк — без гонки и без грязи по колено",
      "В двухдневном варианте — вечерний выход, ночёвка и утренняя прогулка",
      "Обед на выезде по договорённости",
    ],
    included: "Сопровождение и организация логистики на месте.",
    note: "Программа в разработке: даты, транспорт, питание и проживание уточняются под группу — в стоимость программы не входят.",
  },
  {
    slug: "teambuilding",
    eyebrow: "Формат с психологом · в подготовке",
    title: "«Поход как тимбилдинг»",
    lead: "Проект совместного выезда для команды: маршрут, упражнения и разговор о взаимодействии. Конкретный психолог или фасилитатор, его квалификация и участие пока не подтверждены — формат готовится и не предлагается как готовая услуга.",
    forWhom: "Рабочим командам и родителям с трудными подростками",
    format: "1–2 дня · группа до 15 человек",
    points: [
      "Подготовка до выхода: разговор или анкета о роли в команде",
      "На маршруте: упражнения на договорённость, а не на скорость",
      "Завершение: круг, где каждый говорит, что забирает домой",
      "Роли гида и психолога будут разделены после подтверждения специалиста",
    ],
    included: "Работа гида и организация маршрута; участие психолога или фасилитатора — только после подтверждения специалиста и согласования программы.",
    note: "До запуска нужно подтвердить имя, образование, опыт и модель участия психолога/фасилитатора, а также правила конфиденциальности. Формат не заменяет терапию; до подтверждения специалиста набор не открывается.",
  },
  {
    slug: "social",
    eyebrow: "Социальный туризм",
    title: "Походы для детей",
    lead: "Для ребёнка из Белорецка гора в тридцати километрах от дома может быть дальше, чем для туриста из Москвы. Мы возим детей туда, куда их обычно не возят.",
    forWhom: "Фондам, школам, администрациям и бизнесу, который хочет поддержать конкретный выезд",
    format: "Выезды в течение сезона · группа до 15 человек",
    points: [
      "Тот же лицензированный гид, что и в коммерческих группах — никакой «упрощённой» безопасности",
      "Маршрут, снаряжение, питание, инструктор и аптечка",
      "Партнёр собирает группу, мы отвечаем за горы",
    ],
    included: "Программа выезда, инструктор, групповое снаряжение.",
    note: "Форматы участия партнёра: полностью оплатить выезд, оплатить снаряжение и питание или стать партнёром на сезон.",
  },
  {
    slug: "kyrgyzstan",
    eyebrow: "Международный туризм · анонс",
    title: "Киргизия · 8–9 дней",
    lead: "Урал — это дом, но горизонт имеет свойство раздвигаться. Киргизия для нас — логичное продолжение: другие масштабы, другая высота, другая вода.",
    forWhom: "Опытным путешественникам, которым мало Урала",
    format: "8–9 дней · по договорённости с партнёрами в Киргизии",
    points: [
      "Что уже понятно: длительность 8–9 дней, горный формат, партнёры на месте",
      "Что уточняется: даты, стоимость, перелёт, состав группы и уровень подготовки",
      "Пока это анонс — мы не продаём то, чего ещё не проверили сами",
    ],
    included: "Программа и логистика собираются под группу вместе с партнёрами.",
    note: "Напишите, если интересно, — вы первыми узнаете, когда появятся даты.",
  },
];

export const Route = createFileRoute("/programmy")({
  head: () => ({
    meta: [
      { title: "Программы — Хрустальный горизонт" },
      {
        name: "description",
        content:
          "Школа альпинизма на Таганае, Солнечная Долина, проект тимбилдинга, социальные походы для детей и анонс Киргизии на 8–9 дней. Статус каждой программы указан отдельно.",
      },
      { property: "og:title", content: "Программы — Хрустальный горизонт" },
      {
        property: "og:description",
        content:
          "Пять программ: как устроены, кому подходят, что входит и что уточняется. Без выдуманных цен и дат.",
      },
      { property: "og:url", content: `${SITE_URL}/programmy` },
      { property: "og:type", content: "website" },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/programmy` }],
  }),
  component: ProgramsPage,
});

function ProgramsStructuredData() {
  const graph = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Программы «Хрустального горизонта»",
    numberOfItems: PROGRAMS.length,
    itemListElement: PROGRAMS.map((program, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Service",
        name: program.title,
        description: program.lead,
        serviceType: program.eyebrow,
        provider: { "@id": `${SITE_URL}/#organization` },
        areaServed: { "@type": "Place", name: "Южный Урал, Республика Башкортостан" },
        url: `${SITE_URL}/programmy#${program.slug}`,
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

function ProgramsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader lang="ru" />

      <main className="flex-1">
        <section className="border-b border-border bg-stone-warm py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <p className="editorial-eyebrow text-turquoise">Программы</p>
            <h1 className="mt-3 max-w-3xl text-4xl leading-[1.05] font-semibold sm:text-6xl">
              Не только походы{" "}
              <span className="italic text-turquoise">на день</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Школа в горах, поездки, проект командной программы и социальные инициативы. Статус каждой программы указан отдельно.
              У каждой программы честно написано, что уже готово, а что ещё
              уточняется — без выдуманных цен и дат.
            </p>
          </div>
        </section>

        <section className="py-14 sm:py-20">
          <div className="mx-auto max-w-5xl space-y-10 px-4 sm:px-8">
            {PROGRAMS.map((program) => (
              <article
                key={program.slug}
                id={program.slug}
                className="scroll-mt-24 border border-border bg-card p-6 sm:p-9"
              >
                <p className="editorial-eyebrow text-turquoise">{program.eyebrow}</p>
                <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">
                  {program.title}
                </h2>
                <p className="mt-4 max-w-3xl text-base leading-relaxed text-foreground/85">
                  {program.lead}
                </p>

                <dl className="mt-6 grid gap-4 border-y border-border py-5 sm:grid-cols-2">
                  <div>
                    <dt className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                      Кому подходит
                    </dt>
                    <dd className="mt-1 text-sm text-foreground/90">{program.forWhom}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                      Формат
                    </dt>
                    <dd className="mt-1 text-sm text-foreground/90">{program.format}</dd>
                  </div>
                </dl>

                <ul className="mt-5 space-y-2.5">
                  {program.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm leading-relaxed text-foreground/90"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-turquoise" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 space-y-3 border-t border-border pt-5 text-sm leading-relaxed">
                  <p className="text-foreground/85">
                    <span className="font-semibold">Что входит: </span>
                    {program.included}
                  </p>
                  <p className="text-muted-foreground">{program.note}</p>
                </div>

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
        </section>

        <section className="border-t border-border bg-stone-warm py-14 sm:py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-8">
            <p className="editorial-eyebrow text-turquoise">Лист ожидания</p>
            <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">
              Киргизия: узнайте первыми
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Даты и стоимость появятся, когда программа будет собрана вместе с
              партнёрами. Если хотите поехать — оставьте заявку: соберём список
              и сообщим до публичного анонса, без рассылок и навязчивых звонков.
            </p>
            <Link
              to="/booking"
              hash="request"
              className="mt-6 inline-flex items-center gap-2 bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-turquoise"
            >
              <span>Встать в лист ожидания</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <p className="mt-3 text-xs text-muted-foreground">
              В комментарии к заявке укажите «Киргизия» — так мы сразу поймём,
              что вас интересует именно эта поездка.
            </p>
          </div>
        </section>
      </main>

      <SiteFooter lang="ru" />
      <ProgramsStructuredData />
    </div>
  );
}
