import { Link } from "@tanstack/react-router";
import { MessageCircle, Phone } from "lucide-react";
import { CONTACTS } from "@/data/site-data";

/**
 * Мобильная панель быстрых действий: на телефоне главное — позвонить,
 * написать или оставить заявку, не прокручивая страницу наверх.
 */
export function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-stone-surface/95 backdrop-blur-md lg:hidden">
      <div className="mx-auto flex max-w-7xl items-stretch gap-px px-2 py-2">
        <a
          href={CONTACTS.phonePrimaryHref}
          className="flex flex-1 flex-col items-center justify-center gap-1 border border-border bg-card py-2 text-[11px] font-medium text-foreground"
        >
          <Phone className="h-4 w-4 text-turquoise" />
          <span>Позвонить</span>
        </a>
        <a
          href={CONTACTS.vkUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-1 flex-col items-center justify-center gap-1 border border-border bg-card py-2 text-[11px] font-medium text-foreground"
        >
          <MessageCircle className="h-4 w-4 text-turquoise" />
          <span>Написать</span>
        </a>
        <Link
          to="/booking"
          hash="request"
          className="flex flex-[1.4] items-center justify-center gap-2 bg-primary px-3 py-2 text-[12px] font-semibold text-primary-foreground"
        >
          <span>Собрать заявку</span>
        </Link>
      </div>
    </div>
  );
}
