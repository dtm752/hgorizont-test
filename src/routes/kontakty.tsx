import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, MapPin, Phone } from "lucide-react";
import { CONTACTS, OG_IMAGE, SITE_URL } from "@/data/site-data";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const Route = createFileRoute("/kontakty")({
  head: () => ({
    meta: [
      {
        title: "Контакты «Хрустального горизонта» — Белорецк, Южный Урал",
      },
      {
        name: "description",
        content:
          "Связаться с организатором «Хрустального горизонта»: телефоны, ВКонтакте, адрес в Белорецке. Сайт не принимает онлайн-оплату и не собирает персональные данные через веб-формы.",
      },
      { property: "og:title", content: "Контакты — «Хрустальный горизонт»" },
      {
        property: "og:description",
        content:
          "Телефоны, ВКонтакте Андрея Иванюты и адрес в Белорецке. Только реальные каналы связи.",
      },
      { property: "og:url", content: `${SITE_URL}/kontakty` },
      { property: "og:type", content: "website" },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/kontakty` }],
  }),
  component: ContactsPage,
});

function ContactsStructuredData() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "Хрустальный Горизонт",
        legalName: "Индивидуальный предприниматель Иванюта Андрей",
        url: SITE_URL,
        sameAs: [CONTACTS.vkUrl],
        telephone: CONTACTS.phonePrimary.replace(/\D/g, ""),
        address: {
          "@type": "PostalAddress",
          addressLocality: "Белорецк",
          addressRegion: "Республика Башкортостан",
          addressCountry: "RU",
        },
      },
      {
        "@type": "Person",
        name: "Андрей Иванюта",
        jobTitle: "Гид-проводник, ИП",
        worksFor: { "@id": `${SITE_URL}/#organization` },
        telephone: CONTACTS.phonePrimary.replace(/\D/g, ""),
      },
    ],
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

function ContactsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader lang="ru" />

      <main className="flex-1">
        <section className="border-b border-border bg-stone-warm py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <p className="editorial-eyebrow text-turquoise">Контакты</p>
            <h1 className="mt-3 max-w-3xl text-4xl leading-[1.05] font-semibold sm:text-6xl">
              Напишите или позвоните{" "}
              <span className="italic text-turquoise">прямо Андрею</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Сайт не принимает онлайн-оплату и не собирает персональные данные
              через веб-формы. Все вопросы — даты, стоимость, условия участия,
              подготовка — решаются лично по телефону или в ВКонтакте.
            </p>
          </div>
        </section>

        <section className="py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="grid gap-8 md:grid-cols-3">
              <article className="border border-border bg-card p-6 sm:p-8">
                <Phone className="h-5 w-5 text-turquoise" />
                <h3 className="mt-4 text-2xl font-semibold">Телефоны</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Звонки и сообщения принимает Андрей лично. Лучше звонить днём
                  по местному времени Белорецка (UTC+5).
                </p>
                <div className="mt-4 space-y-2">
                  <a
                    href={CONTACTS.phonePrimaryHref}
                    className="inline-flex items-center gap-2 border border-border px-3 py-2 text-sm font-medium text-foreground hover:border-turquoise"
                  >
                    <Phone className="h-4 w-4" />
                    <span>{CONTACTS.phonePrimary}</span>
                  </a>
                  <a
                    href={CONTACTS.phoneSecondaryHref}
                    className="inline-flex items-center gap-2 border border-border px-3 py-2 text-sm font-medium text-foreground hover:border-turquoise"
                  >
                    <Phone className="h-4 w-4" />
                    <span>{CONTACTS.phoneSecondary}</span>
                  </a>
                </div>
              </article>
              <article className="border border-border bg-card p-6 sm:p-8">
                <MapPin className="h-5 w-5 text-turquoise" />
                <h3 className="mt-4 text-2xl font-semibold">Где мы</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Выезды начинаются в Белорецке. Точное место сбора
                  согласовывается перед каждым выходом с учётом маршрута и
                  состава группы.
                </p>
                <address className="mt-4 text-sm leading-relaxed text-foreground/90">
                  Республика Башкортостан, Южный Урал<br />
                  г. Белорецк
                </address>
              </article>
              <article className="border border-border bg-card p-6 sm:p-8">
                <ArrowLeft className="h-5 w-5 text-turquoise" />
                <h3 className="mt-4 text-2xl font-semibold">ВКонтакте</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Фото маршрутов, анонсы выходов и быстрые ответы на вопросы.
                  Страница ведёт сам Андрей.
                </p>
                <a
                  href={CONTACTS.vkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-turquoise px-4 py-3 text-sm font-medium text-accent-foreground hover:bg-turquoise/90"
                >
                  <span>Открыть сообщество</span>
                  <ArrowLeft className="h-4 w-4" />
                </a>
              </article>
            </div>
          </div>
        </section>

        <section className="border-t border-border bg-stone-surface py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="editorial-eyebrow text-turquoise">Что уточнить перед выездом</p>
                <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">
                  Пять вопросов, которые стоит задать
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
                Мы честно ответим на все — даже если ответ «неизвестно» или
                «требует проверки».
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  q: "Какие даты ближайших выходов?",
                  a: "Даты ставятся под каждую группу и подтверждаются перед выездом с учётом погоды.",
                },
                {
                  q: "Сколько стоит участие?",
                  a: "Стоимость называется после согласования маршрута, группы и сезона — не из выдуманного прайса.",
                },
                {
                  q: "Кто ведёт маршрут?",
                  a: "Лично Андрей Иванюта, лицензированный гид-проводник, без подрядчиков.",
                },
                {
                  q: "Что входит в цену?",
                  a: "Работа гида, организация логистики, групповая безопасность, инструктаж — детали по каждому маршруту.",
                },
                {
                  q: "Что нужно взять с собой?",
                  a: "Список экипировки присылаем после подтверждения участия, под конкретный маршрут.",
                },
                {
                  q: "Как быть с погодой?",
                  a: "При ухудшении условий маршрут переносится или корректируется — условия фиксируются до оплаты.",
                },
              ].map((item, idx) => (
                <article
                  key={idx}
                  className="border border-border bg-card p-6 sm:p-8"
                >
                  <p className="text-sm font-semibold text-turquoise uppercase tracking-wider">
                    {item.q}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/90">
                    {item.a}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-14 sm:py-20">
          <div className="mx-auto max-w-3xl px-4 sm:px-8">
            <h2 className="text-3xl font-semibold sm:text-4xl">Продолжить дальше</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <Link
                to="/marshruty"
                className="inline-flex items-center justify-center gap-2 border border-primary bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-turquoise"
              >
                <span>Все маршруты</span>
                <ArrowLeft className="h-4 w-4" />
              </Link>
              <Link
                to="/o-kompanii"
                className="inline-flex items-center justify-center gap-2 border border-border px-6 py-3.5 text-sm font-medium text-foreground hover:border-primary"
              >
                <span>О компании</span>
                <ArrowLeft className="h-4 w-4" />
              </Link>
              <Link
                to="/booking"
                hash="request"
                className="inline-flex items-center justify-center gap-2 border border-border px-6 py-3.5 text-sm font-medium text-foreground hover:border-primary"
              >
                <span>Собрать заявку</span>
                <ArrowLeft className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter lang="ru" />
      <ContactsStructuredData />
    </div>
  );
}
