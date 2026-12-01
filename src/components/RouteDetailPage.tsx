import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { CONTACTS, DAY_ROUTES, type DayRouteInfo } from "@/data/site-data";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Picture } from "@/components/Picture";

interface RouteDetailPageProps {
  route: DayRouteInfo;
}

export function RouteDetailPage({ route }: RouteDetailPageProps) {
  const otherRoutes = DAY_ROUTES.filter((r) => r.slug !== route.slug);

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader lang="ru" />

      <main className="flex-1">
        <section className="relative overflow-hidden bg-graphite-deep text-graphite-foreground">
          <Picture
            name={route.imageName}
            alt={route.imageAltRu}
            className="absolute inset-0 h-full w-full object-cover"
            sizes="100vw"
            loading="eager"
            fetchPriority="high"
          />
          <div className="hero-scrim absolute inset-0" />
          <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-8 sm:py-28">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-xs font-medium tracking-wider text-turquoise-soft uppercase hover:text-graphite-foreground"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Все маршруты</span>
            </Link>
            <p className="editorial-eyebrow mt-6 text-sand">{route.elevationRu}</p>
            <h1 className="mt-3 max-w-3xl text-5xl font-semibold tracking-tight sm:text-7xl">
              {route.titleRu}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-graphite-foreground/90 sm:text-lg">
              {route.detailLeadRu}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={CONTACTS.vkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-turquoise px-6 py-3.5 text-sm font-medium text-accent-foreground transition-colors hover:bg-turquoise/90"
              >
                <span>Уточнить ближайший выезд в VK</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={CONTACTS.phonePrimaryHref}
                className="inline-flex items-center gap-2 border border-graphite-foreground/40 px-6 py-3.5 text-sm font-medium text-graphite-foreground hover:bg-graphite-foreground/10"
              >
                <span>{CONTACTS.phonePrimary}</span>
              </a>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-8 sm:py-24">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="editorial-eyebrow text-turquoise">Как проходит день</p>
              <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">Ритм маршрута</h2>
              <div className="mt-8 divide-y divide-border border-y border-border">
                {route.timelineRu.map((item) => (
                  <div key={item.step} className="grid gap-3 py-6 sm:grid-cols-12">
                    <span className="text-xs font-semibold tracking-widest text-turquoise sm:col-span-2">
                      {item.step}
                    </span>
                    <div className="sm:col-span-10">
                      <h3 className="text-2xl font-semibold text-foreground">{item.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {item.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="border border-border bg-card p-6 sm:p-8">
                <p className="editorial-eyebrow text-turquoise">Подготовка</p>
                <h2 className="mt-2 text-2xl font-semibold sm:text-3xl">Что взять с собой</h2>
                <ul className="mt-6 space-y-3.5">
                  {route.bringRu.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-foreground/90">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-turquoise" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 border-t border-border pt-5 text-xs leading-relaxed text-muted-foreground">
                  {route.notesRu}
                </p>
                <Link
                  to="/booking"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-primary underline underline-offset-4 hover:text-turquoise"
                >
                  <span>Как проходит запись</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-border bg-stone-surface">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-8">
            <p className="editorial-eyebrow text-turquoise">Другие однодневные маршруты</p>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {otherRoutes.map((item) => (
                <Link
                  key={item.slug}
                  to={item.slug}
                  className="group grid overflow-hidden border border-border bg-card sm:grid-cols-12"
                >
                  <div className="h-48 overflow-hidden sm:col-span-5 sm:h-auto">
                    <Picture
                      name={item.imageName}
                      alt={item.imageAltRu}
                      sizes="(min-width: 768px) 30vw, 100vw"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-col justify-between p-6 sm:col-span-7">
                    <div>
                      <p className="editorial-eyebrow text-turquoise">{item.elevationRu}</p>
                      <h3 className="mt-1.5 text-2xl font-semibold text-foreground">
                        {item.titleRu}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {item.summaryRu}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold tracking-wide text-primary uppercase group-hover:text-turquoise">
                      <span>Подробнее</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter lang="ru" />
    </div>
  );
}