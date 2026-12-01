interface BrandLogoProps {
  variant?: "header" | "footer";
}

const base = import.meta.env.BASE_URL;

/**
 * Логотип как типографический лок-ап: знак из favicon.svg плюс название,
 * набранное шрифтами сайта. В отличие от растрового файла 320×143 он
 * остаётся резким на любом экране и в печати.
 */
export function BrandLogo({ variant = "header" }: BrandLogoProps) {
  const isFooter = variant === "footer";

  return (
    <span className="flex items-center gap-2.5 sm:gap-3">
      <img
        src={`${base}favicon.svg`}
        alt=""
        aria-hidden="true"
        width={64}
        height={64}
        className={isFooter ? "h-12 w-12 shrink-0 sm:h-14 sm:w-14" : "h-9 w-9 shrink-0 sm:h-10 sm:w-10"}
        decoding="async"
      />
      <span className="flex min-w-0 flex-col leading-none">
        <span
          className={`font-display font-semibold uppercase text-foreground ${
            isFooter
              ? "text-xl tracking-[0.14em] sm:text-2xl"
              : "text-[15px] tracking-[0.12em] sm:text-[17px]"
          }`}
        >
          Хрустальный горизонт
        </span>
        <span
          className={`mt-1.5 font-sans uppercase text-muted-foreground ${
            isFooter
              ? "text-[10px] tracking-[0.34em]"
              : "text-[8px] tracking-[0.26em] sm:text-[9px]"
          }`}
        >
          Горы · Реки · Люди
        </span>
      </span>
    </span>
  );
}
