import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { GALLERY_ITEMS } from "@/data/site-data";
import { Picture } from "@/components/Picture";

interface PhotoGalleryProps {
  lang?: "ru" | "en";
}

export function PhotoGallery({ lang = "ru" }: PhotoGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const isEn = lang === "en";

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveIndex(null);
      if (event.key === "ArrowRight") {
        setActiveIndex((i) => (i === null ? null : (i + 1) % GALLERY_ITEMS.length));
      }
      if (event.key === "ArrowLeft") {
        setActiveIndex((i) =>
          i === null ? null : (i - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length,
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex]);

  const activeItem = activeIndex !== null ? GALLERY_ITEMS[activeIndex] : undefined;

  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
        {GALLERY_ITEMS.map((item, idx) => {
          const spanClass =
            idx === 0
              ? "sm:col-span-2 lg:col-span-6 lg:row-span-2"
              : idx < 3
                ? "lg:col-span-3"
                : "lg:col-span-3";
          const heightClass = idx === 0 ? "h-72 sm:h-96 lg:h-full" : "h-60 sm:h-64";
          return (
            <button
              key={item.src}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`group relative overflow-hidden bg-graphite text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${spanClass} ${heightClass}`}
            >
              <Picture
                name={item.imageName}
                alt={isEn ? item.altEn : item.altRu}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-graphite-deep/85 via-graphite-deep/30 to-transparent px-4 py-3 text-xs font-medium tracking-wide text-graphite-foreground">
                {isEn ? item.captionEn : item.captionRu}
              </span>
            </button>
          );
        })}
      </div>

      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={isEn ? activeItem.captionEn : activeItem.captionRu}
          className="fixed inset-0 z-50 flex items-center justify-center bg-graphite-deep/95 p-4 backdrop-blur-sm"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative flex max-h-[90vh] w-full max-w-5xl flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex w-full items-center justify-between text-sm text-graphite-foreground">
              <span>{isEn ? activeItem.captionEn : activeItem.captionRu}</span>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label={isEn ? "Close gallery" : "Закрыть"}
                className="inline-flex h-9 w-9 items-center justify-center border border-graphite-foreground/30 text-graphite-foreground hover:bg-graphite-foreground/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="relative flex w-full items-center justify-center">
              <button
                type="button"
                onClick={() =>
                  setActiveIndex(
                    (activeIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length,
                  )
                }
                aria-label={isEn ? "Previous photo" : "Предыдущее фото"}
                className="absolute left-2 z-10 inline-flex h-10 w-10 items-center justify-center bg-graphite-deep/80 text-graphite-foreground hover:bg-turquoise"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <Picture
                name={activeItem.imageName}
                alt={isEn ? activeItem.altEn : activeItem.altRu}
                sizes="90vw"
                className="max-h-[78vh] w-auto object-contain"
              />
              <button
                type="button"
                onClick={() => setActiveIndex((activeIndex + 1) % GALLERY_ITEMS.length)}
                aria-label={isEn ? "Next photo" : "Следующее фото"}
                className="absolute right-2 z-10 inline-flex h-10 w-10 items-center justify-center bg-graphite-deep/80 text-graphite-foreground hover:bg-turquoise"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}