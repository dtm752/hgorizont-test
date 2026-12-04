import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Compass } from "lucide-react";
import { useMemo, useState } from "react";
import { OG_IMAGE, SITE_URL } from "@/data/site-data";
import { ProductCard } from "@/components/ProductCard";
import { ProductFilters } from "@/components/ProductFilters";
import {
  filterProducts,
  groupProductsByCategory,
  PRODUCT_CATALOG,
  PRODUCT_COUNT,
  PRODUCT_CATEGORY_IDS,
  PRODUCT_FILTERS,
  PRODUCT_STATUS_LABELS,
  type ProductCardData,
  type ProductCategoryId,
  type ProductStatusId,
  type ClientSegment,
} from "@/data/product-catalog";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

interface FilterCriteria {
  categories: ProductCategoryId[];
  statuses: ProductStatusId[];
  segments: ClientSegment[];
  search: string;
}

export const Route = createFileRoute("/catalog")({
  head: () => ({
    meta: [
      {
        title: "Каталог продуктов — Хрустальный горизонт",
      },
      {
        name: "description",
        content:
          "Каталог продуктов «Хрустального горизонта»: однодневные походы, комбинированные маршруты, сплавы по рекам, многодневные программы, детские и семейные маршруты, тимбилдинг, направления в разработке. Фильтры по категории, статусу и сегменту. Цены и даты уточняются у организатора.",
      },
      { property: "og:title", content: "Каталог продуктов — Хрустальный горизонт" },
      {
        property: "og:description",
        content:
          "Полный каталог продуктов A–Ж с фильтрами. Без выдуманных цен, дат и отзывов.",
      },
      { property: "og:url", content: `${SITE_URL}/catalog` },
      { property: "og:type", content: "website" },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/catalog` }],
  }),
  component: CatalogPage,
});

function CatalogStructuredData({ products }: { products: ProductCardData[] }) {
  const graph = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Каталог продуктов «Хрустального горизонта»",
    numberOfItems: products.length,
    itemListElement: products.map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Service",
        name: product.title,
        description: product.summary,
        serviceType: product.categoryLabel,
        provider: { "@id": `${SITE_URL}/#organization` },
        areaServed: { "@type": "Place", name: "Южный Урал, Республика Башкортостан" },
        url: `${SITE_URL}/catalog#product-${product.id}`,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(graph).replace(/</g, "\\u003c"),
      }}
    />
  );
}

function CatalogPage() {
  const [filteredProducts, setFilteredProducts] = useState<ProductCardData[]>(
    PRODUCT_CATALOG
  );
  const [criteria, setCriteria] = useState<FilterCriteria>({
    categories: [],
    statuses: [],
    segments: [],
    search: "",
  });

  const handleFilter = (next: FilterCriteria) => {
    setCriteria(next);
    setFilteredProducts(filterProducts(PRODUCT_CATALOG, next));
  };

  const groups = useMemo(
    () => groupProductsByCategory(filteredProducts),
    [filteredProducts]
  );

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader lang="ru" />

      <main className="flex-1">
        <section className="border-b border-border bg-stone-surface py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="editorial-eyebrow text-turquoise">
                  Каталог продуктов
                </p>
                <h1 className="mt-3 max-w-3xl text-4xl leading-[1.05] font-semibold sm:text-6xl">
                  Продукты «Хрустального горизонта»{" "}
                  <span className="italic text-turquoise">A–Ж</span>
                </h1>
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                  Весь портфель продуктов: от однодневных выходов из Белорецка до
                  многодневных программ и Киргизии. Цены и даты не публикуются —
                  уточняются у организатора перед каждым выездом.
                </p>
              </div>
              <Link
                to="/booking"
                hash="request"
                className="inline-flex shrink-0 items-center gap-2 border border-primary bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-turquoise hover:border-turquoise"
              >
                <span>Собрать заявку</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Count bar */}
        <section className="bg-card py-4 sm:py-6">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <p className="text-sm text-muted-foreground">
              {PRODUCT_COUNT} продуктов в каталоге·{filteredProducts.length}
              отображается после фильтра
            </p>
          </div>
        </section>

        {/* Filters */}
        <ProductFilters onFilter={handleFilter} />

        {/* Catalog grid */}
        <section className="py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            {filteredProducts.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <Compass className="h-12 w-12 text-muted-foreground mb-4" />
                <h2 className="text-2xl font-semibold text-foreground">
                  По фильтрам ничего не найдено
                </h2>
                <p className="mt-3 text-muted-foreground">
                  Попробуйте сбросить фильтры или выбрать другую комбинацию.
                </p>
                <button
                  type="button"
                  className="mt-6 inline-flex items-center gap-2 border border-primary bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-turquoise hover:border-turquoise"
                  onClick={() => {
                    setCriteria({ categories: [], statuses: [], segments: [], search: "" });
                    setFilteredProducts(PRODUCT_CATALOG);
                  }}
                >
                  <span>Сбросить все фильтры</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <>
                <div className="mb-8 flex flex-wrap justify-between gap-4 md:flex-nowrap md:items-end">
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    Каталог с фильтрами по категории, статусу и сегменту.
                  </p>
                </div>

                {PRODUCT_CATEGORY_IDS.map((category) => {
                  const productsInCategory = groups[category];
                  if (productsInCategory.length === 0) return null;
                  return (
                    <section
                      key={category}
                      className="mt-12 border-t border-border pt-12"
                    >
                      <div className="flex items-end justify-between gap-4 border-b border-border pb-3">
                        <h2 className="text-2xl font-semibold sm:text-3xl">
                          {category} — {productsInCategory.length}
                          {productsInCategory.length === 1
                            ? "продукт"
                            : productsInCategory.length % 10 === 2 ||
                              productsInCategory.length % 10 === 3 ||
                              productsInCategory.length % 10 === 4
                              ? "продукта"
                              : "продуктов"}
                        </h2>
                      </div>
                      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {productsInCategory.map((product) => (
                          <ProductCard key={product.id} product={product} />
                        ))}
                      </div>
                    </section>
                  );
                })}
              </>
            )}
          </div>
        </section>
      </main>

      <CatalogStructuredData products={filteredProducts} />
      <SiteFooter lang="ru" />
    </div>
  );
}
