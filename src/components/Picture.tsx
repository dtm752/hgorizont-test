import { jpgFallback, webpSrcSet } from "@/data/site-data";

interface PictureProps {
  /** Имя файла без расширения, например "yalangas-ridge". */
  name: string;
  alt: string;
  className?: string;
  /** Значение для `sizes`; по умолчанию вся ширина экрана. */
  sizes?: string;
  width?: number;
  height?: number;
  loading?: "lazy" | "eager";
  fetchPriority?: "high" | "low" | "auto";
}

/**
 * Отзывчивое изображение: WebP с набором ширин для современных браузеров и
 * JPEG-фолбэк. Классы и размеры навешиваются на `<img>`, поэтому визуальный
 * результат совпадает с обычным `<img>`.
 */
export function Picture({
  name,
  alt,
  className,
  sizes = "100vw",
  width,
  height,
  loading = "lazy",
  fetchPriority,
}: PictureProps) {
  return (
    <picture>
      <source type="image/webp" srcSet={webpSrcSet(name)} sizes={sizes} />
      <img
        src={jpgFallback(name)}
        alt={alt}
        className={className}
        width={width}
        height={height}
        loading={loading}
        decoding="async"
        fetchPriority={fetchPriority}
      />
    </picture>
  );
}
