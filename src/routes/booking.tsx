import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { CONTACTS, SITE_URL } from "@/data/site-data";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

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
      { property: "og:url", content: `${SITE_URL}/booking` },
      { property: "og:type", content: "website" },
      { property: "og:image", content: `${SITE_URL}/assets/og-image.jpg` },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/booking` }],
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

        <section className="mt-12 border border-border bg-card p-6 sm:p-8">
          <p className="editorial-eyebrow text-turquoise">Связаться с организатором</p>
          <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">
            Уточнить ближайший выезд
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Позвоните или напишите напрямую. Андрей уточнит возможность участия,
            дату, стоимость, подготовку и условия конкретного маршрута.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href={CONTACTS.phonePrimaryHref}
              className="inline-flex items-center justify-center border border-primary bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-turquoise"
            >
              {CONTACTS.phonePrimary}
            </a>
            <a
              href={CONTACTS.phoneSecondaryHref}
              className="inline-flex items-center justify-center border border-border px-5 py-3 text-sm font-medium text-foreground transition-colors hover:border-primary"
            >
              {CONTACTS.phoneSecondary}
            </a>
            <a
              href={CONTACTS.vkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center border border-border px-5 py-3 text-sm font-medium text-foreground transition-colors hover:border-primary"
            >
              Написать в VK
            </a>
          </div>
        </section>

        <section className="mt-12 border border-border bg-stone-warm p-6 sm:p-8">
          <p className="editorial-eyebrow text-turquoise">Цены и условия</p>
          <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">
            Из чего складывается стоимость
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Цены, показанные в каталоге и программах, — демонстрационные ориентиры,
            а не утверждённый прайс. Фактическая стоимость конкретного выезда зависит
            от сезона, состава группы, трансфера, размещения и набора услуг. Перед
            подтверждением участия организатор согласует итоговую сумму и условия
            оплаты.
          </p>

          <div className="mt-6 grid gap-6 sm:grid-cols-3">
            <div>
              <h3 className="text-xs font-semibold tracking-wider text-turquoise uppercase">
                Влияет на цену
              </h3>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-foreground/90">
                <li>маршрут и число дней;</li>
                <li>сколько человек в группе (до 15);</li>
                <li>трансфер и квадро-заброска;</li>
                <li>проживание и питание;</li>
                <li>аренда снаряжения.</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-semibold tracking-wider text-turquoise uppercase">
                Всегда входит
              </h3>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-foreground/90">
                <li>работа гида-проводника;</li>
                <li>организация маршрута и логистики;</li>
                <li>групповая безопасность: аптечка и связь;</li>
                <li>инструктаж перед выходом.</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                Не входит
              </h3>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">
                <li>дорога до Белорецка;</li>
                <li>личная экипировка;</li>
                <li>страховка (для Таганая обязательна);</li>
                <li>личные покупки и сувениры.</li>
              </ul>
            </div>
          </div>

          <p className="mt-6 border-t border-border pt-5 text-xs leading-relaxed text-muted-foreground">
            Сайт не принимает онлайн-оплату. Конкретная стоимость, включённые
            услуги и условия переноса фиксируются до подтверждения участия и
            действуют для конкретного выезда.
          </p>
        </section>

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
              . На сайте нет веб-форм для отправки заявок и онлайн-оплаты. Чтобы
              согласовать выезд, посетитель самостоятельно звонит или переходит на
              внешнюю страницу ВКонтакте.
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