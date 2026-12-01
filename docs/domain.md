# Домен для боевого сайта

**Дата:** 01.12.2026.
**Задача:** короткий, красивый домен; пока используется как заглушка в
`canonical`, `og:url`, `sitemap.xml` и JSON-LD.

## Рекомендация

**`hgorizont.ru`** — «Х-Горизонт», 10 символов, читается по телефону однозначно,
без дефисов и двойных согласных, напрямую отсылает к названию.

Запасной: **`goryreki.ru`** — «Горы. Реки. Люди.» из подписи логотипа. Длиннее
на слух, зато смысловой и легко диктуется.

## Варианты и оценка

| Домен | Длина | Плюсы | Минусы |
|---|---|---|---|
| `hgorizont.ru` | 10 | коротко, отсылка к бренду, без дефиса | «h» без расшифровки на слух |
| `goryreki.ru` | 10 | слоган бренда, легко запоминается | не содержит названия компании |
| `crystal-horizon.ru` | 18 | полный перевод названия | длинно, дефис, легко ошибиться |
| `hristal.ru` | 10 | коротко | читается как «христал», неверная ассоциация |
| `hrustal.ru` | 9 | коротко | «hrustal» не читается по-русски |
| `khrustalny.ru` | 13 | точное имя | длинно, сложная транслитерация |
| `hgorizont.com` | 10 | то же имя в .com | не российская зона для боевого сайта |
| `gorizont.guru` | 13 | зона «экспертности» | нестандартная зона, дороже доверия |

## Ловушки, которые мы обошли

1. **Транслитерация.** `hrustalny` / `hristal` / `khrustalny` — три разных
   написания одного слова; клиент не угадает.
2. **Дефисы.** `crystal-horizon.ru` диктуется плохо и теряется при наборе.
3. **Двойные согласные.** `khrustalny` с `kh` и `yy` почти всегда вводят с
   ошибкой.
4. **Похожие бренды.** Перед покупкой проверить сходство с существующими
   туристическими брендами, чтобы не получить претензию.

## Что уже заменено в проекте

Домен подставляется одной строкой в `src/data/site-data.ts` (`SITE_URL`), но
абсолютные адреса пока продублированы в восьми файлах маршрутов, в `index.html`
и в `public/sitemap.xml`. При смене домена менять всё перечисленное:

- `src/data/site-data.ts` — `SITE_URL`, `OG_IMAGE`;
- `src/components/StructuredData.tsx` — `SITE`;
- `index.html` — `og:url`, `og:image`, `twitter:image`;
- `src/routes/index.tsx`, `en.tsx`, `booking.tsx`, `offer.tsx`, `privacy.tsx`,
  `napravleniya.tsx`, `marshrut-yalangas.tsx`, `marshrut-aigir.tsx`,
  `marshrut-yandyk.tsx` — `og:url` и `canonical`;
- `public/sitemap.xml` — все `<loc>`.

Команда замены (Node, без внешних зависимостей):

```bash
node -e "const fs=require('fs'),p=require('path');const O='https://old.ru',N='https://hgorizont.ru';const walk=d=>fs.readdirSync(d,{withFileTypes:true}).forEach(e=>{const f=p.join(d,e.name);e.isDirectory()?walk(f):(f.endsWith('.tsx')||f.endsWith('.ts')||f.endsWith('.html')||f.endsWith('.xml'))&&fs.writeFileSync(f,fs.readFileSync(f,'utf8').split(O).join(N))});['src','public'].forEach(walk);"
```

## Что проверить перед покупкой

1. Занятость домена и его история (не должно быть «токсичной» истории).
2. Регистратор и возможность оплаты из РФ; привязка к российскому хостингу.
3. SSL-сертификат (Let's Encrypt достаточно).
4. Почта на домене, если нужна (`info@`).
5. Перенастройка: `canonical`, редиректы со старого адреса, новый `sitemap.xml`
   в Яндекс.Вебмастере и Google Search Console.
