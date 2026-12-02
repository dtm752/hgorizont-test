# Хрустальный Горизонт

Независимая сборка сайта на React, TanStack Router, Vite и Tailwind CSS.

## Локальный запуск

Требуется Node.js 22+.

```bash
npm install
npm run dev
```

Проверка production-сборки:

```bash
npm run build
npm run preview
```

## Два адреса: тестовая площадка и боевой сайт

| | Адрес | Индексация |
|---|---|---|
| Тестовая площадка | https://dtm752.github.io/hgorizont-test/ | закрыта (`noindex`, переменная `SITE_TARGET=test` в workflow) |
| Боевой сайт | https://hgorizont.ru | открыта |

Боевой домен задан **в одном месте** — `SITE_URL` в `src/data/site-data.ts`. От него
считаются canonical, `og:url`, JSON-LD и адреса на карте записей. Хост нигде больше
не хардкодится — это проверяет тест `canonical URLs are built from SITE_URL`.
Смена домена = правка одной константы (+ `public/sitemap.xml`, который статичен).

Тестовая сборка получает `<meta name="robots" content="noindex,nofollow">`, поэтому
копия на GitHub Pages не конкурирует с боевым сайтом. Включается переменной окружения:

```bash
SITE_TARGET=test npm run build
```

## GitHub Pages

Сайт собирается GitHub Actions из ветки `main`. В репозитории откройте
**Settings → Pages → Build and deployment → Source** и выберите **GitHub Actions**.

Vite использует base path `/hgorizont-test/`. Fallback для прямого открытия внутренних
страниц (`dist/404.html`) генерируется сборкой из того же base — вручную править не нужно.

## Медиа и бренд

Изображения и логотип лежат локально в `public/assets/`. Шрифты — в `src/assets/fonts`
(ссылки в CSS относительные, base подставляет Vite). В проекте используются локальные
копии утверждённого логотипа и фотографии Южного Урала из архива владельца.

Полезные скрипты:

- `node scripts/fetch-vk-wall.mjs` — собрать превью фотографий со стены VK;
- `node scripts/install-photo.mjs <url> <имя> [ширина]` — поставить фото на сайт (JPEG + WebP 400/800/1200);
- `node scripts/generate-logo-assets.mjs` — пересобрать версии логотипа и обложку соцсетей.

## Важно

GitHub Pages — временная тестовая площадка. Перед рабочим запуском сайт нужно перенести
на российский хостинг и отдельно проверить требования к хранению и обработке
персональных данных. Полный разбор рисков и приоритетов — в
[docs/critical-audit.md](docs/critical-audit.md).
