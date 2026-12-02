import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Политика конфиденциальности — Хрустальный горизонт" },
      {
        name: "description",
        content: "Политика конфиденциальности информационного сайта «Хрустальный горизонт».",
      },
      {
        property: "og:title",
        content: "Политика конфиденциальности — Хрустальный горизонт",
      },
      {
        property: "og:description",
        content: "Порядок обработки технических сведений и переходов на внешние ресурсы.",
      },
      { property: "og:url", content: "https://dtm752.github.io/hgorisont-test/privacy" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://dtm752.github.io/hgorisont-test/assets/og-image.jpg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "https://dtm752.github.io/hgorisont-test/privacy" }],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader lang="ru" />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-14 sm:px-8 sm:py-20">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-medium tracking-wider text-turquoise uppercase hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>На главную</span>
        </Link>
        <p className="editorial-eyebrow mt-6 text-turquoise">Документы</p>
        <h1 className="mt-2 text-4xl font-semibold sm:text-5xl">
          Политика конфиденциальности
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Редакция от 30 ноября 2026 года
        </p>

        <div className="mt-10 space-y-8 border-t border-border pt-8 text-sm leading-relaxed text-foreground/90">
          <p className="text-muted-foreground">
            Настоящая страница описывает работу информационного сайта «Хрустальный
            горизонт» (тестовая публикация на GitHub Pages: dtm752.github.io/hgorisont-test/).
          </p>
          <section>
            <h2 className="text-2xl font-semibold">1. Формы и заявки</h2>
            <p className="mt-2 text-muted-foreground">
              На этой версии сайта нет форм регистрации, онлайн-бронирования, оплаты или
              подписки. Сайт не запрашивает имя, номер телефона, адрес электронной почты и
              иные персональные сведения через поля ввода.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold">2. Технические данные</h2>
            <p className="mt-2 text-muted-foreground">
              При посещении сайта инфраструктура хостинга (включая GitHub Pages) может
              автоматически обрабатывать технические сведения (IP-адрес, сведения о
              браузере, время запроса) в соответствии со своими правилами. Владелец сайта
              не получает через сайт доступ к таким данным в виде пользовательской базы.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold">3. Сторонние ресурсы</h2>
            <p className="mt-2 text-muted-foreground">
              На сайте размещены ссылки на внешние страницы организатора (ВКонтакте,
              cryst-horizon.orgs.biz). Для загрузки шрифтов браузер также обращается к
              Google Fonts. При переходе по внешним ссылкам или загрузке ресурсов сторонних
              поставщиков действуют правила соответствующих площадок.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold">4. Обращения к организатору</h2>
            <p className="mt-2 text-muted-foreground">
              Если посетитель самостоятельно связывается с организатором по телефону или в
              мессенджерах, дальнейшее взаимодействие происходит вне сайта.
            </p>
          </section>
          <p className="border-l-2 border-sand bg-sand-soft p-4 text-xs text-foreground/85">
            Важно: это информационная политика для статической версии без форм сбора
            данных и с внешней загрузкой шрифтов. Перед переносом на постоянный хостинг,
            подключением онлайн-бронирования или аналитики документ
            необходимо дополнить полными реквизитами оператора в соответствии с
            законодательством РФ.
          </p>
        </div>
      </main>
      <SiteFooter lang="ru" />
    </div>
  );
}