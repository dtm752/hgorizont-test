# Technical Audit & Architecture — Хрустальный Горизонт

## 1. Общее состояние проекта

**Репозиторий:** `khrustalny-gorizont` — независимая сборка сайта на React 19 + TanStack Router + Vite 8 + Tailwind v4.
**Тип:** статический SPA, деплоится на GitHub Pages (base path `/khrustalny-gorizont-test/`).
**Языки:** TypeScript (strict), ESM.
**Тестов/CI-проверок качества:** нет (vitest настроен, но тестов не найдено).

## 2. Текущая архитектура

### 2.1 Стек

| Слой | Технология |
|---|---|
| UI | React 19.2 |
| Роутинг | TanStack Router 1.170 (file-based, autoCodeSplitting) |
| Сборка | Vite 8.1.7 |
| Стили | Tailwind CSS 4.3 (CSS-first `@theme inline`, без tailwind.config) |
| Данные | статический модуль `src/data/site-data.ts` |
| Серверное состояние | TanStack Query 5 (инициализируется, но почти не используется) |
| Формы | react-hook-form + zod + @hookform/resolvers |
| UI-примитивы | Radix UI (полный набор, но используется мало) |
| Иконки | lucide-react |
| Деплой | GitHub Actions → GitHub Pages |

### 2.2 Структура src/

```
src/
  main.tsx                 — bootstrap: QueryClient, router, fallback-путь ?p=
  router.tsx               — createRouter (basepath из BASE_URL)
  styles.css               — Tailwind v4 design tokens (oklch)
  data/site-data.ts        — весь контент (маршруты, FAQ, контакты)
  routes/                  — file-based routes: /, /en, /booking, /privacy, /offer, /marshrut-*
  components/              — SiteHeader, SiteFooter, RouteDetailPage, FaqSection, PhotoGallery
  lib/                     — utils, error-capture, error-page
```

### 2.3 Роутинг

- File-based через `@tanstack/router-plugin/vite` с авто-генерацией `routeTree.gen.ts`.
- Маршруты: `/`, `/en`, `/booking`, `/privacy`, `/offer`, `/marshrut-yalangas`, `/marshrut-aigir`, `/marshrut-yandyk`, `/marshrut-malinovaya`, `/marshrut-zubchatki`, `/marshrut-voda` (часть — статичные HTML в pages/).
- SPA-fallback для GitHub Pages через `public/404.html` (редирект `?p=`).
- base path жёстко зашит в `vite.config.ts` (`base: "/khrustalny-gorizont-test/"`).

## 3. Находки аудита

### 3.1 Критические (блокируют коммерческий запуск)

1. **Хостинг/ПДн.** GitHub Pages — тестовая площадка. README прямо указывает: перед рабочим запуском перенести на российский хостинг и проверить требования 152-ФЗ (хранение/обработка ПДн). Нет HTTPS-сертификата под собственный домен, нет политики cookie/consent.
2. **Нет формы записи/заявки.** Клиентский путь сводится к «позвонить/написать VK». Нет структурированной заявки, подтверждения, уведомлений. Бронирование — ручное (`/booking` — правила).
3. **Нет бэкенда/CRM.** Все данные статические; контакты захардкожены в `site-data.ts`. Нет API, нет хранения заявок, нет интеграции с календарём/CRM.
4. **Нет аналитики.** Отсутствуют метрики конверсии, события (клики по «Связаться», отправка форм). Невозможно оптимизировать воронку.
5. **Нет SEO-инфраструктуры.** Нет `sitemap.xml`, `robots.txt` минимален, нет структурированных данных (Schema.org TouristTrip/LocalBusiness), мета-теги заданы только на главной и /en.

### 3.2 Архитектурные проблемы

6. **Дублирование контента.** `src/routes/index.tsx` (493 строки) и `src/routes/en.tsx` (304 строки) — почти идентичная разметка на двух языках, ручная локализация. Любое изменение дизайна требует правки в двух файлах. Нет i18n-слоя.
7. **Статичные HTML в `pages/` и `public/`.** Параллельно с React-роутами существуют `pages/marshrut-*.html`, `pages/booking.html`, `pages/legal.css`. Дублирует контент и создаёт расхождения.
8. **Неиспользуемые зависимости.** Установлены Radix (30+ пакетов), react-hook-form, zod, recharts, embla, vaul, cmdk, date-fns, react-day-picker, sonner — при этом в src импортируются только lucide и router. Это раздувает bundle и создаёт ложное впечатление готовности.
9. **TanStack Query без использования.** `QueryClient` создаётся, но запросов нет — мёртвый код.
10. **error-capture.ts** — артефакт Lovable/h3 (серверный стек), не применим к статическому SPA. Мёртвый код.
11. **Контент в TS-модуле.** Весь текст, контакты, FAQ жёстко закодированы в `site-data.ts`. Нет CMS/источника данных, нет версионирования контента, нет возможности править без деплоя.
12. **Изображения.** 10 фото + 8 шрифтовых файлов (woff2) в `assets/` и дубли в `public/assets/`. Нет оптимизации (WebP/AVIF, responsive sizes, lazy-loading на hero отсутствует — `fetchPriority="high"` без lazy).
13. **Нет тестов.** `vitest` настроен, тестов 0. Нет e2e (Playwright), нет визуальной регрессии.
14. **Нет error boundary / 404-обработки на уровне роутера.** `__root.tsx` имеет notFoundComponent, но внутренние ссылки на несуществующие маршруты (например, `/marshrut-malinovaya` существует как HTML, но не как React-маршрут).
15. **Доступность.** Частичная: skip-link есть, но цветовой контраст, focus-стили, aria-атрибуты в карточках/галерее не проверены.

### 3.3 Производительность

16. **Bundle size.** Все маршруты code-split (autoCodeSplitting), но общие чанки тянут Radix (даже если не импортируются — tree-shaking при build). Нужен bundle-analyzer.
17. **Шрифты.** Google Fonts грузится через `<link>` в index.html (блокирует рендер). Локальные woff2 есть, но не подключены через `@font-face`.
18. **Изображения hero** грузятся eager без srcset/размеров.

## 4. Целевая архитектура (этап 2+)

### 4.1 Общая схема

```
┌─────────────────────────────────────────────────────┐
│  CDN / Российский хостинг (Timeweb/Beget/Selectel)  │
│  HTTPS, собственный домен, 152-ФЗ                   │
└──────────────┬──────────────────────────────────────┘
               │
┌──────────────▼──────────────────────────────────────┐
│  Frontend: React 19 + TanStack Router + Vite        │
│  (SSG/SSR опционально через Vite SSR)              │
│  Tailwind v4 design system                          │
└──────────────┬──────────────────────────────────────┘
               │ REST/JSON
┌──────────────▼──────────────────────────────────────┐
│  Backend (Node.js / Fastify или NestJS)             │
│  - API заявок (booking requests)                    │
│  - CRM-интеграция (AmoCRM/Bitrix24)                │
│  - Email/SMS уведомления                            │
│  - Админ-панель (управление контентом)             │
└──────────────┬──────────────────────────────────────┘
               │
┌──────────────▼──────────────────────────────────────┐
│  БД: PostgreSQL (заявки, пользователи, контент)     │
│  Файлы: S3-совместимое хранилище (медиа)           │
└─────────────────────────────────────────────────────┘
```

### 4.2 Ключевые решения

- **Хостинг:** перенос с GitHub Pages на российский хостинг (Timeweb Cloud / Selectel) с собственным доменом и SSL.
- **Контент:** вынести в headless CMS (Strapi/Directus) или JSON-файлы с билд-тайм генерацией. Убрать хардкод из `site-data.ts`.
- **Локализация:** внедрить i18n (react-i18next или TanStack Router params). Устранить дублирование index.tsx/en.tsx.
- **Формы:** react-hook-form + zod (уже в зависимостях) → API заявок → CRM.
- **Аналитика:** Яндекс.Метрика + события конверсии.
- **SEO:** sitemap.xml, robots.txt, Schema.org (TouristTrip, LocalBusiness, FAQPage), мета-теги на всех маршрутах.
- **Производительность:** оптимизация изображений (WebP/AVIF, srcset), локальные шрифты через @font-face с font-display: swap, code-splitting по маршрутам (уже есть).
- **Тестирование:** Vitest (unit) + Playwright (e2e) + Lighthouse CI.
- **Безопасность:** CSP headers, HTTPS, защита от XSS/CSRF на формах, валидация на сервере.

### 4.3 Структура проекта (target)

```
khrustalny-gorizont/
├── apps/
│   ├── web/          — frontend (React + Vite)
│   └── api/          — backend (Node.js)
├── packages/
│   ├── shared/       — общие типы, валидаторы
│   └── ui/           — дизайн-система (shadcn-компоненты)
├── content/          — контент (JSON/MDX)
├── infra/            — Docker, CI/CD, nginx
└── docs/             — документация
```

### 4.4 Миграционный план (этапы)

| Этап | Задачи | Зависимости |
|---|---|---|
| 2 | Дизайн-система, макеты (creative-director, ux-strategist) | t3, t2 |
| 3 | i18n, рефакторинг роутов, удаление мёртвого кода | t5 |
| 4 | Форма заявки + API + CRM | t5, t6 |
| 5 | CMS/контент, SEO, аналитика | t5 |
| 6 | Перенос на российский хостинг, SSL, 152-ФЗ | t5 |
| 7 | Тестирование, Lighthouse, a11y | t7 |

## 5. Рекомендации по немедленным действиям (без изменения кода)

1. Удалить неиспользуемые зависимости (Radix 30+, recharts, embla, cmdk, vaul, date-fns, react-day-picker, sonner) — снизит bundle.
2. Убрать `error-capture.ts` (артефакт Lovable).
3. Подключить локальные woff2 через `@font-face` вместо Google Fonts link.
4. Добавить `sitemap.xml` и расширить `robots.txt`.
5. Добавить Schema.org разметку (LocalBusiness, TouristTrip).
6. Внедрить Яндекс.Метрику.
7. Создать единую структуру локализации (i18n).

## 6. Риски

- **Vendor lock-in на Lovable:** удалён (README подтверждает независимую сборку). Остатки: `error-capture.ts`, `error-page.ts`.
- **Масштабируемость контента:** при росте маршрутов/языков статичный TS-модуль станет узким местом.
- **Безопасность ПДн:** при появлении форм — обязательна проверка 152-ФЗ, хранение на территории РФ.

## 7. Выводы

Текущий сайт — качественный статический лендинг с хорошим визуальным дизайном (oklch-токены, Tailwind v4, file-based routing). Для превращения в коммерческий продукт необходимо: (1) бэкенд + CRM для заявок, (2) CMS для контента, (3) локализация, (4) перенос на российский хостинг, (5) SEO и аналитика. Все эти задачи в рамках стратегической сессии — рекомендации, не код.
