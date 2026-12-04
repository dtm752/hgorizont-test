import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Compass, Phone, ShieldCheck, Users } from "lucide-react";
import { CONTACTS, OG_IMAGE, SITE_URL } from "@/data/site-data";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const Route = createFileRoute("/o-kompanii")({
  head: () => ({
    meta: [
      {
        title: "О компании «Хрустальный горизонт» — гид-проводник Андрей Иванюта",
      },
      {
        name: "description",
        content:
          "О «Хрустальном горизонте»: лицензия гида-проводника, статус ИП, около 30 лет в горах, 2-й разряд, категории А6, восхождение на пик Ленина (7 134 м). Вместимость группы индивидуальна. Белорецк, Южный Урал.",
      },
      { property: "og:title", content: "О компании «Хрустальный горизонт»" },
      {
        property: "og:description",
        content:
          "Кто мы: лицензированный гид-проводник Андрей Иванюта, ИП, Южный Урал. Без подрядчиков и колл-центра.",
      },
      { property: "og:url", content: `${SITE_URL}/o-kompanii` },
      { property: "og:type", content: "website" },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/o-kompanii` }],
  }),
  component: CompanyPage,
});

function CompanyStructuredData() {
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
        founder: {
          "@type": "Person",
          name: "Андрей Иванюта",
          jobTitle: "Гид-проводник",
          knowsAbout: [
            "Горные походы Южного Урала",
            "Однодневные маршруты: Ялангас, Айгир, Яндык",
            "Летние сплавы по реке Белой",
            "Многодневные программы 2–7 дней",
          ],
        },
      },
      {
        "@type": "Person",
        name: "Андрей Иванюта",
        jobTitle: "Гид-проводник, ИП",
        worksFor: { "@id": `${SITE_URL}/#organization` },
        knowsAbout: [
          "Лицензия гида-проводника (одна из первых в Башкортостане)",
          "Около 30 лет в горах",
          "2-й разряд в альпинизме",
          "Походы категории А6",
          "Восхождение на пик Ленина (7 134 м, Памир) — год уточняется",
          "Вместимость группы — индивидуально (для Ялангаса: стандарт до 11, расширенная до 17)",
        ],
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

function CompanyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader lang="ru" />

      <main className="flex-1">
        <section className="border-b border-border bg-stone-warm py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <p className="editorial-eyebrow text-turquoise">О компании</p>
            <h1 className="mt-3 max-w-3xl text-4xl leading-[1.05] font-semibold sm:text-6xl">
              «Хрустальный Горизонт» —{" "}
              <span className="italic text-turquoise">горы без посредников</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Мы не туристическое агентство и не колл-центр. Маршрут ведёт лично
              Андрей Иванюта — лицензированный гид-проводник, ИП, около 30 лет в
              горах. От первого сообщения до возвращения в Белорецк вы общаетесь
              с ним же, без подрядчиков и менеджеров по продажам.
            </p>
          </div>
        </section>

        <section className="py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="grid gap-8 md:grid-cols-3">
              <article className="border border-border bg-card p-6 sm:p-8">
                <Compass className="h-5 w-5 text-turquoise" />
                <h3 className="mt-4 text-2xl font-semibold">Лицензия гида-проводника</h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground/90">
                  Одна из первых лицензий гида-проводника, выданных в
                  Башкортостане. Маршруты ведёт лично Андрей — не подрядчик со
                  стороны.
                </p>
              </article>
              <article className="border border-border bg-card p-6 sm:p-8">
                <ShieldCheck className="h-5 w-5 text-turquoise" />
                <h3 className="mt-4 text-2xl font-semibold">Работаем как ИП</h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground/90">
                  Официальный статус индивидуального предпринимателя. Условия
                  поездки, оплата и договорённости — в правовом поле, а не «на
                  словах». Реквизиты уточняются при оформлении заявки.
                </p>
              </article>
              <article className="border border-border bg-card p-6 sm:p-8">
                <Users className="h-5 w-5 text-turquoise" />
                <h3 className="mt-4 text-2xl font-semibold">Вместимость — индивидуально</h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground/90">
                  Небольшая группа — честный темп и внимание к каждому. Для Ялангаса
                  есть стандартная (до 11) и расширенная (до 17) конфигурации.
                  Для остальных маршрутов — индивидуально.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="border-t border-border bg-stone-surface py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="editorial-eyebrow text-turquoise">Опыт гида</p>
                <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">
                  Около 30 лет в горах
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
                Альпинизм с юности, 2-й разряд, участие в походах категории А6,
                восхождение на пик Ленина (7 134 м, Памир). Год восхождения
                уточняется — не публикуем не проверенное.
              </p>
            </div>

            <div className="mt-12 grid gap-8 border-t border-border pt-10 md:grid-cols-3">
              <article>
                <h3 className="mt-2 text-xl font-semibold">2-й разряд</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Альпинистский разряд, подтверждающий подготовку к сложным
                  горным маршрутам.
                </p>
              </article>
              <article>
                <h3 className="mt-2 text-xl font-semibold">Походы категории А6</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Сложные многодневные маршруты с ночёвками и самостоятельным
                              прохождением перевалов.
                </p>
              </article>
              <article>
                <h3 className="mt-2 text-xl font-semibold">Пик Ленина 7 134 м</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Восхождение на одну из最高 точек Памира. Год восхождения
                  уточняется.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="editorial-eyebrow text-turquoise">Что это значит для вас</p>
                <h2 className="mt-3 text-3xl font-semibold sm:text-5xl">
                  Честные договорённости, а не маркетинг
                </h2>
                <ul className="mt-6 space-y-4 text-sm leading-relaxed text-foreground/90">
                  <li>
                    <span className="font-semibold">Цена называется после </span>
                    согласования условий конкретного выезда, а не берётся из
                    выдуманного прайса.
                  </li>
                  <li>
                    <span className="font-semibold">Даты и свободные места</span>
                    уточняются лично перед каждым выходом с учётом погоды.
                  </li>
                  <li>
                    <span className="font-semibold">Никакой онлайн-оплаты и </span>
                    сбора персональных данных через сайт — запись по телефону или
                    в VK.
                  </li>
                  <li>
                    <span className="font-semibold">Отзывов и рейтингов </span>
                    пока нет — не придумываем их. Собираем честные после
                    реальных выходов.
                  </li>
                </ul>
              </div>
              <div className="lg:col-span-5 lg:justify-self-end">
                <div className="border border-border bg-card p-6 sm:p-8">
                  <p className="editorial-eyebrow text-turquoise">
                    Связаться с Андреем
                  </p>
                  <div className="mt-5 space-y-3">
                    <a
                      href={CONTACTS.phonePrimaryHref}
                      className="flex items-center justify-between border border-border px-4 py-3 text-sm font-medium hover:border-turquoise"
                    >
                      <span>{CONTACTS.phonePrimary}</span>
                      <Phone className="h-4 w-4" />
                    </a>
                    <a
                      href={CONTACTS.phoneSecondaryHref}
                      className="flex items-center justify-between border border-border px-4 py-3 text-sm font-medium hover:border-turquoise"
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
                      <ArrowLeft className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-border bg-card py-14 sm:py-16">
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
                to="/programmy"
                className="inline-flex items-center justify-center gap-2 border border-border px-6 py-3.5 text-sm font-medium text-foreground hover:border-primary"
              >
                <span>Программы</span>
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
      <CompanyStructuredData />
    </div>
  );
}
