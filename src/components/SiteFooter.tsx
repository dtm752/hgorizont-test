import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { ASSETS, CONTACTS } from "@/data/site-data";

interface SiteFooterProps {
  lang?: "ru" | "en";
}

export function SiteFooter({ lang = "ru" }: SiteFooterProps) {
  const isEn = lang === "en";

  return (
    <footer className="border-t border-border">
      <div className="bg-stone-surface text-foreground">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <Link
            to={isEn ? "/en" : "/"}
            className="inline-flex shrink-0 items-center"
            aria-label={
              isEn
                ? "Crystal Horizon — home"
                : "Хрустальный Горизонт — на главную"
            }
          >
            <img
              src={ASSETS.logo}
              alt="Хрустальный Горизонт. Горы. Реки. Люди."
              className="h-16 w-auto object-contain sm:h-[74px]"
              width={165}
              height={74}
            />
          </Link>
          <div className="max-w-md sm:text-right">
            <p className="text-sm leading-relaxed text-foreground/85">
              {isEn
                ? "Mountains. Rivers. People. Guided hikes and Belaya River rafting from Beloretsk across the Southern Urals."
                : "Горы. Реки. Люди. Пешие маршруты, летние сплавы по Белой и многодневные путешествия из Белорецка."}
            </p>
            <p className="mt-1.5 text-xs font-medium tracking-wide text-turquoise">
              {isEn ? CONTACTS.regionEn : CONTACTS.regionRu}
            </p>
          </div>
        </div>
      </div>

      <div className="bg-graphite-deep text-graphite-foreground">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-8">
          <div className="grid gap-10 sm:grid-cols-3">
          <div>
            <p className="editorial-eyebrow text-turquoise-soft">
              {isEn ? "Routes" : "Маршруты"}
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-graphite-foreground/80">
              <li>
                <Link to="/marshrut-yalangas" className="hover:text-turquoise-soft">
                  {isEn ? "Yalangas (1,297 m)" : "Ялангас (1 297 м)"}
                </Link>
              </li>
              <li>
                <Link to="/marshrut-aigir" className="hover:text-turquoise-soft">
                  {isEn ? "Aigir · Shurale's Teeth" : "Айгир · Зубы Шурале"}
                </Link>
              </li>
              <li>
                <Link to="/marshrut-yandyk" className="hover:text-turquoise-soft">
                  {isEn ? "Yandyk (929 m)" : "Яндык (929 м)"}
                </Link>
              </li>
              <li>
                <a href={isEn ? "/en#river" : "/#river"} className="hover:text-turquoise-soft">
                  {isEn ? "Belaya River Rafting" : "Сплавы по реке Белой"}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="editorial-eyebrow text-turquoise-soft">
              {isEn ? "Documents" : "Документы"}
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-graphite-foreground/80">
              <li>
                <Link to="/booking" className="hover:text-turquoise-soft">
                  {isEn ? "Booking guide (RU)" : "Правила записи"}
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-turquoise-soft">
                  {isEn ? "Privacy policy (RU)" : "Политика конфиденциальности"}
                </Link>
              </li>
              <li>
                <Link to="/offer" className="hover:text-turquoise-soft">
                  {isEn ? "Public offer (RU)" : "Публичная оферта"}
                </Link>
              </li>
              <li>
                <Link to={isEn ? "/" : "/en"} className="hover:text-turquoise-soft">
                  {isEn ? "Русская версия" : "English version"}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="editorial-eyebrow text-turquoise-soft">
              {isEn ? "Direct Contacts" : "Прямая связь"}
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-graphite-foreground/85">
              <li>
                <a href={CONTACTS.phonePrimaryHref} className="hover:text-turquoise-soft">
                  {CONTACTS.phonePrimary}
                </a>
              </li>
              <li>
                <a href={CONTACTS.phoneSecondaryHref} className="hover:text-turquoise-soft">
                  {CONTACTS.phoneSecondary}
                </a>
              </li>
              <li>
                <a
                  href={CONTACTS.vkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-turquoise-soft"
                >
                  <span>VK · Андрей Иванюта</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={CONTACTS.orgsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-turquoise-soft"
                >
                  <span>cryst-horizon.orgs.biz</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="crystal-divider mt-10 opacity-60" aria-hidden="true" />
        <div className="mt-6 flex flex-col gap-3 text-xs text-graphite-foreground/85 sm:flex-row sm:items-center sm:justify-between">
          <span>© Хрустальный Горизонт · Горы. Реки. Люди.</span>
          <span>
            {isEn
              ? "Dates, routes, and participation terms are confirmed directly with the organizer."
              : "Даты, стоимость и условия участия уточняются перед каждым выездом."}
          </span>
        </div>
        </div>
      </div>
    </footer>
  );
}