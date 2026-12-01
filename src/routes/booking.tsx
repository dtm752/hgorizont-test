import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { CONTACTS } from "@/data/site-data";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { RequestBuilder } from "@/components/RequestBuilder";

export const Route = createFileRoute("/booking")({
  head: () => ({
    meta: [
      { title: "Как проходит запись — Хрустальный горизонт" },
      {
        name: "description",
        content:
          "Порядок записи на пешие маршруты и сплавы по Южному Уралу: согласование даты, подготовки, экипировки и условий участия.",
      },
      { property: "og:title", content: "Как проходит запись — Хрустальный горизонт" },
      {
        property: "og:description",
        content: "Информация для участников путешествий «Хрустальный горизонт».",
      },
      { property: "og:url", content: "https://khrustalny-gorizont.ru/booking" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://khrustalny-gorizont.ru/assets/og-image.jpg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "https://khrustalny-gorizont.ru/booking" }],
  }),
  component: BookingPage,
});

function BookingPage() {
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
        <p className="editorial-eyebrow mt-6 text-turquoise">Перед путешествием</p>
        <h1 className="mt-2 text-4xl font-semibold sm:text-5xl">Как проходит запись</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Информация для участников путешествий «Хрустальный горизонт»
        </p>

        <RequestBuilder />

        <div className="mt-10 space-y-8 border-t border-border pt-8 text-sm leading-relaxed text-foreground/90">
          <section>
            <h2 className="text-2xl font-semibold">1. Уточните ближайший выезд</h2>
            <p className="mt-2 text-muted-foreground">
              До подтверждения участия организатор сообщает дату, маршрут,
              продолжительность, место и время встречи, стоимость, включённые услуги и
              требования к участникам.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold">2. Обсудите подготовку</h2>
            <p className="mt-2 text-muted-foreground">
              Заранее уточните физическую нагрузку, протяжённость пешей части,
              особенности рельефа, экипировку, питание, трансфер и возможные ограничения
              по погоде.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold">3. Подтвердите участие</h2>
            <p className="mt-2 text-muted-foreground">
              Место считается подтверждённым только после того, как организатор согласовал
              с вами условия конкретного выезда и отдельно сообщил порядок оплаты, если
              она предусмотрена.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold">4. Изменения и отмена</h2>
            <p className="mt-2 text-muted-foreground">
              Погодные и иные условия могут повлиять на маршрут или время выхода.
              Возможность переноса, отмены и возврата оплаты согласовывается до оплаты и
              сообщается участнику для каждого конкретного путешествия.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold">5. Связь с организатором</h2>
            <p className="mt-2 text-muted-foreground">
              Для уточнения деталей можно связаться напрямую по телефонам{" "}
              <a href={CONTACTS.phonePrimaryHref} className="underline">
                {CONTACTS.phonePrimary}
              </a>
              ,{" "}
              <a href={CONTACTS.phoneSecondaryHref} className="underline">
                {CONTACTS.phoneSecondary}
              </a>{" "}
              или через{" "}
              <a
                href={CONTACTS.vkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                ВКонтакте
              </a>
              . Сайт не принимает онлайн-оплату и не собирает персональные данные через
              веб-формы: конструктор заявки выше работает прямо в браузере и передаёт текст
              только в тот мессенджер, который вы откроете сами.
            </p>
          </section>
          <p className="border-l-2 border-sand bg-sand-soft p-4 text-xs text-foreground/85">
            Эта страница описывает общий порядок взаимодействия и не заменяет договор или
            публичную оферту. Конкретные условия поездки доводятся до участника до
            подтверждения бронирования.
          </p>
        </div>
      </main>
      <SiteFooter lang="ru" />
    </div>
  );
}