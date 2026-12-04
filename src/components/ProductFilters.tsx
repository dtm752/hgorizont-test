/**
 * Блок фильтров каталога продуктов.
 *
 * Позволяет отфильтровать каталог по категориям (А–Ж), статусам, клиентским
 * сегментам (S1–S10) и текстовому поиску. Фильтры работают на стороне клиента
 * через `filterProducts` из `src/data/product-catalog.ts`.
 */

import { useCallback, useMemo, useState } from "react";
import { Filter, Search, X } from "lucide-react";
import {
  PRODUCT_CATEGORY_IDS,
  PRODUCT_CATEGORY_LABELS,
  PRODUCT_FILTERS,
  PRODUCT_STATUS_LABELS,
  type ClientSegment,
  type ProductCategoryId,
  type ProductStatusId,
} from "@/data/product-catalog";

interface ProductFiltersProps {
  /** Функция применения фильтра: вызывается с объектом критериев. */
  onFilter: (criteria: {
    categories: ProductCategoryId[];
    statuses: ProductStatusId[];
    segments: ClientSegment[];
    search: string;
  }) => void;
}

interface ChipProps {
  label: string;
  onRemove: () => void;
  active: boolean;
}

function Chip({ label, onRemove, active }: ChipProps) {
  return (
    <button
      type="button"
      onClick={onRemove}
      className={`inline-flex items-center gap-1.5 border rounded-full px-2.5 py-0.5 text-[11px] font-medium transition-colors ${
        active
          ? "border-primary bg-primary text-primary-foreground"
          : "border-border text-muted-foreground hover:border-primary"
      }`}
    >
      <span>{label}</span>
      <X className="h-3 w-3" />
    </button>
  );
}

export function ProductFilters({ onFilter }: ProductFiltersProps) {
  const [categories, setCategories] = useState<ProductCategoryId[]>([]);
  const [statuses, setStatuses] = useState<ProductStatusId[]>([]);
  const [segments, setSegments] = useState<ClientSegment[]>([]);
  const [search, setSearch] = useState("");

  const activeCount =
    categories.length + statuses.length + segments.length + (search ? 1 : 0);

  const handleApply = useCallback(() => {
    onFilter({ categories, statuses, segments, search });
  }, [categories, statuses, segments, search, onFilter]);

  const toggleCategory = useCallback((cat: ProductCategoryId) => {
    setCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  }, []);

  const toggleStatus = useCallback((status: ProductStatusId) => {
    setStatuses((prev) =>
      prev.includes(status) ? prev.filter((s) => s !== status) : [...prev, status]
    );
  }, []);

  const toggleSegment = useCallback((seg: ClientSegment) => {
    setSegments((prev) =>
      prev.includes(seg) ? prev.filter((s) => s !== seg) : [...prev, seg]
    );
  }, []);

  const clearFilters = useCallback(() => {
    setCategories([]);
    setStatuses([]);
    setSegments([]);
    setSearch("");
  }, []);

  return (
    <section className="border-b border-border bg-card py-6 sm:py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <form
          onSubmit={(event) => {
            event.preventDefault();
            handleApply();
          }}
          className="space-y-6"
        >
          <div className="flex flex-col lg:flex-row lg:items-start lg:gap-8">
            <div className="flex-1 space-y-5">
              <div className="flex items-center justify-between">
                <p className="editorial-eyebrow text-turquoise">
                  Фильтры каталога
                </p>
                {activeCount > 0 && (
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground"
                  >
                    <X className="h-3 w-3" />
                    <span>Сбросить всё ({activeCount})</span>
                  </button>
                )}
              </div>

              {/* Поиск */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="search"
                  name="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Поиск по названию, описанию, длительности…"
                  className="block w-full rounded-lg border border-input bg-background px-3 py-2.5 pl-9 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </div>

              {/* Категории */}
              <div className="mt-4 border-t border-border pt-4">
                <p className="mb-2 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                  Категория (А–Ж)
                </p>
                <div className="flex flex-wrap gap-2">
                  {PRODUCT_CATEGORY_IDS.map((cat) => {
                    const active = categories.includes(cat);
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => toggleCategory(cat)}
                        className={`inline-flex items-center gap-2 border rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                          active
                            ? "border-primary bg-primary text-primary-foreground hover:bg-turquoise hover:border-turquoise"
                            : "border-border text-foreground hover:border-primary"
                        }`}
                      >
                        {cat} — {PRODUCT_CATEGORY_LABELS[cat]}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Статусы */}
              <div className="mt-4 border-t border-border pt-4">
                <p className="mb-2 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                  Статус продукта
                </p>
                <div className="flex flex-wrap gap-2">
                  {PRODUCT_FILTERS.statuses.map((status) => {
                    const active = statuses.includes(status);
                    return (
                      <button
                        key={status}
                        type="button"
                        onClick={() => toggleStatus(status)}
                        className={`inline-flex items-center gap-2 border rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                          active
                            ? "border-primary bg-primary text-primary-foreground hover:bg-turquoise hover:border-turquoise"
                            : "border-border text-foreground hover:border-primary"
                        }`}
                      >
                        {PRODUCT_STATUS_LABELS[status]}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-6 lg:mt-0 lg:w-[260px] space-y-5">
              {/* Сегменты S1–S10 */}
              <div className="border-t border-border pt-4">
                <p className="mb-2 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                  Клиентский сегмент (S1–S10)
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {PRODUCT_FILTERS.segments.map((segment) => {
                    const active = segments.includes(segment);
                    return (
                      <button
                        key={segment}
                        type="button"
                        onClick={() => toggleSegment(segment)}
                        className={`inline-flex items-center justify-center gap-2 border rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                          active
                            ? "border-primary bg-primary text-primary-foreground hover:bg-turquoise hover:border-turquoise"
                            : "border-border text-foreground hover:border-primary"
                        }`}
                      >
                        {segment}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Активные фильтры (чипы) */}
              <div>
                <p className="mb-2 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                  Активные фильтры
                </p>
                <div className="flex flex-wrap gap-2">
                  {categories.map((cat) => (
                    <Chip
                      key={cat}
                      label={PRODUCT_CATEGORY_LABELS[cat]}
                      active
                      onRemove={() => toggleCategory(cat)}
                    />
                  ))}
                  {statuses.map((status) => (
                    <Chip
                      key={status}
                      label={PRODUCT_STATUS_LABELS[status]}
                      active
                      onRemove={() => toggleStatus(status)}
                    />
                  ))}
                  {segments.map((segment) => (
                    <Chip key={segment} label={segment} active onRemove={() => toggleSegment(segment)} />
                  ))}
                  {search && (
                    <Chip
                      label={`Поиск: "${search}"`}
                      active
                      onRemove={() => setSearch("")}
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
