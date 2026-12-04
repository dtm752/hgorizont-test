/**
 * Единый шаблон карточки продукта каталога.
 *
 * Используется на странице каталога (`/catalog`). Карточка отображает только
 * факты из t2: категорию, длительность, статус, вместимость (индивидуальна),
 * цену «по запросу» (цена «от» пуста — цифры не согласованы владельцем).
 * Никаких выдуманных цен, дат, отзывов или функций.
 */

import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Clock, Tag } from "lucide-react";
import { Picture } from "@/components/Picture";
import {
  ProductCardData,
  PRODUCT_STATUS_LABELS,
} from "@/data/product-catalog";

interface ProductCardProps {
  product: ProductCardData;
}

export function ProductCard({ product }: ProductCardProps) {
  const isVitrine = !product.notInVitrine;
  const statusLabel = PRODUCT_STATUS_LABELS[product.status];

  return (
    <article
      id={`product-${product.id}`}
      className="flex flex-col border border-border bg-card p-6 sm:p-8 group"
    >
      <div className="flex items-start justify-between gap-4 mb-3">
        <div className="flex flex-col gap-1">
          <p className="editorial-eyebrow text-turquoise">
            {product.categoryLabel}
          </p>
          <h3 className="mt-1 text-2xl font-semibold sm:text-3xl text-foreground">
            {product.title}
          </h3>
        </div>
        <span
          className={`inline-flex items-center gap-1.5 border rounded-full px-2.5 py-0.5 text-[10px] font-semibold tracking-wider uppercase transition-colors ${
            product.status === "в продаже"
              ? "border-turquoise text-turquoise"
              : product.status.includes("пилот")
                ? "border-sand text-foreground"
                : "border-border text-muted-foreground"
          }`}
        >
          {statusLabel}
        </span>
      </div>

      <div className="relative mb-4 overflow-hidden rounded-lg border border-border bg-graphite">
        <Link
          to={product.linkTo}
          {...(product.linkParams ? { params: product.linkParams } : {})}
          {...(product.linkHash ? { hash: product.linkHash } : {})}
          className="block aspect-video overflow-hidden"
        >
          <Picture
            name={product.imageName}
            alt={product.imageAlt}
            sizes="(min-width: 1024px) 480px, (min-width: 768px) 40vw, 92vw"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
          <span className="absolute bottom-2 left-2 bg-graphite-deep/80 backdrop-blur-sm px-2.5 py-1 text-[10px] font-medium tracking-[0.18em] text-graphite-foreground uppercase">
            {product.duration}
          </span>
        </Link>
        {product.partnerProduct && (
          <span className="absolute top-2 right-2 flex items-center gap-1.5 border border-turquoise bg-turquoise/10 px-2 py-0.5 text-[10px] font-medium text-turquoise">
            <Tag className="h-3 w-3" />
            <span>Партнёрский продукт</span>
          </span>
        )}
      </div>

      <p className="mt-2 mb-5 text-sm leading-relaxed text-muted-foreground line-clamp-3">
        {product.summary}
      </p>

      <dl className="grid gap-2 text-sm leading-relaxed">
        <div className="grid grid-cols-2 gap-x-4 gap-y-1 border-t border-border pt-3 text-foreground/90">
          <dt className="font-semibold tracking-wider text-muted-foreground uppercase">
            Группа
          </dt>
          <dd className="col-span-2">
            {Array.isArray(product.maxGroup)
              ? product.maxGroup.map((c) => `${c.label}: до ${c.maxPaying}`).join("; ")
              : `${product.minGroup} / ${product.maxGroup}`}
          </dd>
          <dt className="font-semibold tracking-wider text-muted-foreground uppercase">
            Длительность
          </dt>
          <dd>{product.duration}</dd>
          <dt className="font-semibold tracking-wider text-muted-foreground uppercase">
            Статус
          </dt>
          <dd>{statusLabel}</dd>
          <dt className="font-semibold tracking-wider text-muted-foreground uppercase">
            Стоимость
          </dt>
          <dd>
            <span className="font-semibold">{product.priceLabel}</span>
            <span className="text-muted-foreground/80">
              &nbsp;(цифры не согласованы владельцем)
            </span>
          </dd>
        </div>
      </dl>

      <div className="mt-5 flex items-center justify-between gap-3">
        <Link
          to={product.linkTo}
          {...(product.linkParams ? { params: product.linkParams } : {})}
          {...(product.linkHash ? { hash: product.linkHash } : {})}
          className={`inline-flex shrink-0 items-center gap-2 border rounded-md px-5 py-3 text-xs font-semibold tracking-wider uppercase transition-colors ${
            product.status === "в продаже"
              ? "border-primary bg-primary text-primary-foreground hover:bg-turquoise hover:border-turquoise"
              : "border-border text-foreground hover:border-primary"
          }`}
        >
          <span>{product.cta}</span>
          <ArrowUpRight className="h-3 w-3" />
        </Link>
        {!isVitrine && (
          <span className="flex items-center gap-1 text-[10px] font-medium tracking-wider text-muted-foreground/80">
            <Clock className="h-3 w-3" />
            <span>Опция к ядру</span>
          </span>
        )}
      </div>
    </article>
  );
}
