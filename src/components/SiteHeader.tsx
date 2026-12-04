import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useTranslation } from "react-i18next";
import { LOGO } from "@/data/site-data";
import { syncLanguage } from "@/i18n";

interface SiteHeaderProps {
  lang?: "ru" | "en";
}

export function SiteHeader({ lang = "ru" }: SiteHeaderProps) {
  const [open, setOpen] = useState(false);
  const isEn = lang === "en";
  const homePath = isEn ? "/en" : "/";
  const { t } = useTranslation();

  useEffect(() => {
    syncLanguage(lang);
  }, [lang]);

  type NavItem =
    | { label: string; hash: string; to?: undefined; accent?: boolean }
    | {
        label: string;
        to: "/napravleniya" | "/o-kompanii" | "/otzyvy" | "/kontakty" | "/catalog";
        hash?: undefined;
        accent?: boolean;
      };

  const navLinks: NavItem[] = [
    { hash: "routes", label: t("header.nav.routes") },
    { hash: "river", label: t("header.nav.river") },
    { hash: "multiday", label: t("header.nav.multiday") },
    { hash: "guide", label: t("header.nav.guide") },
    { hash: "approach", label: t("header.nav.approach") },
    { hash: "faq", label: t("header.nav.faq") },
    { hash: "gallery", label: t("header.nav.gallery") },
    ...(isEn
      ? []
      : [
          {
            to: "/napravleniya" as const,
            label: t("header.nav.directions"),
            accent: true,
          },
          {
            to: "/catalog" as const,
            label: t("header.nav.catalog"),
          },
          {
            to: "/o-kompanii" as const,
            label: t("header.nav.company"),
          },
          {
            to: "/otzyvy" as const,
            label: t("header.nav.reviews"),
          },
          {
            to: "/kontakty" as const,
            label: t("header.nav.contacts"),
          },
        ]),
  ];

  const navItemClass = (accent?: boolean) =>
    `whitespace-nowrap py-2 text-[13px] font-medium tracking-wide transition-colors ${
      accent
        ? "text-destructive hover:text-turquoise"
        : "text-foreground hover:text-turquoise"
    }`;

  // SVG logo doesn't need srcSet/sizes, use WebP as fallback
  const logoSrc = LOGO.header.endsWith('.svg') ? LOGO.header : LOGO.headerWebP;
  const logoSrcSet = LOGO.header.endsWith('.svg') ? undefined : LOGO.headerSrcSetWebP;
  const logoWidth = LOGO.headerWidth;
  const logoHeight = LOGO.headerHeight;

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-stone-surface/95 backdrop-blur-md">
      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-1.5 sm:px-8 sm:py-2 lg:flex lg:justify-between lg:gap-6">
        <Link
          to={homePath}
          className="flex min-w-0 shrink-0 items-center"
          aria-label={
            isEn
              ? "Crystal Horizon — home"
              : "Хрустальный Горизонт — на главную"
          }
        >
          <img
            src={logoSrc}
            srcSet={logoSrcSet}
            sizes="(min-width: 640px) 260px, 200px"
            alt={t("common.logoAlt", "Хрустальный Горизонт. Горы. Реки. Люди.")}
            className="h-[64px] w-auto max-w-[200px] object-contain object-left sm:h-[80px] sm:max-w-[260px]"
            width={logoWidth}
            height={logoHeight}
            decoding="async"
          />
        </Link>

        <nav
          className="hidden items-center gap-4 lg:flex"
          aria-label={isEn ? t("header.primaryNavigation") : t("header.mainNavigation")}
        >
          {navLinks.map((item) =>
            item.to ? (
              <Link
                key={item.to}
                to={item.to}
                className={navItemClass(item.accent)}
              >
                {item.label}
              </Link>
            ) : (
              <Link
                key={item.hash}
                to={homePath}
                hash={item.hash}
                className={navItemClass(item.accent)}
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="hidden shrink-0 items-center gap-3.5 lg:flex">
          <div
            className="flex items-center border border-border bg-card/60 text-xs font-medium"
            role="group"
            aria-label={isEn ? t("header.language") : t("header.languageChoice")}
          >
            <Link
              to="/"
              className={`px-2.5 py-1.5 transition-colors ${
                !isEn
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {t("common.ru")}
            </Link>
            <Link
              to="/en"
              className={`px-2.5 py-1.5 transition-colors ${
                isEn
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {t("common.en")}
            </Link>
          </div>
          <Link
            to={homePath}
            hash="contacts"
            className="inline-flex min-h-11 items-center justify-center border border-primary bg-primary px-5 text-[13px] font-medium tracking-wide text-primary-foreground transition-colors hover:border-turquoise hover:bg-turquoise"
          >
            {isEn ? t("footer.ctaEn") : t("footer.ctaRu")}
          </Link>
        </div>

        <div className="flex shrink-0 items-center gap-2 lg:hidden">
          <Link
            to={isEn ? "/" : "/en"}
            className="inline-flex min-h-11 min-w-11 items-center justify-center border border-border bg-card/60 px-2.5 text-xs font-medium text-foreground"
          >
            {isEn ? t("common.en") : t("common.ru")}
          </Link>
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={isEn ? t("header.toggleMenu") : t("header.openMenu")}
            className="inline-flex min-h-11 items-center gap-2 border border-border bg-card/60 px-3 text-xs font-medium text-foreground"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            <span>{isEn ? t("header.menu") : t("header.menuRu")}</span>
          </button>
        </div>
      </div>

      <div className="border-t border-graphite/15 bg-graphite-deep px-4 py-1.5 text-graphite-foreground sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-1">
          <p className="font-display text-[15px] leading-snug tracking-normal text-graphite-foreground text-balance sm:text-base">
            {t("common.headerQuote")}
          </p>
          <span className="hidden shrink-0 text-[10px] font-medium tracking-[0.2em] text-sand uppercase lg:inline">
            {isEn
              ? t("common.locationEn")
              : t("common.locationRu")}
          </span>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label={isEn ? t("header.mobileNavigation") : t("header.mobileNavigationRu")}
          className="border-t border-border bg-stone-surface px-4 py-4 lg:hidden"
        >
          <div className="flex flex-col divide-y divide-border">
            {navLinks.map((item) =>
              item.to ? (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className={`py-3 text-sm font-medium transition-colors ${
                    item.accent
                      ? "text-destructive hover:text-turquoise"
                      : "text-foreground hover:text-turquoise"
                  }`}
                >
                  {item.label}
                </Link>
              ) : (
                <Link
                  key={item.hash}
                  to={homePath}
                  hash={item.hash}
                  onClick={() => setOpen(false)}
                  className="py-3 text-sm font-medium text-foreground transition-colors hover:text-turquoise"
                >
                  {item.label}
                </Link>
              ),
            )}
            <div className="pt-4">
              <Link
                to={homePath}
                hash="contacts"
                onClick={() => setOpen(false)}
                className="flex w-full items-center justify-center bg-primary px-5 py-3 text-sm font-medium text-primary-foreground"
              >
                {isEn ? t("footer.ctaEn") : t("footer.ctaRu")}
              </Link>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}