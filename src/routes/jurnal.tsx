import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Calendar, MapPin, Users, Mountain, Zap, Shield } from "lucide-react";
import { CONTACTS, SITE_URL } from "@/data/site-data";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const Route = createFileRoute("/jurnal")({
  head: () => ({
    meta: [
      { title: "Журнал — Хрустальный горизонт" },
      {
        name: "description",
        content:
          "Заметки о маршрутах, безопасности, снаряжении и жизни на Южном Урале. Опыт гида-проводника Андрея Иванюты — пешие маршруты, сплавы, многодневные программы.",
      },
      { property: "og:title", content: "Журнал — Хрустальный горизонт" },
      {
        property: "og:description",
        content: "Заметки о маршрутах, безопасности, снаряжении и жизни на Южном Урале.",
      },
      { property: "og:url", content: `${SITE_URL}/jurnal` },
      { property: "og:type", content: "website" },
      { property: "og:image", content: `${SITE_URL}/assets/og-image.jpg` },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/jurnal` }],
  }),
  component: JurnalPage,
});

function JurnalPage() {
  const posts = [
    {
      slug: "podgotovka-k-pervomu-vyezdu",
      title: "Подготовка к первому выезду: что взять, чего не бояться",
      date: "2026-11-20",
      category: "Для новичков",
      excerpt:
        "Первый поход в горы — не про экипировку за 100 тысяч, а про комфортные ботинки, слои и умение пользоваться термосом. Чек-лист для тех, кто едет с нами впервые.",
      readTime: "5 мин",
    },
    {
      slug: "pogoda-i-trupa-kak-my-prinyimaem-reshenie",
      title: "Погода и тропа: как мы принимаем решение о переносе",
      date: "2026-10-15",
      category: "Безопасность",
      excerpt:
        "Горная погода меняется за минуты. Как гид оценивает прогноз, состояние тропы и реки, и почему перенос — это забота, а не отмена.",
      readTime: "4 мин",
    },
    {
      slug: "yazovaya-tekhnika-zachem",
      title: "Языковая техника на маршруте: зачем нам термос и палки",
      date: "2026-09-28",
      category: "Снаряжение",
      excerpt:
        "Треккинговые палки снимают до 30 % нагрузки с коленей, а горячий чай из термоса — лучшая мотивация на вершине. Почему мы настоятельно рекомендуем и то, и другое.",
      readTime: "3 мин",
    },
    {
      slug: "deti-v-gorah-pervye-gory",
      title: "Дети в горах: маршрут «Первые горы» и возрастные пороги",
      date: "2026-09-10",
      category: "Семейный отдых",
      excerpt:
        "С какого возраста можно в горы, что брать ребёнку, как мы строим темп и почему родители идут вместе. Опыт семейных выездов 2026 года.",
      readTime: "6 мин",
    },
    {
      slug: "splav-po-beley-chto-nuzhno-znat",
      title: "Сплав по реке Белой: что нужно знать перед первой водой",
      date: "2026-08-20",
      category: "Сплавы",
      excerpt:
        "Сплав исполняет партнёр — условия, снаряжение и безопасность на воде уточняются с ним. Что включено, чем одеться и как проходит день на реке.",
      readTime: "5 мин",
    },
    {
      slug: "zima-na-ural-ne-bojtes",
      title: "Зима на Урале: не бойтесь, идите",
      date: "2026-01-12",
      category: "Зимние выходы",
      excerpt:
        "Снег на камнях, короткий день, снегоступы и другой свет. Зимний формат короче, выход раньше, требования к снаряжению — строже. И это лучшее время для тишины.",
      readTime: "4 мин",
    },
  ];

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
        <p className="editorial-eyebrow mt-6 text-turquoise">Журнал</p>
        <h1 className="mt-2 text-4xl font-semibold sm:text-5xl">
          Заметки о горах, воде и людях
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Опыт гида-проводника Андрея Иванюты — маршруты, безопасность, снаряжение,
          семья в горах и жизнь на Южном Урале.
        </p>

        <div className="mt-10 grid gap-8">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="border border-border bg-card p-6 sm:p-8 hover:border-turquoise/50 transition-colors"
            >
              <div className="flex flex-wrap items-center gap-3 text-xs font-medium tracking-wider text-turquoise uppercase">
                <span className="bg-turquoise/10 px-3 py-1 rounded-full">{post.category}</span>
                <time dateTime={post.date} className="text-muted-foreground flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  {new Date(post.date).toLocaleDateString("ru-RU", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </time>
                <span className="text-muted-foreground flex items-center gap-1">
                  <Users className="h-3 w-3" />
                  {post.readTime}
                </span>
              </div>
              <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">
                {post.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {post.excerpt}
              </p>
              <Link
                to="/jurnal/$slug"
                params={{ slug: post.slug }}
                className="mt-4 inline-flex items-center gap-1 text-xs font-medium tracking-wider text-turquoise hover:text-foreground"
              >
                Читать полностью
                <ArrowLeft className="h-3.5 w-3.5 rotate-180" />
              </Link>
            </article>
          ))}
        </div>

        <section className="mt-16 border border-border bg-stone-warm p-6 sm:p-8">
          <p className="editorial-eyebrow text-turquoise">Хотите тему для следующей заметки?</p>
          <h2 className="mt-2 text-2xl font-semibold sm:text-3xl">
            Напишите нам — мы ответим в журнале
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Какие вопросы о маршрутах, снаряжении, безопасности или жизни в горах
            остаются без ответа? Пришлите тему через{" "}
            <a
              href={CONTACTS.vkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              ВКонтакте
            </a>{" "}
            или по телефонам{" "}
            <a href={CONTACTS.phonePrimaryHref} className="underline">
              {CONTACTS.phonePrimary}
            </a>{" "}
            /{" "}
            <a href={CONTACTS.phoneSecondaryHref} className="underline">
              {CONTACTS.phoneSecondary}
            </a>
            . Лучшие вопросы станут отдельными постами.
          </p>
        </section>
      </main>
      <SiteFooter lang="ru" />
    </div>
  );
}