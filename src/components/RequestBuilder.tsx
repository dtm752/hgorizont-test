import { useMemo, useState } from "react";
import { ArrowUpRight, CalendarDays, Check, Copy, MessageCircle, Users } from "lucide-react";
import { CONTACTS } from "@/data/site-data";

const ROUTE_OPTIONS = [
  { value: "Ялангас — хребет, 1 297 м", label: "Ялангас · хребет, 1 297 м" },
  { value: "Айгир — Зубы Шурале", label: "Айгир · Зубы Шурале" },
  { value: "Яндык — мягкий маршрут", label: "Яндык · мягкий маршрут" },
  { value: "Сплав по реке Белой", label: "Сплав по реке Белой" },
  { value: "Многодневная программа 2–3 дня", label: "Многодневная программа · 2–3 дня" },
  { value: "Неделя на Урале — 7 дней", label: "Неделя на Урале · 7 дней" },
  { value: "Индивидуальная программа", label: "Индивидуальная программа" },
];

const PEOPLE_OPTIONS = ["1", "2", "3–5", "6–10", "11–15", "Больше 15"];

function formatDate(iso: string): string {
  if (!iso) return "";
  const [y, m, d] = iso.split("-");
  if (!y || !m || !d) return "";
  return `${d}.${m}.${y}`;
}

export function RequestBuilder() {
  const [route, setRoute] = useState(ROUTE_OPTIONS[0].value);
  const [date, setDate] = useState("");
  const [people, setPeople] = useState("2");
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");
  const [copied, setCopied] = useState(false);

  const message = useMemo(() => {
    const lines = [
      "Здравствуйте! Хочу записаться на маршрут «Хрустальный горизонт».",
      `Маршрут: ${route}`,
    ];
    if (date) lines.push(`Желаемая дата: ${formatDate(date)}`);
    lines.push(`Участников: ${people}`);
    if (name.trim()) lines.push(`Имя: ${name.trim()}`);
    if (comment.trim()) lines.push(`Комментарий: ${comment.trim()}`);
    lines.push("Подскажите, пожалуйста, свободные даты, стоимость и что взять с собой.");
    return lines.join("\n");
  }, [route, date, people, name, comment]);

  const whatsappHref = `${CONTACTS.whatsappUrl}&text=${encodeURIComponent(message)}`;

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="request"
      className="mt-12 scroll-mt-24 border border-border bg-card p-6 sm:p-8"
    >
      <p className="editorial-eyebrow text-turquoise">Конструктор заявки</p>
      <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">Собрать заявку за минуту</h2>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
        Выберите маршрут и детали — текст заявки сформируется здесь же, в браузере.
        Заполненные поля никуда не отправляются: страница не передаёт данные на сервер.
      </p>

      <div className="mt-7 grid gap-6 lg:grid-cols-2">
        <div className="space-y-5">
          <div>
            <label
              htmlFor="request-route"
              className="text-xs font-semibold tracking-wider text-foreground uppercase"
            >
              Маршрут
            </label>
            <select
              id="request-route"
              value={route}
              onChange={(event) => setRoute(event.target.value)}
              className="mt-2 w-full border border-border bg-background px-3 py-3 text-sm text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              {ROUTE_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="request-date"
                className="flex items-center gap-2 text-xs font-semibold tracking-wider text-foreground uppercase"
              >
                <CalendarDays className="h-3.5 w-3.5 text-turquoise" />
                <span>Дата</span>
              </label>
              <input
                id="request-date"
                type="date"
                value={date}
                onChange={(event) => setDate(event.target.value)}
                className="mt-2 w-full border border-border bg-background px-3 py-3 text-sm text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              />
            </div>
            <div>
              <label
                htmlFor="request-people"
                className="flex items-center gap-2 text-xs font-semibold tracking-wider text-foreground uppercase"
              >
                <Users className="h-3.5 w-3.5 text-turquoise" />
                <span>Участников</span>
              </label>
              <select
                id="request-people"
                value={people}
                onChange={(event) => setPeople(event.target.value)}
                className="mt-2 w-full border border-border bg-background px-3 py-3 text-sm text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                {PEOPLE_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="request-name"
              className="text-xs font-semibold tracking-wider text-foreground uppercase"
            >
              Имя <span className="text-muted-foreground normal-case">(необязательно)</span>
            </label>
            <input
              id="request-name"
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Как к вам обращаться"
              className="mt-2 w-full border border-border bg-background px-3 py-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            />
          </div>

          <div>
            <label
              htmlFor="request-comment"
              className="text-xs font-semibold tracking-wider text-foreground uppercase"
            >
              Комментарий <span className="text-muted-foreground normal-case">(необязательно)</span>
            </label>
            <textarea
              id="request-comment"
              value={comment}
              onChange={(event) => setComment(event.target.value)}
              rows={3}
              placeholder="Например: с детьми 9 и 12 лет, нужна заброска"
              className="mt-2 w-full resize-y border border-border bg-background px-3 py-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            />
          </div>
        </div>

        <div className="flex flex-col">
          <p className="text-xs font-semibold tracking-wider text-foreground uppercase">
            Готовая заявка
          </p>
          <pre className="mt-2 flex-1 overflow-x-auto border border-border bg-stone-surface p-4 text-sm leading-relaxed whitespace-pre-wrap text-foreground/90">
            {message}
          </pre>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-turquoise"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Отправить в WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={copyMessage}
              className="inline-flex items-center justify-center gap-2 border border-border px-5 py-3 text-sm font-medium text-foreground transition-colors hover:border-primary"
            >
              {copied ? (
                <Check className="h-4 w-4 text-turquoise" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
              <span>{copied ? "Скопировано" : "Скопировать"}</span>
            </button>
            <a
              href={CONTACTS.vkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border border-border px-5 py-3 text-sm font-medium text-foreground transition-colors hover:border-primary"
            >
              <span>Открыть ВКонтакте</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={CONTACTS.phonePrimaryHref}
              className="inline-flex items-center justify-center gap-2 border border-border px-5 py-3 text-sm font-medium text-foreground transition-colors hover:border-primary"
            >
              <span>{CONTACTS.phonePrimary}</span>
            </a>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
            Для ВКонтакте: нажмите «Скопировать», затем «Открыть ВКонтакте» и вставьте текст в
            сообщение. Так заявка уйдёт напрямую организатору.
          </p>
        </div>
      </div>
    </section>
  );
}
