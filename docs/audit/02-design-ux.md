## Вердикт

Визуально это заметно дороже, чем 90 % локальных турфирм: палитра из oklch, локальная уральская фотография, редакционные заголовки и единый «каменный» язык собраны в цельную систему. Коммерческим продуктом это ещё не стало по трём причинам: фирменные шрифты физически не загружаются (404 при текущем base), путь к заявке заканчивается копированием текста в буфер и нигде не сохраняет контакт клиента, а акцентный бирюзовый цвет ниже WCAG AA во всех текстовых применениях. Сильнее всего мешает первое — без Cormorant / Golos вся типографика падает в Georgia и system-ui, то есть в «дешёвый» вид по умолчанию.

## Блокеры (severity: blocker)

**B1. 14 из 14 @font-face отдают 404 — фирменная типографика не работает.**
`src/styles.css:259-350` — абсолютные пути `/khrustalny-gorizont-test/assets/fonts/…`, а `vite.config.ts:9` base `/hgorizont-test/` (репозиторий `dtm752/hgorizont-test`); в собранном `dist/assets/index-Dre6JEkW.css` те же старые пути. Favicon — `index.html:12`, SPA-фолбэк — `404.html:1` (редирект на старый base).
Fix: перенести woff2 в `src/assets/fonts/` и ссылаться относительным `url("./assets/fonts/…")` — Vite сам подставит base и хеш; favicon через `import.meta.env.BASE_URL`. Никогда не хардкодить base в CSS.

**B2. Заявка не оставляет контакта — главный конверсионный экран теряет лида.**
`src/components/RequestBuilder.tsx:24-53` собирает текст и делает `navigator.clipboard.writeText`; поля телефона/почты нет вообще (`:130-145` — только имя и комментарий). Мобильная кнопка «Собрать заявку» (`MobileActionBar.tsx:29-35`) ведёт на страницу с инструкцией «скопируйте → вставьте в VK». При отказе клипборда срабатывает `catch { setCopied(false) }` — молча, без объяснения и без `aria-live`.
Fix: поле телефона + отправка ссылкой `https://t.me/share/url?text=${encodeURIComponent(message)}`; `aria-live="polite"` на статус. Кардинально — форма на Cloudflare Worker/Formspree: «заявка без канала» = потерянный лид.

**B3. Обход навигации и язык страницы — WCAG 2.4.1 и 3.1.2 на каждой странице.**
Skip-link есть только в `index.tsx:51-56`, `id="main"` — только `index.tsx:60`; на `marshruty.tsx:83`, `guide.tsx:82`, `booking.tsx:38`, `zima.tsx:95`, `marshruty.$slug.tsx:105` его нет. Плюс `en.tsx` рендерит английский текст внутри `<html lang="ru">` (`index.html:2`, смены lang в коде нет), а `src/lib/error-page.ts:3` — `<html lang="en">` на русском сайте.
Fix: skip-link и `<main id="main">` — в общий layout (`__root.tsx`) или в `SiteHeader`; на `/en` выставлять `document.documentElement.lang = "en"` в эффекте и в `head()`.

## Высокий приоритет

**H1. Бирюзовый как цвет текста ниже AA (главный визуальный акцент).**
`--turquoise: oklch(0.565 0.092 198)` (`styles.css:113`) используется как текст в 63 `editorial-eyebrow` и мелких ссылках (`index.tsx:74,148,173`, `marshruty.$slug.tsx:110`). Замеры: 3.74:1 на `stone-surface`, 4.03:1 на `background`, 4.31:1 на `card` — при кегле 11.2 px норма 4.5:1.
Fix: новый токен `--accent-ink: oklch(0.52 0.085 198)` (#10787b — 4.53:1 на stone-surface, 5.22:1 на card) для текста; `--turquoise` оставить заливкам и иконкам.

**H2. Шесть формулировок одного действия и три разных «главных» кнопки.**
18×`bg-primary`, 15×`bg-turquoise`, 1×`bg-sand`: `SiteHeader.tsx:132`, `index.tsx:89`, `index.tsx:565`, `marshruty.$slug.tsx:128`, `RouteDetailPage.tsx:50`. Лейблы: «Собрать заявку», «Спросить про выезд», «Уточнить ближайший выезд», «Записаться на поход», «Обсудить сплав», «Встать в лист ожидания». Ховер `bg-primary … hover:bg-turquoise` (`index.tsx:367`) меняет пару цветов и даёт 4.07:1.
Fix: один `Button` на cva: `primary` = `bg-primary text-primary-foreground hover:bg-primary/90`; `accent` только на тёмном фоне; все лейблы → «Собрать заявку».

**H3. Шапка съедает 109 px на мобильном и ~130 px на десктопе, плюс 60 px снизу.**
`SiteHeader.tsx:53-54` (sticky) + `:69` логотип `h-[64px] sm:h-[80px]` + `:159-170` полоса с цитатой Месснера внутри sticky на всех страницах + `MobileActionBar.tsx:11`. На экране 667 px остаётся ~498 px контента, а hero `min-h-[640px]` (`index.tsx:62`) не влезает целиком — первый экран вообще не показывает, что сайт продаёт.
Fix: цитату — только в hero главной, из sticky убрать; логотип `h-14 sm:h-16`; панель снизу — `pb-[max(0.5rem,env(safe-area-inset-bottom))]`.

**H4. 12 страниц авторских маршрутов без единой фотографии.**
`marshruty.$slug.tsx:106-141` — текстовый hero, `Picture` не импортирован; при этом однодневные маршруты (`RouteDetailPage.tsx:20-63`) имеют полноэкранный hero и скрим. Два шаблона на одну сущность → разное качество и разная логика CTA.
Fix: свести к `RouteDetailPage`, добавить `Picture`-hero (готовые имена в `site-data.ts:8-33`) + 2–3 кадра галереи; заголовок `text-4xl sm:text-6xl`.

**H5. Микротипографика: 23 вхождения `text-[10px]`, рваная сетка кеглей, отрицательный трекинг на кириллице.**
`index.tsx:219` (номер на фото), `FormatComparison.tsx:41` (сезон), `SiteHeader.tsx:164`, `index.tsx:102` — 10–11 px uppercase с трекингом 0.16–0.2em. `tracking-tight` на display-заголовках (`index.tsx:77`, `RouteDetailPage.tsx:39`) при узких засечках Cormorant даёт слипание «й/щ/ж».
Fix: минимум 12 px для uppercase-метаданных; `tracking-tight` → `tracking-normal` на кириллических h1/h2; единый масштаб h1 `text-4xl sm:text-6xl`, h2 `text-3xl sm:text-4xl` (сейчас h2 встречается как 2xl, 3xl, 4xl и 5xl).

**H6. Лайтбокс галереи недоступен с клавиатуры и скринридера.**
`PhotoGallery.tsx:66-72` — `role="dialog" aria-modal="true"` без переноса фокуса, без focus-trap, без `aria-labelledby`, без блокировки прокрутки: Tab уходит в контент под оверлеем, экранный диктор не узнаёт об открытии. Плитки (`:45`) не сообщают, что открывают просмотр.
Fix: сохранять/возвращать `previousFocus`, ставить фокус на «Закрыть», `document.body.style.overflow = "hidden"`, `aria-label={"Открыть фото: " + caption}`; `@radix-ui/react-dialog` уже в зависимостях.

## Средний приоритет

**M1. Двойные @font-face без `unicode-range` — половина файлов мёртвая, покрытие глифов ломается.**
`styles.css:254-323` объявляет 5 пар с одинаковыми descriptors. В CSS выигрывает последнее правило: для 500 normal это `co3b…p3tKgS4` (306 глифов, 197 latin-ext, 0 кириллицы), кириллический `co3Z…FmSq17w` (120 кириллических) проигрывает; для 600 — наоборот. Weight 400 normal не объявлен вовсе → цитата в шапке (`SiteHeader.tsx:161`) рендерится Georgia.
Fix: по одному файлу на subset с `unicode-range` или один variable-font (2 файла вместо 10, ~130 КБ экономии).

**M2. Границы полей не проходят 1.4.11: 1.30:1.**
`styles.css:106-107` `--border/--input: oklch(0.885 0.014 185)` → 1.30:1 к `background`, 1.39:1 к `card`; поля конструктора (`RequestBuilder.tsx:80,104,143,160`) держатся только на этой рамке.
Fix: `--input: oklch(0.64 0.02 190)` (#7f908f — 3.08:1); глобальный `input, select, textarea:focus-visible { outline: 2px solid var(--ring); outline-offset: 2px }` — сейчас в `styles.css:193-198` только `a/button/summary`.

**M3. Мёртвые токены и остатки шаблона.**
`styles.css:134-168` — `.dark` со стоковыми shadcn-цветами (264° индиго/zinc), хотя переключателя темы в коде нет; `--chart-1…5`, `--sidebar-*` (`:119-131`) не используются ни разу; `--radius: 0.25rem` (`:87`) не применён (все карточки квадратные, `rounded-md` остался только в `__root.tsx:17,30`); `facet-accent` (`:249-251`) — 0 вхождений.
Fix: либо удалить, либо довести: `.dark` с теми же брендовыми oklch (204°/198°), карточки — осознанно `rounded-none` без мёртвой шкалы радиусов.

**M4. Два конкурирующих идиома карточек.**
Hairline `gap-px border border-border bg-border` — `FormatComparison.tsx:30`, `TrustSection.tsx:33`, `marshruty.tsx:180`, `guide.tsx:136`; обычная рамка на каждой карточке — `index.tsx:195`, `marshruty.tsx:118`, `index.tsx:321`. Плюс eyebrow «Кому не подходит» — `text-muted-foreground` (`marshruty.$slug.tsx:195`), хотя все остальные 63 eyebrow бирюзовые.
Fix: один `<CardGrid>`/`<Card>` с флагом hairline; eyebrow всегда `text-accent-ink`.

**M5. Изображения вне пайплайна `Picture`.**
`zima.tsx:134-138,167-170` — `<img src="assets/img/gallery-11.jpg">`: относительный путь (сломается на `/zima/`), нет `srcSet`, нет `width/height`, 182 КБ JPEG вместо ~40 КБ WebP. `guide.tsx:86-91` — JPEG 960 px, `loading="eager"`, без размеров → CLS. `Picture` уже умеет 400/800/1200w WebP (`site-data.ts:36-50`).
Fix: `<Picture name="gallery-11" sizes="(min-width:1024px) 60vw, 100vw" width={1280} height={800} />`, для портрета гида — `sizes="(min-width:1024px) 40vw, 100vw"`.

**M6. Якорь заявки целится с перелётом 224 px.**
`styles.css:176-178` `scroll-padding-top: 8rem` (128 px) + `scroll-mt-24` (96 px) на `#request` (`RequestBuilder.tsx:58`) складываются: после перехода заголовок формы прижат вниз, видна только половина первого поля (видимая область на телефоне ≈500 px).
Fix: оставить что-то одно — `html { scroll-padding-top: 7rem }`, `scroll-mt-0` на секции; убрать `scroll-mt-24` из `marshruty.tsx:118`, `programmy.tsx:186`, `napravleniya.tsx:111`.

## Контраст и доступность

Метод: oklch → линейный sRGB → относительная яркость по WCAG 2.1, попарно с учётом альфы. Ниже — скомпилированные hex-значения токенов.

- `text-muted-foreground` (#4f6768) на `background` (#f3f7f5) — **5.59:1, PASS**; на `card` 5.97:1; на `stone-surface` 5.18:1; на `stone-warm` 5.31:1. Основной серый текст в норме.
- `turquoise` (#148689) на `graphite` (#00262a) — **3.66:1, FAIL** для текста (нужно 4.5:1), проходит только как UI-элемент (3:1). На светлом: 4.31:1 на card, 4.03:1 на background, 3.74:1 на stone-surface — FAIL везде, где бирюзовый работает текстом 11–12 px.
- Текст на CTA: `accent-foreground` (#fafcfc) на `turquoise` — **4.25:1, FAIL** при 14 px (`index.tsx:89`, `marshruty.$slug.tsx:257`); ховер `primary-foreground` (#f3f8f6) на `turquoise` — **4.07:1, FAIL**.
- `destructive` (#d02b31) на `stone-surface` — 4.41:1, FAIL, и сам красный выпадает из палитры (204°/198°/86°); применён к пункту «Проекты» в шапке (`SiteHeader.tsx:48`).
- Границы: `border` (#d0dcda) на `background` — 1.30:1, на `card` — 1.39:1, FAIL (1.4.11 требует 3:1 для границ полей).
- Проходит: `graphite-foreground` (#e9f2f0) на `graphite` — 14.07:1, `/85` — 10.46:1, `/80` — 9.40:1; `sand` (#d4c4a3) на `graphite` — 9.30:1; `turquoise-soft` (#87cbc7) на `graphite` — 8.65:1; фокус-кольцо `turquoise` на фоне — 4.03:1 (≥3:1 для 1.4.11 — норма).
- Aria-label перепутаны местами: русский сайт получает английские подписи — `SiteHeader.tsx:78` («Primary navigation»), `:106` («Language»), `:150` («Toggle navigation menu»), `:175` («Mobile navigation»); причина в `ru.json` (`header.mainNavigation`, `header.mobileNavigationRu`, `header.languageChoice`).
- Alt логотипа дублирует `aria-label` ссылки (`SiteHeader.tsx:55-73`, `SiteFooter.tsx:24-42`) — имя читается дважды: «Хрустальный Горизонт — на главную, Хрустальный Горизонт. Горы. Реки. Люди.»
- Нет `aria-live` на смене «Заявка скопирована» (`RequestBuilder.tsx:179-184`); у нижней панели нет `env(safe-area-inset-bottom)` (`MobileActionBar.tsx:11`).

## Что уже работает

1. **Палитра и система.** 63 `editorial-eyebrow`, скрим `hero-scrim` (`styles.css:214-227`), `crystal-divider`, hairline-сетки — один визуальный язык на 13 маршрутах; тёмные секции по контрасту образцовые (8.65–14.07:1 по замерам).
2. **Фотографии — свои и с пайплайном.** 24 локальных изображения в `public/assets/img`, 91 WebP-вариант, 12 кадров галереи с осмысленными alt (`site-data.ts:340+`); `Picture` отдаёт `srcSet` 400/800/1200w, `sizes`, JPEG-фолбэк и `fetchPriority` для hero (`Picture.tsx:32-44`).
3. **Контентная честность и структура.** Блок «Кому не подходит» (`marshruty.$slug.tsx:195-205`), «Из чего складывается стоимость» (`booking.tsx:54-108`), FAQ с `aria-expanded`/`aria-controls` (`FaqSection.tsx:34-59`), `prefers-reduced-motion` (`styles.css:201-212`), `text-balance` на цитате (`SiteHeader.tsx:161`).
4. **Тактильность и фокус.** Тач-таргеты 44 px в шапке (`min-h-11`, `SiteHeader.tsx:139-155`), фокус-кольцо с `outline-offset: 3px` (`styles.css:193-198`), иконки декоративны с `aria-hidden` (`FaqSection.tsx:44-48`), мобильная панель действий снимает вопрос «где кнопка» — 1 тап до заявки с любой страницы.
