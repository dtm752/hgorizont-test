# Хрустальный Горизонт

Независимая сборка сайта на React, TanStack Router, Vite и Tailwind CSS. Проект не использует Lovable runtime или закрытые сервисы Lovable.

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

## GitHub Pages

Сайт собирается GitHub Actions из ветки `main`. В репозитории откройте **Settings → Pages → Build and deployment → Source** и выберите **GitHub Actions**.

Публичный адрес: https://dtm752.github.io/khrustalny-gorizont-test/

Vite использует base path репозитория; для прямого открытия внутренних страниц настроен Pages fallback `public/404.html`.

## Медиа и бренд

Изображения и логотип лежат локально в `public/assets/`. В проекте используются локальные копии утверждённого логотипа и фотографий Южного Урала. Ссылки на внутреннее хранилище Lovable удалены из данных сайта.

## Важно

GitHub Pages — временная тестовая площадка. Перед рабочим запуском сайт необходимо перенести на российский хостинг и отдельно проверить требования к хранению и обработке персональных данных.
