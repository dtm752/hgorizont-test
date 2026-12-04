import { useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { CONTACTS, LOGO } from "@/data/site-data";
import { syncLanguage } from "@/i18n";

interface SiteFooterProps {
  lang?: "ru" | "en";
}

export function SiteFooter({ lang = "ru" }: SiteFooterProps) {
  const isEn = lang === "en";
  const { t } = useTranslation();

  useEffect(() => {
    syncLanguage(lang);
  }, [lang]);

  // SVG logo doesn't need srcSet/sizes, use WebP as fallback
  const logoSrc = LOGO.full.endsWith('.svg') ? LOGO.full : LOGO.fullWebP;
  const logoSrcSet = LOGO.full.endsWith('.svg') ? undefined : LOGO.fullSrcSetWebP;
  const logoWidth = LOGO.fullWidth;
  const logoHeight = LOGO.fullHeight;

  return (
    <footer className="border-t border-border pb-16 lg:pb-0">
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
              src={logoSrc}
              srcSet={logoSrcSet}
              sizes="(min-width: 640px) 300px, 220px"
              alt={t("common.logoAlt", "Хрустальный Горизонт. Горы. Реки. Люди.")}
              className="h-[88px] w-auto object-contain sm:h-[104px]"
              width={logoWidth}
              height={logoHeight}
              decoding="async"
            />
          </Link>
          <div className="max-w-md sm:text-right">
            <p className="text-sm leading-relaxed text-foreground/85">
              {isEn
                ? t("footer.descriptionEn", "Mountains. Rivers. People. Guided hikes and Belaya River rafting from Beloretsk across the Southern Urals.")
                : t("footer.descriptionRu", "Горы. Реки. Люди. Пешие маршруты, летние сплавы по Белой и многодневные путешествия из Белорецка.")}
            </p>
            <p className="mt-1.5 text-xs font-medium tracking-wide text-turquoise">
              {isEn ? t("footer.regionEn") : t("footer.regionRu")}
            </p>
          </div>
        </div>
      </div>

      <div className="bg-graphite-deep text-graphite-foreground">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-8">
          <div className="grid gap-10 sm:grid-cols-3">
          <div>
            <p className="editorial-eyebrow text-turquoise-soft">
              {t("footer.routes")}
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-graphite-foreground/80">
              <li>
                <Link to="/marshrut-yalangas" className="hover:text-turquoise-soft">
                  {isEn ? t("footer.routeYalangasEn") : t("footer.routeYalangasRu")}
                </Link>
              </li>
              <li>
                <Link to="/marshrut-aigir" className="hover:text-turquoise-soft">
                  {isEn ? t("footer.routeAigirEn") : t("footer.routeAigirRu")}
                </Link>
              </li>
              <li>
                <Link to="/marshrut-yandyk" className="hover:text-turquoise-soft">
                  {isEn ? t("footer.routeYandykEn") : t("footer.routeYandykRu")}
                </Link>
              </li>
              <li>
                <Link
                  to={isEn ? "/en" : "/"}
                  hash="river"
                  className="hover:text-turquoise-soft"
                >
                  {isEn ? t("footer.riverEn") : t("footer.riverRu")}
                </Link>
              </li>
              <li>
                <Link to="/napravleniya" className="hover:text-turquoise-soft">
                  {t("header.nav.directions")}
                </Link>
              </li>
              <li>
                <Link to="/marshruty" className="hover:text-turquoise-soft">
                  {isEn ? "Author routes" : "Авторские маршруты"}
                </Link>
              </li>
              <li>
                <Link to="/o-kompanii" className="hover:text-turquoise-soft">
                  {isEn ? "About the company" : "О компании"}
                </Link>
              </li>
              <li>
                <Link to="/otzyvy" className="hover:text-turquoise-soft">
                  {isEn ? "Reviews" : "Отзывы"}
                </Link>
              </li>
              <li>
                <Link to="/kontakty" className="hover:text-turquoise-soft">
                  {isEn ? "Contacts" : "Контакты"}
                </Link>
              </li>
              <li>
                <Link to="/programmy" className="hover:text-turquoise-soft">
                  {isEn ? "Programs" : "Программы"}
                </Link>
              </li>
              <li>
                <Link to="/catalog" className="hover:text-turquoise-soft">
                  {isEn ? "Catalog" : "Каталог продуктов"}
                </Link>
              </li>
              <li>
                <Link to="/jurnal" className="hover:text-turquoise-soft">
                  {t("footer.journal")}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="editorial-eyebrow text-turquoise-soft">
              {t("footer.documents")}
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-graphite-foreground/80">
              <li>
                <Link to="/booking" className="hover:text-turquoise-soft">
                  {isEn ? t("footer.bookingEn") : t("footer.bookingRu")}
                </Link>
              </li>
              <li>
                <Link to="/inogorodnim" className="hover:text-turquoise-soft">
                  {isEn ? "Coming from another city" : "Иногородним"}
                </Link>
              </li>
              <li>
                <Link to="/zima" className="hover:text-turquoise-soft">
                  {isEn ? "Winter hikes" : "Зимние выходы"}
                </Link>
              </li>
              <li>
                <Link to="/guide" className="hover:text-turquoise-soft">
                  {isEn ? "About the guide" : "О гиде"}
                </Link>
              </li>
              <li>
                <Link to="/podrostki" className="hover:text-turquoise-soft">
                  {isEn ? "Parents & teens" : "Родители и подростки"}
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-turquoise-soft">
                  {isEn ? t("footer.privacyEn") : t("footer.privacyRu")}
                </Link>
              </li>
              <li>
                <Link to="/offer" className="hover:text-turquoise-soft">
                  {isEn ? t("footer.offerEn") : t("footer.offerRu")}
                </Link>
              </li>
              <li>
                <Link to={isEn ? "/" : "/en"} className="hover:text-turquoise-soft">
                  {isEn ? t("footer.langRu") : t("footer.langEn")}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="editorial-eyebrow text-turquoise-soft">
              {t("footer.contacts")}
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
                  <span>{t("footer.vk")}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="crystal-divider mt-10 opacity-60" aria-hidden="true" />
        <div className="mt-6 flex flex-col gap-3 text-xs text-graphite-foreground/85 sm:flex-row sm:items-center sm:justify-between">
          <span>{t("common.copyright")}</span>
          <span>
            {isEn
              ? t("footer.disclaimerEn", "Dates, routes, and participation terms are confirmed directly with the organizer.")
              : t("footer.disclaimerRu", "Даты, стоимость и условия участия уточняются перед каждым выездом.")}
          </span>
        </div>
        </div>
      </div>
    </footer>
  );
}