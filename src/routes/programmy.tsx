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
  price: string;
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
    format: "2 дня · группа до 15 человек",
    price: "от 18 900 ₽ / участник",
    points: [
      "Снаряжение: что действительно нужно, что можно арендовать, что опасно брать в горы",
      "Движение по рельефу: подъём по крутому склону, спуск по курумнику, страховка на простых участках",
      "Погода и тайминг: как читать прогноз и когда разворачиваться",
      "Лагерь: палатка на неровном месте, вода, еда, вечерний разбор дня",
    ],
    included: "Работа инструктора, учебный план, групповое снаряжение и аптечка.",
    note: "Демонстрационный сценарий учебного выезда. Даты и состав учебного снаряжения в реальном запуске подтверждаются под сезон и группу. При штормовом прогнозе выход переносится.",
  },
  {
    slug: "solnechnaya-dolina",
    eyebrow: "Поездки",
    title: "Солнечная Долина",
    lead: "Не каждая поездка должна проверять на прочность. Иногда нужно уехать туда, где небо шире, и провести день в неспешном движении по холмам.",
    forWhom: "Семьям с детьми и небольшим компаниям на выходные",
    format: "1–2 дня · группа до 15 человек",
    price: "от 7 900 ₽ / участник",
    points: [
      "Прогулка по окрестностям и подъём на смотровые точки",
      "Озёра и виды на Тургояк — без гонки и без грязи по колено",
      "В двухдневном варианте — вечерний выход, ночёвка и утренняя прогулка",
      "Обед на выезде по договорённости",
    ],
    included: "Сопровождение и организация логистики на месте.",
    note: "Демонстрационная программа спокойного отдыха: прогулка, видовые точки и обед. В двухдневном варианте добавляются размещение и утренняя прогулка; состав пакета зависит от выбранного уровня размещения.",
  },
  {
    slug: "teambuilding",
    eyebrow: "Корпоративные путешествия",
    title: "«Горизонт команды»",
    lead: "Командный выезд, в котором природный маршрут становится общей задачей: ориентирование, распределение ролей, совместные решения и вечерний разбор опыта. В демонстрационном сценарии психологическое сопровождение не включено.",
    forWhom: "Рабочим командам, небольшим компаниям и руководителям групп",
    format: "1–2 дня · группа до 15 человек",
    price: "от 9 900 ₽ / участник",
    points: [
      "Подготовка до выхода: разговор или анкета о роли в команде",
      "На маршруте: упражнения на договорённость, а не на скорость",
      "Завершение: круг, где каждый говорит, что забирает домой",
      "Ведущий маршрута помогает команде пройти задания и обсудить общий результат",
    ],
    included: "Организация маршрута, сопровождение гида, командные задания, общий разбор и базовое питание на маршруте.",
    note: "Демонстрационный сценарий без психологических или терапевтических услуг. Дополнительный специалист может быть включён только после отдельного согласования его квалификации и роли.",
  },
  {
    slug: "social",
    eyebrow: "Социальный туризм",
    title: "Походы для детей",
    lead: "Для ребёнка из Белорецка гора в тридцати километрах от дома может быть дальше, чем для туриста из Москвы. Мы возим детей туда, куда их обычно не возят.",
    forWhom: "Фондам, школам, администрациям и бизнесу, который хочет поддержать конкретный выезд",
    format: "1 день · группа до 15 человек",
    price: "по партнёрской модели",
    points: [
      "Тот же лицензированный гид, что и в коммерческих группах — никакой «упрощённой» безопасности",
      "Маршрут, снаряжение, питание, инструктор и аптечка",
      "Партнёр собирает группу, мы отвечаем за горы",
    ],
    included: "Программа выезда, инструктор, групповое снаряжение.",
    note: "Демонстрационный социальный формат: поездка может финансироваться партнёром, фондом или корпоративным спонсором; участие и условия согласуются с организаторами и принимающей стороной.",
  },
  {
    slug: "kyrgyzstan",
    eyebrow: "Международный туризм · анонс",
    title: "Киргизия · 8–9 дней",
    lead: "Урал — это дом, но горизонт имеет свойство раздвигаться. Киргизия для нас — логичное продолжение: другие масштабы, другая высота, другая вода.",
    forWhom: "Опытным путешественникам, которым мало Урала",
    format: "8–9 дней · группа до 12 человек",
    price: "от 94 900 ₽ / участник · без перелёта",
    points: [
      "День 1 — прибытие в Бишкек, встреча группы и размещение",
      "День 2 — акклиматизационный выход в ущелье Ала-Арча, знакомство с горным ритмом",
      "День 3 — переезд к Иссык-Кулю и Караколу с остановками на южном берегу озера",
      "День 4 — треккинг в ущелье Джеты-Огуз, панорамы Тянь-Шаня и вечер в гостевом доме",
      "День 5 — основной горный переход по выбранной тропе с местным сопровождением",
      "День 6 — резервный день на погоду или дополнительный радиальный выход",
      "День 7 — возвращение к Иссык-Кулю, отдых и знакомство с регионом",
      "День 8 — переезд в Бишкек, свободное время и завершающий ужин",
      "День 9 — резерв на логистику и вылет домой",
    ],
    included: "Координация группы, местные трансферы по маршруту, сопровождение на горных этапах и размещение в гостевых домах. Конкретный состав пакета зависит от выбранного маршрута.",
    note: "Демонстрационная оценка без международного перелёта и личной страховки. Питание, уровень размещения и точный маршрут фиксируются в программе конкретного заезда.",
  },
];

export const Route = createFileRoute("/programmy")({
  head: () => ({
    meta: [
      { title: "Программы — Хрустальный горизонт" },
      {
        name: "description",
        content:
          "Обучающие горные выезды, семейные поездки, корпоративные программы, социальные походы и путешествия в Кыргызстан. Демонстрационные сценарии и ориентировочные цены.",
      },
      { property: "og:title", content: "Программы — Хрустальный горизонт" },
      {
        property: "og:description",
        content:
          "Пять форматов путешествий: программа, состав пакета и ориентировочная стоимость для демонстрации проекта.",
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
              Обучающие горные выезды, семейные путешествия, корпоративные программы,
              социальные маршруты и экспедиции. Ниже — демонстрационные сценарии
              и ориентировочная стоимость, чтобы показать продуктовую линейку компании.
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

                <dl className="mt-6 grid gap-4 border-y border-border py-5 sm:grid-cols-3">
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
                  <div>
                    <dt className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                      Ориентировочная стоимость
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-foreground">{program.price}</dd>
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
                  <span>Обсудить программу</span>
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
              Соберём путешествие в Кыргызстан
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              В демонстрационной версии показана ориентировочная программа на 8–9 дней.
              Обсудим сезон, маршрут, подготовку, местную логистику и варианты перелёта.
            </p>
            <Link
              to="/booking"
              hash="request"
              className="mt-6 inline-flex items-center gap-2 bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-turquoise"
            >
              <span>Обсудить экспедицию</span>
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
