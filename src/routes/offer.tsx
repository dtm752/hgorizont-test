import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const Route = createFileRoute("/offer")({
  head: () => ({
    meta: [
      { title: "Публичная оферта — Хрустальный горизонт" },
      {
        name: "description",
        content: "Шаблон публичной оферты и правил участия в маршрутах «Хрустальный горизонт».",
      },
      { property: "og:title", content: "Публичная оферта — Хрустальный горизонт" },
      {
        property: "og:description",
        content: "Правовая информация для участников путешествий «Хрустальный горизонт».",
      },
      { property: "og:url", content: "https://dtm752.github.io/hgorisont-test/offer" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://dtm752.github.io/hgorisont-test/assets/og-image.jpg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "https://dtm752.github.io/hgorisont-test/offer" }],
  }),
  component: OfferPage,
});

function OfferPage() {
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
        <p className="editorial-eyebrow mt-6 text-turquoise">Правовая информация</p>
        <h1 className="mt-2 text-4xl font-semibold sm:text-5xl">
          Публичная оферта об оказании услуг
        </h1>

        <div className="mt-8 border-l-2 border-sand bg-sand-soft p-4 text-xs leading-relaxed text-foreground/90">
          Внимание владельцу сайта: перед публикацией коммерческой версии заполните
          реквизиты исполнителя (ФИО / ИП, ИНН, ОГРНИП, адрес) и согласуйте текст с
          юристом в соответствии с требованиями законодательства РФ.
        </div>

        <div className="mt-10 space-y-8 border-t border-border pt-8 text-sm leading-relaxed text-muted-foreground">
          <section>
            <h2 className="text-2xl font-semibold text-foreground">1. Общие положения</h2>
            <p className="mt-2">
              Настоящий документ описывает рамочные условия оказания экскурсионных и
              сопроводительных услуг: однодневные пешие маршруты, многодневные походы и
              сплавы, трансферы и индивидуальные выезды. Конкретные параметры каждого
              выезда (дата, маршрут, стоимость, состав включённых услуг) согласовываются с
              участником до подтверждения участия.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold text-foreground">
              2. Порядок согласования и переноса
            </h2>
            <p className="mt-2">
              Участие подтверждается после согласования условий конкретного маршрута и
              подготовки участника. При неблагоприятных погодных условиях организатор
              вправе предложить перенос даты или изменение маршрута в интересах
              безопасности группы.
            </p>
          </section>
        </div>
      </main>
      <SiteFooter lang="ru" />
    </div>
  );
}