import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Compass, Phone, ShieldCheck, Users } from "lucide-react";
import {
  CONTACTS,
  DAY_ROUTES,
  FAQ_RU,
  MULTIDAY_TRIPS_RU,
  OG_IMAGE,
} from "@/data/site-data";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PhotoGallery } from "@/components/PhotoGallery";
import { FaqSection } from "@/components/FaqSection";
import { FormatComparison } from "@/components/FormatComparison";
import { Picture } from "@/components/Picture";
import { StructuredData } from "@/components/StructuredData";
import { TrustSection } from "@/components/TrustSection";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Хрустальный Горизонт — путешествия по Южному Уралу" },
      {
        name: "description",
        content:
          "Горы. Реки. Люди. Однодневные походы из Белорецка: Ялангас, Айгир, Яндык, летние сплавы по реке Белой и многодневные маршруты. Открывай Южный Урал. Открывай больше.",
      },
      { property: "og:title", content: "Хрустальный Горизонт — Горы. Реки. Люди." },
      {
        property: "og:description",
        content:
          "Открывай Южный Урал. Открывай больше. Пешие маршруты, сплавы по Белой и многодневные путешествия из Белорецка.",
      },
      { property: "og:url", content: "https://dtm752.github.io/hgorisont-test/" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:site_name", content: "Хрустальный Горизонт" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: "https://dtm752.github.io/hgorisont-test/" }],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-card focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-foreground"
      >
        Перейти к содержанию
      </a>

      <SiteHeader lang="ru" />

      <main id="main" className="flex-1">
        {/* Hero */}
        <section className="relative flex min-h-[640px] items-end overflow-hidden bg-graphite-deep text-graphite-foreground sm:min-h-[760px]">
          <Picture
            name="hero-ridge-light"
            alt="Путешественники на открытом горном хребте Южного Урала"
            className="absolute inset-0 h-full w-full object-cover object-center"
            sizes="100vw"
            loading="eager"
            fetchPriority="high"
          />
          <div className="hero-scrim absolute inset-0" />

          <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-14 sm:px-8 sm:py-20">
            <p className="editorial-eyebrow text-turquoise-soft">
              Горы. Реки. Люди.
            </p>
            <h1 className="mt-3 max-w-4xl text-5xl leading-[0.98] font-semibold tracking-tight sm:text-7xl lg:text-[5.25rem]">
              Открывай Южный Урал.{" "}
              <span className="italic text-sand">Открывай больше.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-graphite-foreground/92 sm:text-lg">
              Пешие маршруты, летние сплавы по реке Белой и многодневные путешествия из
              Белорецка — туда, где привычный горизонт становится шире.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4 sm:gap-6">
              <a
                href="#routes"
                className="inline-flex items-center gap-3 bg-turquoise px-6 py-3.5 text-sm font-medium tracking-wide text-accent-foreground transition-colors hover:bg-turquoise/90"
              >
                <span>Исследовать маршруты</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="#contacts"
                className="inline-flex items-center gap-2 border border-graphite-foreground/40 px-6 py-3.5 text-sm font-medium tracking-wide text-graphite-foreground transition-colors hover:bg-graphite-foreground/10"
              >
                <span>Уточнить ближайший выезд</span>
              </a>
            </div>

            <div className="mt-12 flex items-center gap-4 text-[11px] font-medium tracking-[0.2em] text-graphite-foreground/90 uppercase">
              <span>Белорецк</span>
              <span className="h-px w-10 bg-turquoise-soft/70" />
              <span>Южный Урал · Башкортостан</span>
            </div>
          </div>
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-turquoise via-sand to-transparent opacity-80"
            aria-hidden="true"
          />
        </section>

        {/* Featured program: parents & teens */}
        <section className="border-b border-border bg-graphite text-graphite-foreground">
          <div className="mx-auto grid max-w-7xl gap-6 px-4 py-10 sm:px-8 sm:py-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <p className="editorial-eyebrow text-sand">
                Программа сезона · совместно с психологом
              </p>
              <h2 className="mt-2 text-3xl leading-tight font-semibold sm:text-4xl">
                Родители и подростки:{" "}
                <span className="italic text-turquoise-soft">поход, в котором можно поговорить</span>
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-graphite-foreground/85 sm:text-base">
                Дома разговор заканчивается дверью в комнату. В горах дверь
                закрыть некуда: вы идёте рядом несколько часов. Гид ведёт тропу,
                психолог помогает разговору — так, чтобы он не стал очередной
                ссорой.
              </p>
            </div>
            <div className="lg:col-span-4 lg:justify-self-end">
              <Link
                to="/podrostki"
                className="inline-flex items-center gap-2 bg-turquoise px-6 py-3.5 text-sm font-medium text-accent-foreground transition-colors hover:bg-turquoise/90"
              >
                <span>Узнать про программу</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Editorial Intro */}
        <section className="border-b border-border bg-card">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-8 sm:py-24 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="editorial-eyebrow text-turquoise">Хрустальный горизонт</p>
            </div>
            <div className="lg:col-span-8">
              <h2 className="text-3xl leading-tight font-semibold sm:text-5xl">
                Не просто добраться до вершины.{" "}
                <span className="italic text-turquoise">Почувствовать место.</span>
              </h2>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                Мы открываем Южный Урал через горные тропы, открытые хребты и спокойную
                воду уральских рек. Здесь важны не только виды, но и сам путь, команда и
                внимание к каждому участнику — будь то семейная прогулка, поход выходного
                дня или многодневный выезд.
              </p>
            </div>
          </div>
        </section>

        {/* Trust */}
        <TrustSection />

        {/* Day Routes */}
        <section id="routes" className="bg-stone-surface py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="editorial-eyebrow text-turquoise">Однодневные маршруты</p>
                <h2 className="mt-2 text-4xl font-semibold sm:text-5xl">
                  Ялангас, Айгир, Яндык
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
                Выходы из Белорецка круглый год. Даты, стоимость и условия участия
                уточняются перед каждым выездом с учётом погоды и состава группы.
              </p>
              <Link
                to="/marshruty"
                className="inline-flex shrink-0 items-center gap-2 border border-border px-5 py-3 text-xs font-semibold tracking-wider text-foreground uppercase transition-colors hover:border-primary"
              >
                <span>Авторские маршруты</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-12">
              {DAY_ROUTES.map((route, idx) => (
                <article
                  key={route.slug}
                  className={`group flex flex-col border border-border bg-card ${
                    idx === 0
                      ? "lg:col-span-5"
                      : idx === 1
                        ? "lg:col-span-7 lg:grid lg:grid-cols-12"
                        : "lg:col-span-12 lg:grid lg:grid-cols-12"
                  }`}
                >
                  <Link
                    to={route.slug}
                    className={`relative block overflow-hidden bg-graphite ${
                      idx === 0
                        ? "h-72 sm:h-80"
                        : idx === 1
                          ? "h-64 lg:col-span-6 lg:h-full"
                          : "h-64 lg:col-span-5 lg:h-72"
                    }`}
                  >
                    <Picture
                      name={route.imageName}
                      alt={route.imageAltRu}
                      sizes="(min-width: 1024px) 45vw, 100vw"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute bottom-3 left-4 bg-graphite-deep/80 px-2.5 py-1 text-[10px] font-medium tracking-[0.18em] text-graphite-foreground uppercase">
                      {route.indexLabel}
                    </span>
                  </Link>

                  <div
                    className={`flex flex-1 flex-col justify-between p-6 sm:p-7 ${
                      idx === 1 ? "lg:col-span-6" : idx === 2 ? "lg:col-span-7" : ""
                    }`}
                  >
                    <div>
                      <p className="editorial-eyebrow text-turquoise">
                        {route.tagRu} · {route.elevationRu}
                      </p>
                      <h3 className="mt-2 text-3xl font-semibold text-foreground">
                        {route.titleRu}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                        {route.summaryRu}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
                      <Link
                        to={route.slug}
                        className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-primary uppercase hover:text-turquoise"
                      >
                        <span>О маршруте</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                      <a
                        href="#contacts"
                        className="text-xs font-medium text-muted-foreground underline underline-offset-4 hover:text-foreground"
                      >
                        Узнать о выезде
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Belaya River Rafting */}
        <section
          id="river"
          className="grid bg-graphite text-graphite-foreground lg:grid-cols-12"
        >
          <div className="relative min-h-[320px] lg:col-span-6 lg:min-h-[540px]">
            <Picture
              name="rafting"
              alt="Летний сплав по реке Белой вдоль уральских скал"
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-center px-4 py-14 sm:px-10 lg:col-span-6 lg:px-16">
            <p className="editorial-eyebrow text-sand">
              Река Белая · летний сезон (май — август)
            </p>
            <h2 className="mt-3 text-4xl leading-[1.04] font-semibold sm:text-6xl">
              Увидеть Урал <span className="italic text-turquoise-soft">с воды.</span>
            </h2>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-graphite-foreground/85">
              Летом отправляемся на сплавы по Белой — от знакомого однодневного участка от
              Арского камня до Азапкиной поляны до многодневных переходов по следам
              легендарного Всесоюзного маршрута № 59. Также проводим водные маршруты по
              рекам Инзер, Зилим, Ай и Агидель от 1 до 4 дней.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#contacts"
                className="inline-flex items-center gap-3 border border-sand/60 px-6 py-3.5 text-sm font-medium text-graphite-foreground transition-colors hover:bg-sand/15"
              >
                <span>Обсудить сплав</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>

        {/* Multi-day Trips */}
        <section id="multiday" className="border-b border-border bg-stone-warm py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="editorial-eyebrow text-turquoise">Многодневные путешествия</p>
                <h2 className="mt-2 text-4xl font-semibold sm:text-5xl">
                  Когда одного дня мало
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
                Собираем программу под ваш состав и темп: база в Белорецке, трансфер,
                сопровождение инструктора и продуманный ритм каждого дня.
              </p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {MULTIDAY_TRIPS_RU.map((trip) => (
                <article
                  key={trip.title}
                  className="flex flex-col justify-between border border-border bg-card p-6"
                >
                  <div>
                    <span className="inline-block border border-sand bg-sand-soft px-2.5 py-1 text-[11px] font-semibold tracking-wider text-foreground uppercase">
                      {trip.duration}
                    </span>
                    <h3 className="mt-4 text-2xl font-semibold text-foreground">
                      {trip.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {trip.description}
                    </p>
                  </div>
                  <a
                    href="#contacts"
                    className="mt-6 inline-flex items-center gap-2 border-t border-border pt-4 text-xs font-semibold tracking-wider text-primary uppercase hover:text-turquoise"
                  >
                    <span>Запросить программу</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Travel formats */}
        <FormatComparison />

        {/* All directions teaser */}
        <section className="border-b border-border bg-card py-12 sm:py-16">
          <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div>
              <p className="editorial-eyebrow text-turquoise">Не только маршруты</p>
              <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">
                Киргизия, Таганай, походы с психологом
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                Девять направлений — от однодневного выхода на Ялангас до
                международной программы на 8–9 дней. У каждого честно указано,
                кому оно подходит и в каком оно состоянии.
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-3">
              <Link
                to="/napravleniya"
                className="inline-flex items-center justify-center gap-2 border border-primary bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground transition-colors hover:border-turquoise hover:bg-turquoise"
              >
                <span>Все проекты</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                to="/zima"
                className="inline-flex items-center justify-center gap-2 border border-border px-6 py-3.5 text-sm font-medium text-foreground transition-colors hover:border-primary"
              >
                <span>Зимние выходы</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Guide & Team */}
        <section id="guide" className="border-b border-border bg-card py-16 sm:py-24">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="overflow-hidden border border-border bg-stone-surface">
                <Picture
                  name="guide-andrey"
                  alt="Андрей Иванюта на горном маршруте Южного Урала"
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="aspect-[4/5] w-full object-cover object-top"
                />
              </div>
            </div>
            <div className="lg:col-span-7 lg:pl-6">
              <p className="editorial-eyebrow text-turquoise">Гид и команда</p>
              <h2 className="mt-2 text-4xl font-semibold sm:text-5xl">
                Андрей Иванюта и команда инструкторов
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
                Маршруты «Хрустального горизонта» сопровождают опытные инструкторы,
                которые знают уральские тропы и реки по личному опыту. С вами общается не
                сторонний колл-центр, а сам организатор — от первого сообщения и подбора
                маршрута до возвращения в Белорецк.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Мы заранее решаем организационные детали: трансфер, размещение и
                наполнение программы. По запросу дополняем маршрут гастрономическими
                акцентами, вечером у костра или башкирской баней с травами.
              </p>
              <Link
                to="/guide"
                className="mt-5 inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-primary uppercase hover:text-turquoise"
              >
                <span>Подробнее об Андрее</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={CONTACTS.vkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-turquoise"
                >
                  <span>Написать Андрею в VK</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={CONTACTS.phonePrimaryHref}
                  className="inline-flex items-center gap-2 border border-border px-5 py-3 text-sm font-medium text-foreground hover:border-primary"
                >
                  <Phone className="h-4 w-4 text-turquoise" />
                  <span>{CONTACTS.phonePrimary}</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Responsible Organization & Safety */}
        <section id="approach" className="bg-background py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="editorial-eyebrow text-turquoise">
                  Ответственная организация
                </p>
                <h2 className="mt-2 text-4xl font-semibold sm:text-5xl">
                  Важен каждый шаг
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
                Хорошее путешествие начинается задолго до выхода на тропу — с подготовки,
                ясных договорённостей и внимания к людям.
              </p>
            </div>

            <div className="mt-12 grid gap-8 border-t border-border pt-10 md:grid-cols-3">
              <article>
                <Compass className="h-5 w-5 text-turquoise" />
                <h3 className="mt-4 text-2xl font-semibold">Подготовка маршрута</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Оцениваем состояние тропы, уровень воды и прогноз погоды перед выездом.
                  Каждый маршрут имеет понятный почасовой ритм и запасной план при
                  ухудшении условий.
                </p>
              </article>
              <article>
                <Users className="h-5 w-5 text-turquoise" />
                <h3 className="mt-4 text-2xl font-semibold">Внимание к группе</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Следим за темпом движения и самочувствием участников, чтобы никто не
                  оставался один на тропе или на воде. Подбираем маршруты для семей,
                  новичков и опытных туристов.
                </p>
              </article>
              <article>
                <ShieldCheck className="h-5 w-5 text-turquoise" />
                <h3 className="mt-4 text-2xl font-semibold">Понятные условия заранее</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  До подтверждения участия открыто обсуждаем нагрузку, список экипировки,
                  трансфер, стоимость и порядок переноса при непогоде.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Real Photo Gallery */}
        <section id="gallery" className="border-t border-border bg-stone-surface py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="editorial-eyebrow text-turquoise">Южный Урал в кадрах</p>
                <h2 className="mt-2 text-4xl font-semibold sm:text-5xl">Места и моменты</h2>
              </div>
              <p className="max-w-md text-sm text-muted-foreground">
                Хребты, скалы и реки Башкортостана. Нажмите на фотографию, чтобы открыть её
                в полном размере.
              </p>
            </div>

            <PhotoGallery lang="ru" />
            <p className="mt-5 text-xs text-muted-foreground">
              В галерее использованы локальные фотографии природных мест Южного Урала из
              архива проекта. Сторонние отзывы и вымышленные фотоотчёты не публикуются.
            </p>
          </div>
        </section>

        {/* FAQ */}
        <FaqSection
          eyebrow="Частые вопросы"
          heading="Перед выходом на маршрут"
          note="Ответы на основные организационные вопросы. Если нужно обсудить детали — напишите или позвоните напрямую."
          items={FAQ_RU}
        />

        {/* Contacts & Booking CTA */}
        <section id="contacts" className="bg-graphite text-graphite-foreground py-16 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="editorial-eyebrow text-sand">Начнём с разговора</p>
              <h2 className="mt-3 text-4xl leading-tight font-semibold sm:text-6xl">
                Куда отправимся в следующий раз?
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-graphite-foreground/80">
                Напишите или позвоните организатору, чтобы узнать ближайшие даты выездов,
                свободные места, стоимость и условия участия под ваш формат.
              </p>
            </div>

            <div className="border-t border-graphite-foreground/20 pt-8 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
              <p className="editorial-eyebrow text-turquoise-soft">
                Связаться с организатором
              </p>
              <div className="mt-5 space-y-3">
                <a
                  href={CONTACTS.phonePrimaryHref}
                  className="flex items-center justify-between border border-graphite-foreground/25 px-4 py-3 text-sm font-medium hover:border-turquoise-soft hover:text-turquoise-soft"
                >
                  <span>{CONTACTS.phonePrimary}</span>
                  <Phone className="h-4 w-4" />
                </a>
                <a
                  href={CONTACTS.phoneSecondaryHref}
                  className="flex items-center justify-between border border-graphite-foreground/25 px-4 py-3 text-sm font-medium hover:border-turquoise-soft hover:text-turquoise-soft"
                >
                  <span>{CONTACTS.phoneSecondary}</span>
                  <Phone className="h-4 w-4" />
                </a>
                <a
                  href={CONTACTS.vkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between bg-turquoise px-4 py-3 text-sm font-medium text-accent-foreground hover:bg-turquoise/90"
                >
                  <span>ВКонтакте · Андрей Иванюта</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
              <Link
                to="/booking"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 border border-sand/70 bg-sand px-5 py-3.5 text-sm font-semibold text-foreground transition-colors hover:bg-sand/85"
              >
                <span>Собрать заявку за минуту</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                to="/booking"
                className="mt-4 inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-sand uppercase hover:text-graphite-foreground"
              >
                <span>Как проходит запись</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <StructuredData />
      <SiteFooter lang="ru" />
    </div>
  );
}
