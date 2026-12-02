# SEO-аудит «Хрустальный Горизонт» — критика под топ-10

## Вердикт

В текущем виде сайт в топ-10 не попадёт ни в Яндексе, ни в Google: это SPA, у которого на каждый глубокий URL GitHub Pages отдаёт HTTP 404 и пустой `<div id="root"></div>`, а canonical/sitemap указывают на хост, не совпадающий с `base` сборки. Яндекс JS-контент такого объёма надёжно не индексирует, Google — индексирует ограниченно и не для страниц со статусом 404. После перехода на пререндер/SSG и создания посадочных под «сплав по Белой» и «экскурсии Белорецк» низкоконкурентные «Айгир» и «Ялангас» реалистичны за 2–4 месяца, «Белорецк» и «туризм Южный Урал» — за 6–12 месяцев и только с локальными сигналами вне сайта.

## Блокеры (severity: blocker)

- **B1. Три разных адреса сайта в одном проекте → canonical на чужой хост.** `vite.config.ts:8` — `base: "/hgorisont-test/"`; все canonical/og:url/JSON-LD жёстко зашиты как `https://hgorizont.ru/...` (`src/routes/index.tsx:43`, `src/data/site-data.ts:53`); `index.html:12` — favicon из `/khrustalny-gorizont-test/`; `public/404.html:1` — редирект на `/khrustalny-gorizont-test/?p=`. Sitemap отдаёт 27 URL `hgorizont.ru`, которых на GitHub Pages нет, а каждая страница объявляет canonical на другой хост. Для поисковика это либо canonical-конфликт, либо страницы-клоны, а не самостоятельные документы: ранжировать нечего.
- **B2. На каждый глубокий URL отдаётся HTTP 404.** Единственный HTML на диске — `dist/index.html` (собран) с пустым `<div id="root"></div>`; GH Pages на `/marshrut-aigir` отдаёт `404.html`, который JS-редиректом уводит на `/?p=...`, а путь восстанавливает уже `src/main.tsx:10-14` в браузере. Статус ответа остаётся 404, тело — «Загрузка…». Google такие URL помечает как not found и не индексирует, Яндекс — тем более. Плюс `base` в `404.html` (`/khrustalny-gorizont-test/`) не совпадает с `base` в `vite.config.ts` (`/hgorisont-test/`) → редирект ведёт в никуда.
- **B3. В проекте нет механизма пререндера.** `package.json:4-14` — только `build: vite build`; в `devDependencies` нет ни SSG-плагина, ни prerender-скрипта. Весь контент, включая `head()` с title/canonical и JSON-LD из `StructuredData`, существует только после исполнения JS. Ни одной HTML-страницы с текстом, H1 и title маршрута на диске нет — это корень B2 и главная причина, по которой весь остальной SEO-каркас сейчас не работает.

## Высокий приоритет (severity: high)

- **Половина семантики не имеет посадочной страницы.** «Сплав по Белой» живёт только как якорь `#river` на главной (`src/routes/index.tsx:264-299`) — без URL, title и H1; под «экскурсии Белорецк», «что посмотреть в Белорецке», «туризм Белорецк» страниц нет вовсе (grep по `src/routes`: «Белорецк» встречается лишь в текстах и description, в title — только `marshrut-yalangas.tsx:10`). → Создать `/splavy-po-beloy`, `/ekskursii-beloretsk`, `/chto-posmotret-v-beloretske` со своим head() и H1.
- **FAQPage-разметка расходится с HTML.** `src/components/StructuredData.tsx:35-41` объявляет все `FAQ_RU`, а `src/components/FaqSection.tsx:51-60` рендерит ответ только для открытого пункта (`{isOpen && ...}`). Ответы 2–N отсутствуют в DOM. → Google требует видимый контент: снять условие, держать ответы в HTML (скрывать через `hidden`/CSS, а не размонтированием).
- **У money-страниц Айгир/Ялангас/Яндык нет JSON-LD вообще.** `src/routes/marshrut-aigir.tsx`, `marshrut-yalangas.tsx`, `marshrut-yandyk.tsx` — только `head()` meta, `StructuredData` не импортируется. → Добавить `TouristTrip` с `url`, `geo`, `offers`/`priceSpecification` и `itinerary` (готовые данные уже есть в `site-data.ts:150-171`).
- **robots.txt не заявляет sitemap.** `public/robots.txt:1-14` — 14 строк, директива `Sitemap:` отсутствует, секции для Яндекса нет, при этом sitemap лежит рядом (`public/sitemap.xml`). → Добавить `Sitemap: https://<хост>/sitemap.xml` и `User-agent: Yandex` с `Disallow` на `/booking`.
- **Нет hreflang, а `/en` отдаётся с `lang="ru"`.** `src/routes/en.tsx:42` объявляет canonical `/en`, но пары alternate `ru`/`en`/`x-default` нет ни в одном файле; `index.html:2` жёстко задаёт `<html lang="ru">`, и `document.documentElement.lang` не меняется нигде (`src/i18n.ts:38-43` переключает только i18next). → Пары hreflang в `head()` обеих страниц + установка `lang` на/после навигации.
- **Title/H1 не содержат коммерческих ключей.** Все title — брендовые с суффиксом «— Хрустальный горизонт» (`marshruty.tsx:11`, `napravleniya.tsx:10`, `zima.tsx`), слова «походы», «туризм», «экскурсии» не встречаются ни в одном title; главная — «Хрустальный Горизонт — путешествия по Южному Уралу» (`index.tsx:22`), а её H1 — слоган «Открывай Южный Урал. Открывай больше.» (`index.tsx:77-80`), «Белорецк» только в мелком span ниже (`index.tsx:103`). → Переписать title/H1 под запросы, бренд — в хвост.

## Средний приоритет (severity: medium)

- **LocalBusiness без geo и часов работы.** `index.html:48-53`: только `address`, нет `geo`/`GeoCoordinates`, нет `openingHoursSpecification`, `sameAs` — лишь VK и orgs.biz (`index.html:58-61`). → Добавить координаты Белорецка, часы, ссылки на Яндекс.Карты и 2ГИС: без них локальная выдача не подхватит организацию.
- **Контент страниц привязан к порядку массива.** `marshrut-aigir.tsx:5` — `DAY_ROUTES[1]`, `marshrut-yalangas.tsx:5` — `DAY_ROUTES[0]`. Перестановка элементов в `site-data.ts:136` молча подменит контент при неизменном canonical → рассинхрон «URL ↔ тема» и каннибализация с `/marshruty/$slug`. → Искать по `slug`, а не по индексу.
- **`/napravleniya` рассогласована с запросом.** `napravleniya.tsx:10` — title «Проекты — Хрустальный горизонт», хотя URL и раздел про направления; текста про регион/туризм в заголовке нет. → Title «Направления и форматы туризма на Южном Урале из Белорецка».
- **Перелинковка: меню ведёт на якоря, а не на страницы.** `src/components/SiteHeader.tsx:26-43` — 6 из 7 пунктов ведут на `/#routes`, `/#river`, `/#multiday`, `/#guide`, `/#approach`, `/#faq`; страницы 12 маршрутов `/marshruty/$slug` не имеют ни одной сквозной ссылки (`SiteFooter.tsx` линкует только хабы). → Глубина обхода 3+ клика, вес не перетекает на карточки маршрутов.
- **Микроразметка трёх туров на главной вместо страниц.** `StructuredData.tsx:14-33` объявляет `TouristTrip` для всех `DAY_ROUTES` на главной, и те же туры имеют собственные URL (`/marshrut-aigir` и т.д.) без своей разметки → разметка конкурирует сама с собой. → Оставить на главной `ItemList` со ссылками, `TouristTrip` — на страницах маршрутов.
- **`?p=` создаёт дубли главной с кодом 200.** `main.tsx:9-14` восстанавливает путь на клиенте, но серверный ответ на `/?p=%2Fmarshrut-aigir` — это главная с canonical главной. → `Clean-param` в robots.txt для Яндекса и noindex-заглушка до восстановления.

## Карта запросов

| Запрос | Какая страница должна отвечать | Что мешает сейчас |
|---|---|---|
| Белорецк | `/` (главная, H1 и title с городом) | `index.tsx:22` — title без «Белорецк»; H1 (`:78`) — слоган; город только в мелком span (`:103`); нет справочной страницы о городе |
| походы Белорецк | `/marshruty` | `marshruty.tsx:11` — «Авторские маршруты», слова «походы» в title нет; контент только после JS |
| туризм Южный Урал | `/napravleniya` | `napravleniya.tsx:10` — title «Проекты», не совпадает ни с URL, ни с запросом; текста про регион в заголовках нет |
| туризм Белорецк | нет страницы | Ни одного title со словом «Белорецк»/«туризм» во всём `src/routes` |
| экскурсии Белорецк | нет страницы | Слова «экскурси» нет ни в одном title/URL/`head()` проекта |
| сплав по Белой | нет URL; якорь `#river` на `/` (`index.tsx:264`) | Нет title, H1 и canonical; сезонный ответ спрятан в аккордеон FAQ (`site-data.ts:549`, `FaqSection.tsx:51`) |
| Айгир | `/marshrut-aigir` | Canonical на чужой хост + HTTP 404 на этом URL; JSON-LD на странице нет; в title нет «Белорецк» |
| Ялангас | `/marshrut-yalangas` | То же + контент завязан на `DAY_ROUTES[0]` (`marshrut-yalangas.tsx:5`) |
| что посмотреть в Белорецке | нет страницы | Нет информационного гайда по окрестностям; `#gallery` на главной (`index.tsx:491`) — не замена |

## Что уже хорошо

- **Каркас метаданных сделан аккуратно:** у всех роутов, кроме `__root.tsx`, есть `head()` с title, description, og:url и canonical (`marshruty.tsx:9-32`, `zima.tsx:8-30`, `marshruty.$slug.tsx:14-36` с динамическим canonical) — это ровно то, что нужно пререндеру, менять логику не придётся.
- **Статическая OG-разметка и базовый JSON-LD видны без JS:** `index.html:18-78` содержит og:*, twitter:card и `LocalBusiness`+`TouristInformationCenter` с телефоном, адресом и `sameAs` на VK и orgs.biz; решение осознанное — комментарий `index.html:13-17` прямо объясняет, что VK/Telegram не исполняют JS.
- **Микроразметка не ограничена главной:** `Person` с `knowsAbout` на `/guide` (`guide.tsx:53-72`), `Service` на `/programmy`, `/napravleniya`, `/zima`, `TouristTrip` + `ItemList` на `/marshruty` и `/marshruty/$slug` (`marshruty.$slug.tsx:42-60`).
- **Технический фундамент живой:** basepath роутера выводится из `BASE_URL` (`router.tsx:9`), есть `.nojekyll`, sitemap со всеми 27 URL и абсолютными адресами, robots.txt без запретов на контент, изображения в WebP с `srcset`/`width`/`height` (`Picture.tsx`, `site-data.ts:36-50`) — Core Web Vitals не приносятся в жертву.
