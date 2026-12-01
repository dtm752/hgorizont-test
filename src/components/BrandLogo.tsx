interface BrandLogoProps {
  variant?: "header" | "footer";
}

const base = import.meta.env.BASE_URL;

/**
 * Логотип: иллюстрация из утверждённого знака (горы, останцы, река) плюс
 * название и подпись, набранные шрифтами сайта. Текст — настоящий текст,
 * поэтому остаётся резким на любом экране, в отличие от растрового лок-апа
 * 320×143, где буквы были запечены в пиксели.
 */
export function BrandLogo({ variant = "header" }: BrandLogoProps) {
  const isFooter = variant === "footer";

  return (
    <span className="flex flex-col items-start leading-none">
      <img
        src={`${base}assets/logo-art.webp`}
        srcSet={`${base}assets/logo-art.webp 320w, ${base}assets/logo-art-2x.webp 640w`}
        sizes={isFooter ? "220px" : "150px"}
        alt=""
        aria-hidden="true"
        width={320}
        height={96}
        decoding="async"
        className={isFooter ? "h-12 w-auto sm:h-14" : "h-8 w-auto sm:h-10"}
      />
      <span
        className={`mt-2 font-display font-semibold uppercase text-foreground ${
          isFooter
            ? "text-xl tracking-[0.16em] sm:text-2xl"
            : "text-[13px] tracking-[0.14em] sm:text-[15px]"
        }`}
      >
        Хрустальный горизонт
      </span>
      <span
        className={`mt-1 font-sans uppercase text-muted-foreground ${
          isFooter ? "text-[10px] tracking-[0.32em]" : "text-[7.5px] tracking-[0.26em] sm:text-[8px]"
        }`}
      >
        Горы · Реки · Люди
      </span>
    </span>
  );
}
