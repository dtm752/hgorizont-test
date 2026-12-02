import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/data/site-data";

interface FaqSectionProps {
  eyebrow: string;
  heading: string;
  note: string;
  items: FaqItem[];
}

export function FaqSection({ eyebrow, heading, note, items }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section id="faq" className="border-t border-border bg-card py-16 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="editorial-eyebrow text-turquoise">{eyebrow}</p>
          <h2 className="mt-2 text-4xl font-semibold sm:text-5xl">{heading}</h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{note}</p>
        </div>

        <div className="divide-y divide-border border-y border-border lg:col-span-8">
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            const triggerId = `${baseId}-trigger-${idx}`;
            const panelId = `${baseId}-panel-${idx}`;

            return (
              <div key={item.q}>
                <h3 className="font-sans text-base font-medium text-foreground">
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex min-h-12 w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-turquoise"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-turquoise transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                {/* Ответ остаётся в DOM и у закрытых пунктов: иначе HTML
                    расходится с разметкой FAQPage, которая обещает поисковику
                    все вопросы и ответы одновременно. Скрываем атрибутом
                    hidden, а не размонтированием. */}
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  hidden={!isOpen}
                  className="pb-5 pr-8 text-sm leading-relaxed text-muted-foreground"
                >
                  {item.a}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}