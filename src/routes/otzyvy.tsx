import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Quote, ShieldCheck, Users } from "lucide-react";
import { CONTACTS, OG_IMAGE, SITE_URL } from "@/data/site-data";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const Route = createFileRoute("/otzyvy")({
  head: () => ({
    meta: [
      {
        title: "Отзывы и доверие — «Хрустальный горизонт», Белорецк",
      },
      {
        name: "description",
        content:
          "Отзывы о походах «Хрустального горизонта» пока не публикуются — мы не придумываем их. О чём честно говорим: лицензия гида, ИП, вместимость группы индивидуальна, опыт Андрея Иванюты и восхождение на пик Ленина (7 134 м).",
      },
      { property: "og:title", content: "Отзывы — «Хрустальный горизонт»" },
      {
        property: "og:description",
        content:
          "Пока нет опубликованных отзывов: мы не выдумываем их. Что можно проверить уже сейчас — лицензия, опыт, статус ИП.",
      },
      { property: "og:url", content: `${SITE_URL}/otzyvy` },
      { property: "og:type", content: "website" },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/otzyvy` }],
  }),
  component: ReviewsPage,
});

function ReviewsStructuredData() {
  const graph = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Отзывы — «Хрустальный горизонт»",
    url: `${SITE_URL}/otzyvy`,
    description:
      "Пока нет опубликованных отзывов: мы не выдумываем их. Что можно проверить уже сейчас — лицензия, опыт, статус ИП.",
    publisher: {
      "@type": "Organization",
      name: "Хрустальный Горизонт",
      url: SITE_URL,
    },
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

function ReviewsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader lang="ru" />

      <main className="flex-1">
        <section className="border-b border-border bg-stone-warm py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <p className="editorial-eyebrow text-turquoise">Отзывы</p>
            <h1 className="mt-3 max-w-3xl text-4xl leading-[1.05] font-semibold sm:text-6xl">
              Отзывов пока нет —{" "}
              <span className="italic text-turquoise">и это нормально</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Мы не публикуем выдуманные отзывы, рейтинги и звезды. Если вы были
              в походе с «Хрустальным горизонтом», напишите Андрей в VK или
              позвоните — ваш отзыв появится здесь только после того, как вы
              сами его отправите.
            </p>
          </div>
        </section>

        <section className="py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="grid gap-8 md:grid-cols-3">
              <article className="border border-border bg-card p-6 sm:p-8">
                <Quote className="h-5 w-5 text-turquoise" />
                <h3 className="mt-4 text-2xl font-semibold">Почему отзывов нет</h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground/90">
                  Каждый выдуманный отзыв — это ложь клиенту. Мы предпочитаем
                  начать с пустого листа и собрать настоящие отзывы после
                  реальных выходов, чем создать иллюзорное доверие.
                </p>
              </article>
              <article className="border border-border bg-card p-6 sm:p-8">
                <ShieldCheck className="h-5 w-5 text-turquoise" />
                <h3 className="mt-4 text-2xl font-semibold">Что можно проверить уже сейчас</h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground/90">
                  Лицензия гида-проводника (одна из первых в Башкортостане),
                  статус ИП, около 30 лет в горах, 2-й разряд, походы категории
                  А6, восхождение на пик Ленина (7 134 м).
                </p>
              </article>
              <article className="border border-border bg-card p-6 sm:p-8">
                <Users className="h-5 w-5 text-turquoise" />
                <h3 className="mt-4 text-2xl font-semibold">Вместимость группы — индивидуально</h3>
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
                <p className="editorial-eyebrow text-turquoise">Оставить отзыв</p>
                <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">
                  Напишите после похода
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
                Расскажите, что понравилось, а что можно улучшить. Мы не Editing
                ваших слов — публикуем как есть, с вашего разрешения.
              </p>
            </div>

            <div className="mt-12 grid gap-8 border-t border-border pt-10 md:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="editorial-eyebrow text-turquoise">
                  Что можно описать в отзыве
                </p>
                <ul className="mt-6 space-y-4 text-sm leading-relaxed text-foreground/90">
                  <li>
                    <span className="font-semibold">Маршрут и дата </span> — куда
                    ездили и когда.
                  </li>
                  <li>
                    <span className="font-semibold">Впечатления </span> — что
                    запомнилось на тропе и на воде.
                  </li>
                  <li>
                    <span className="font-semibold">Организация </span> — трансфер,
                    питание, инструктаж, темп группы.
                  </li>
                  <li>
                    <span className="font-semibold">Гид </span> — как Андрей вёл
                    маршрут и общался с группой.
                  </li>
                </ul>
              </div>
              <div className="lg:col-span-5 lg:justify-self-end">
                <div className="border border-border bg-card p-6 sm:p-8">
                  <p className="editorial-eyebrow text-turquoise">
                    Куда написать
                  </p>
                  <div className="mt-5 space-y-3">
                    <a
                      href={CONTACTS.vkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between bg-turquoise px-4 py-3 text-sm font-medium text-accent-foreground hover:bg-turquoise/90"
                    >
                      <span>ВКонтакте · Андрей Иванюта</span>
                      <ArrowLeft className="h-4 w-4" />
                    </a>
                    <a
                      href={CONTACTS.phonePrimaryHref}
                      className="flex items-center justify-between border border-border px-4 py-3 text-sm font-medium hover:border-turquoise"
                    >
                      <span>{CONTACTS.phonePrimary}</span>
                      <Quote className="h-4 w-4" />
                    </a>
                    <a
                      href={CONTACTS.phoneSecondaryHref}
                      className="flex items-center justify-between border border-border px-4 py-3 text-sm font-medium hover:border-turquoise"
                    >
                      <span>{CONTACTS.phoneSecondary}</span>
                      <Quote className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>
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
      <ReviewsStructuredData />
    </div>
  );
}
