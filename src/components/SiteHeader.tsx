import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useTranslation } from "react-i18next";
import { ASSETS, HEADER_QUOTE } from "@/data/site-data";

interface SiteHeaderProps {
  lang?: "ru" | "en";
}

export function SiteHeader({ lang = "ru" }: SiteHeaderProps) {
  const [open, setOpen] = useState(false);
  const isEn = lang === "en";
  const { t } = useTranslation();

  const navLinks = isEn
    ? [
        { href: "/en#routes", label: t("header.nav.routes") },
        { href: "/en#river", label: t("header.nav.river") },
        { href: "/en#multiday", label: t("header.nav.multiday") },
        { href: "/en#guide", label: t("header.nav.guide") },
        { href: "/en#approach", label: t("header.nav.approach") },
        { href: "/en#faq", label: t("header.nav.faq") },
        { href: "/en#gallery", label: t("header.nav.gallery") },
      ]
    : [
        { href: "/#routes", label: t("header.nav.routes") },
        { href: "/#river", label: t("header.nav.river") },
        { href: "/#multiday", label: t("header.nav.multiday") },
        { href: "/#guide", label: t("header.nav.guide") },
        { href: "/#approach", label: t("header.nav.approach") },
        { href: "/#faq", label: t("header.nav.faq") },
        { href: "/#gallery", label: t("header.nav.gallery") },
      ];

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-stone-surface/95 backdrop-blur-md">
      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-1.5 sm:px-8 sm:py-2 lg:flex lg:justify-between lg:gap-6">
        <Link
          to={isEn ? "/en" : "/"}
          className="flex min-w-0 shrink-0 items-center"
          aria-label={
            isEn
              ? "Crystal Horizon — home"
              : "Хрустальный Горизонт — на главную"
          }
        >
          <img
            src={ASSETS.logo}
            alt={t("common.logoAlt", "Хрустальный Горизонт. Горы. Реки. Люди.")}
            className="h-[56px] w-auto max-w-[148px] object-contain object-left sm:h-[68px] sm:max-w-[178px]"
            width={152}
            height={68}
          />
        </Link>

        <nav
          className="hidden items-center gap-5 lg:flex"
          aria-label={isEn ? t("header.primaryNavigation") : t("header.mainNavigation")}
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="py-2 text-[13px] font-medium tracking-wide text-foreground transition-colors hover:text-turquoise"
            >
              {item.label}
            </a>
          ))}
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
          <a
            href={isEn ? "/en#contacts" : "/#contacts"}
            className="inline-flex min-h-11 items-center justify-center border border-primary bg-primary px-5 text-[13px] font-medium tracking-wide text-primary-foreground transition-colors hover:border-turquoise hover:bg-turquoise"
          >
            {isEn ? t("footer.ctaEn") : t("footer.ctaRu")}
          </a>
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
          <p className="font-display text-[13px] italic leading-snug tracking-wide text-graphite-foreground sm:text-sm">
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
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-3 text-sm font-medium text-foreground transition-colors hover:text-turquoise"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-4">
              <a
                href={isEn ? "/en#contacts" : "/#contacts"}
                onClick={() => setOpen(false)}
                className="flex w-full items-center justify-center bg-primary px-5 py-3 text-sm font-medium text-primary-foreground"
              >
                {isEn ? t("footer.ctaEn") : t("footer.ctaRu")}
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}