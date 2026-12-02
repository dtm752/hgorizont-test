import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { TRAVEL_FORMATS } from "@/data/site-data";

/**
 * Карта форматов: один день, сплав, многодневка, зима.
 * Помогает выбрать масштаб поездки до чтения конкретных маршрутов.
 */
export function FormatComparison() {
  return (
    <section
      id="formats"
      className="border-b border-border bg-background py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="editorial-eyebrow text-turquoise">Форматы</p>
            <h2 className="mt-2 max-w-2xl text-4xl leading-tight font-semibold sm:text-5xl">
              Четыре способа{" "}
              <span className="italic text-turquoise">пойти в горы</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
            Не обязательно начинать с недели в горах. Выберите масштаб поездки —
            остальное соберём под вас: даты, нагрузку и состав группы.
          </p>
        </div>

        <ul className="mt-10 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {TRAVEL_FORMATS.map((format) => (
            <li
              key={format.id}
              className="flex flex-col justify-between bg-card p-6 sm:p-7"
            >
              <div>
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-xs font-medium tracking-[0.2em] text-turquoise">
                    {format.number}
                  </span>
                  <span className="text-[10px] font-medium tracking-[0.16em] text-muted-foreground uppercase">
                    {format.season}
                  </span>
                </div>

                <h3 className="mt-3 text-2xl font-semibold text-foreground">
                  {format.title}
                </h3>
                <p className="mt-1 text-xs font-medium tracking-wider text-muted-foreground uppercase">
                  {format.duration}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  {format.summary}
                </p>

                <ul className="mt-5 space-y-2 border-t border-border pt-4">
                  {format.fits.map((item) => (
                    <li
                      key={item}
                      className="flex gap-2 text-xs leading-relaxed text-muted-foreground"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-px w-3 shrink-0 bg-turquoise"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                to={format.to}
                className="mt-6 inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-primary uppercase hover:text-turquoise"
              >
                <span>{format.linkLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </li>
          ))}
        </ul>

        <p className="mt-5 text-xs text-muted-foreground">
          Даты, стоимость и состав включённых услуг уточняются у организатора
          перед каждым выездом — с учётом погоды, сезона и состава группы.
        </p>
      </div>
    </section>
  );
}
