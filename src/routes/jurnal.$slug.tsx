import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Calendar, Users, Clock } from "lucide-react";
import { CONTACTS, SITE_URL } from "@/data/site-data";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

interface Post {
  slug: string;
  title: string;
  date: string;
  category: string;
  excerpt: string;
  readTime: string;
  content: string;
}

const POSTS: Record<string, Post> = {
  "podgotovka-k-pervomu-vyezdu": {
    slug: "podgotovka-k-pervomu-vyezdu",
    title: "Подготовка к первому выезду: что взять, чего не бояться",
    date: "2026-11-20",
    category: "Для новичков",
    excerpt:
      "Первый поход в горы — не про экипировку за 100 тысяч, а про комфортные ботинки, слои и умение пользоваться термосом. Чек-лист для тех, кто едет с нами впервые.",
    readTime: "5 мин",
    content: `
      <p class="mt-4 text-sm leading-relaxed">
        Многие приходят в горы впервые и думают, что им нужна профессиональная
        экипировка за сотни тысяч рублей. На самом деле — нет. Главное правило:
        <strong>одевайтесь по слоям, берите удобную обувь и термос</strong>.
      </p>

      <h2 class="mt-8 text-2xl font-semibold">Что точно понадобится</h2>
      <ul class="mt-4 space-y-3 text-sm leading-relaxed">
        <li><strong>Обувь.</strong> Разношенные треккинговые ботинки или удобные кроссовки с хорошим протектором. Новые ботинки на маршруте — гарантированные мозоли.</li>
        <li><strong>Слои.</strong> Базовый слой (футболка/лонгслив), средний (флис/свитер), верхний (ветровка/дождевик). В горах температура меняется за минуты.</li>
        <li><strong>Термос с горячим чаем.</strong> Это не роскошь, а необходимость. На вершине при 0 °C и ветре горячий чай — лучшая мотивация продолжать.</li>
        <li><strong>Палки.</strong> Снимают до 30 % нагрузки с коленей на спуске. Если нет своих — говорите заранее, выдадим.</li>
        <li><strong>Сидка (хоба).</strong> Чтобы не садиться на холодный камень или мокрый 풀.</li>
      </ul>

      <h2 class="mt-8 text-2xl font-semibold">Чего не стоит бояться</h2>
      <ul class="mt-4 space-y-3 text-sm leading-relaxed">
        <li><strong>Темпа.</strong> Мы идём темпом самой медленной части группы. Никто не ждёт, никто не гонится.</li>
        <li><strong>Высоты.</strong> Наши маршруты — до 1 297 м. Это не высотный альпинизм, адаптация не нужна.</li>
        <li><strong>Погоды.</strong> Дождь или туман — часть горного опыта. У нас всегда есть план Б: укороченный маршрут, перенос, привал под навесом.</li>
      </ul>

      <h2 class="mt-8 text-2xl font-semibold">Чек-лист на вечер перед выездом</h2>
      <ul class="mt-4 space-y-2 text-sm leading-relaxed">
        <li>☐ Обувь чистая, сухая, шнурки целые</li>
        <li>☐ Рюкзак собран: вода, перекус, термос, аптечка (личная), документы</li>
        <li>☐ Одежда по слоям сложена в рюкзак (не надета — жарко будет в машине)</li>
        <li>☐ Телефон заряжен, пауэрбанк есть</li>
        <li>☐ Знаете точку и время сбора (придёт заранее в ВК/СМС)</li>
      </ul>

      <p class="mt-8 border-l-2 border-sand bg-sand-soft p-4 text-xs text-foreground/85">
        Есть вопросы? Пишите в <a href="${CONTACTS.vkUrl}" target="_blank" rel="noopener noreferrer" class="underline">ВКонтакте</a> или звоните <a href="${CONTACTS.phonePrimaryHref}" class="underline">${CONTACTS.phonePrimary}</a>. Ответим на всё — лучше спросить заранее, чем удивиться на тропе.
      </p>
    `,
  },
  "pogoda-i-trupa-kak-my-prinyimaem-reshenie": {
    slug: "pogoda-i-trupa-kak-my-prinyimaem-reshenie",
    title: "Погода и тропа: как мы принимаем решение о переносе",
    date: "2026-10-15",
    category: "Безопасность",
    excerpt:
      "Горная погода меняется за минуты. Как гид оценивает прогноз, состояние тропы и реки, и почему перенос — это забота, а не отмена.",
    readTime: "4 мин",
    content: `
      <p class="mt-4 text-sm leading-relaxed">
        В горах погода — главный организатор. Солнце на сборе может смениться грозой на вершине за 20 минут. Моя задача — увидеть это заранее и принять решение, которое сохранит группу в безопасности.
      </p>

      <h2 class="mt-8 text-2xl font-semibold">Что я проверяю перед каждым выездом</h2>
      <ul class="mt-4 space-y-3 text-sm leading-relaxed">
        <li><strong>Прогноз на 3 источника.</strong> Яндекс.Погода, Windy, Gismeteo — смотрю совпадения. Если расхождения — беру худший сценарий.</li>
        <li><strong>Ветер на гребне.</strong> На 1 200 м ветер в 2 раза сильнее, чем в городе. 15 м/с — уже опасность для группы с детьми.</li>
        <li><strong>Гроза.</strong> Любая вероятность грозы на маршруте — автоматический перенос или изменение трассы (спуск в лес, отказ от открытых гребней).</li>
        <li><strong>Состояние тропы.</strong> После дождей курумник становится скользким, переправы размывает. Езжу на разведку или звоню местным.</li>
      </ul>

      <h2 class="mt-8 text-2xl font-semibold">Критерии переноса (жёсткие)</h2>
      <ul class="mt-4 space-y-3 text-sm leading-relaxed">
        <li>Гроза на маршруте — перенос.</li>
        <li>Ветер &gt; 15 м/с на открытом гребне — перенос или смена маршрута на лесной.</li>
        <li>Сильный дождь + низкая температура (риск переохлаждения) — перенос.</li>
        <li>Высокая вода на сплаве (уровень &gt; безопасного) — перенос сплава, замена на пеший маршрут.</li>
      </ul>

      <h2 class="mt-8 text-2xl font-semibold">Критерии корректировки (мягкие)</h2>
      <ul class="mt-4 space-y-3 text-sm leading-relaxed">
        <li>Переменная облачность, небольшой дождь — идём, есть дождевики.</li>
        <li>Туман на вершине — идём, просто не будет панорамы (зато будет атмосфера).</li>
        <li>Холоднее ожидаемого — меняем привал: короче, в лесу, с чаем.</li>
      </ul>

      <h2 class="mt-8 text-2xl font-semibold">Как это сообщается участникам</h2>
      <ul class="mt-4 space-y-3 text-sm leading-relaxed">
        <li>За 24–48 часов — прогноз и предварительное решение в ВК/СМС.</li>
        <li>Утром выезда — финальное «идём / переносим / меняем маршрут».</li>
        <li>На тропе — оперативно, по рации/голосу. Группа всегда в курсе.</li>
      </ul>

      <p class="mt-8 border-l-2 border-sand bg-sand-soft p-4 text-xs text-foreground/85">
        Перенос — это не отмена. Это забота о том, чтобы вы volvieron домой с впечатлениями, а не с переохлаждением. Даты переноса согласовываем индивидуально — обычно ближайшие выходные.
      </p>
    `,
  },
  "yazovaya-tekhnika-zachem": {
    slug: "yazovaya-tekhnika-zachem",
    title: "Языковая техника на маршруте: зачем нам термос и палки",
    date: "2026-09-28",
    category: "Снаряжение",
    excerpt:
      "Треккинговые палки снимают до 30 % нагрузки с коленей, а горячий чай из термоса — лучшая мотивация на вершине. Почему мы настоятельно рекомендуем и то, и другое.",
    readTime: "3 мин",
    content: `
      <p class="mt-4 text-sm leading-relaxed">
        «Зачем мне палки, я же не старик?» — слышу это регулярно. А через час спуска тот же человек говорит: «Спасибо, что настояли». Коротко: палки и термос — это не про комфорт, а про физиологию.
      </p>

      <h2 class="mt-8 text-2xl font-semibold">Треккинговые палки: цифры</h2>
      <ul class="mt-4 space-y-3 text-sm leading-relaxed">
        <li><strong>−30 % нагрузки на колени</strong> на спуске (исследования Journal of Sports Sciences).</li>
        <li><strong>+20 % стабильности</strong> на курумнике и мокром камне — четыре точки опоры вместо двух.</li>
        <li><strong>Равномерная работа мышц.</strong> Руки берут на себя часть работы ног — меньше устаёшь к концу дня.</li>
        <li><strong>Ритм.</strong> Палки задают темп: шаг-толчок, шаг-толчок. Группа идёт синхронно, никто не отстаёт.</li>
      </ul>

      <h2 class="mt-8 text-2xl font-semibold">Термос: не про чай, про выживание</h2>
      <ul class="mt-4 space-y-3 text-sm leading-relaxed">
        <li>На вершине 1 297 м температура может быть на 10–15 °C ниже, чем в Белорецке. Ветер дует сквозь.</li>
        <li>Горячая жидкость внутри = поддержание температуры ядра тела. Холодные руки/ноги — первые признаки переохлаждения.</li>
        <li>Психологический якорь: «ещё 15 минут подъёма — и будет чай». Работает безотказно.</li>
        <li>Что наливать: сладкий чай, морс, какао. Не алкоголь (расширяет сосуды → быстрее теряешь тепло), не чистую воду (не греет так).</li>
      </ul>

      <h2 class="mt-8 text-2xl font-semibold">Что мы выдаём / рекомендуем</h2>
      <ul class="mt-4 space-y-3 text-sm leading-relaxed">
        <li>Палки — выдаём бесплатно (есть в аренде, говорите заранее, рост нужен).</li>
        <li>Термос — ваш личный. Объём 0.5–0.7 л на человека.</li>
        <li>Сидка (хоба) — выдаём, чтобы не сидеть на снеге/камне.</li>
      </ul>

      <p class="mt-8 border-l-2 border-sand bg-sand-soft p-4 text-xs text-foreground/85">
        Палки и термос — дешево, легко, и возвращают вам колени и тепло. Берите — не пожалеете.
      </p>
    `,
  },
  "deti-v-gorah-pervye-gory": {
    slug: "deti-v-gorah-pervye-gory",
    title: "Дети в горах: маршрут «Первые горы» и возрастные пороги",
    date: "2026-09-10",
    category: "Семейный отдых",
    excerpt:
      "С какого возраста можно в горы, что брать ребёнку, как мы строим темп и почему родители идут вместе. Опыт семейных выездов 2026 года.",
    readTime: "6 мин",
    content: `
      <p class="mt-4 text-sm leading-relaxed">
        «С какого возраста можно брать ребёнка в горы?» — самый частый вопрос родителей. Короткий ответ: <strong>от 7 лет на маршруте «Первые горы»</strong>, если ребёнок ходит в садик/школу и не болеет хронически. Но есть нюансы.
      </p>

      <h2 class="mt-8 text-2xl font-semibold">Возрастные пороги</h2>
      <ul class="mt-4 space-y-3 text-sm leading-relaxed">
        <li><strong>7–9 лет</strong> — только «Первые горы» (Яндык, мягкий подъём) или «Вкус Урала» (короткая тропа + костёр). Родитель обязан идти рядом.</li>
        <li><strong>10–13 лет</strong> — можно Ялангас с квадро-заброской (меньше ходьбы) или Айгир (если ребёнок спортивный).</li>
        <li><strong>14+</strong> — все пешие маршруты, сплавы (с родителем), многодневки.</li>
        <li><strong>Младше 7 лет</strong> — только по индивидуальному согласованию, если родители сами туристы и знают возможности ребёнка.</li>
      </ul>

      <h2 class="mt-8 text-2xl font-semibold">Что отличает детский выезд от взрослого</h2>
      <ul class="mt-4 space-y-3 text-sm leading-relaxed">
        <li><strong>Темп.</strong> Идём по самому медленному ребёнку. Никаких «давай быстрее».</li>
        <li><strong>Привалы чаще.</strong> Каждые 30–40 минут: чай, перекус, игра, осмотр жучков/камней.</li>
        <li><strong>Родитель — главный помощник.</strong> Гид отвечает за безопасность группы, родитель — за состояние своего ребёнка (одежда, еда, настроение, туалет).</li>
        <li><strong>Снаряжение.</strong> У ребёнка должны быть СВОИ удобные ботинки, флис, ветровка, шапка, перчатки — даже летом. Рюкзак ребёнка: вода, перекус, шапка, дождевик (всё своё).</li>
      </ul>

      <h2 class="mt-8 text-2xl font-semibold">Документы и согласия</h2>
      <ul class="mt-4 space-y-3 text-sm leading-relaxed">
        <li>Договор/оферта подписывает родитель.</li>
        <li>Согласие на обработку ПДн ребёнка (152-ФЗ).</li>
        <li>Медицинское заключение «здоров для пеших нагрузок» — желательно, но не обязательно (на усмотрение родителя).</li>
        <li>Страховка на ребёнка — если есть полис ДМС/ВСК с покрытием спорта — отлично, если нет — обсуждаем D3.</li>
      </ul>

      <h2 class="mt-8 text-2xl font-semibold">Опыт 2026: что сработало</h2>
      <ul class="mt-4 space-y-3 text-sm leading-relaxed">
        <li>Семьи с детьми 8–12 лет на Яндыке — все дошли, никто не плакал, все хотели ещё.</li>
        <li>Квадро-заброска на Ялангас — дети 7–9 лет проехали на квадро, пешая часть 1.5 км — всем по силам.</li>
        <li>«Вкус Урала» — коробок с башкирскими продуктами на привале = лучшая мотивация для детей.</li>
      </ul>

      <p class="mt-8 border-l-2 border-sand bg-sand-soft p-4 text-xs text-foreground/85">
        Хотите поехать с ребёнком? Пишите — обсудим возраст, подготовку, выберем маршрут. <a href="${CONTACTS.vkUrl}" target="_blank" rel="noopener noreferrer" class="underline">ВКонтакте</a> | <a href="${CONTACTS.phonePrimaryHref}" class="underline">${CONTACTS.phonePrimary}</a>
      </p>
    `,
  },
  "splav-po-beley-chto-nuzhno-znat": {
    slug: "splav-po-beley-chto-nuzhno-znat",
    title: "Сплав по реке Белой: что нужно знать перед первой водой",
    date: "2026-08-20",
    category: "Сплавы",
    excerpt:
      "Сплав исполняет партнёр — условия, снаряжение и безопасность на воде уточняются с ним. Что включено, чем одеться и как проходит день на реке.",
    readTime: "5 мин",
    content: `
      <p class="mt-4 text-sm leading-relaxed">
        Важно сразу: <strong>сплав по реке Белой исполняет наш партнёр</strong>. Мы организуем группу, трансфер до воды и взаимодействие с клиентом, но на воде — инструктора и снаряжение партнёра. Условия, цены и безопасность на воде уточняются с ним напрямую.
      </p>

      <h2 class="mt-8 text-2xl font-semibold">Что включено (стандарт партнёра)</h2>
      <ul class="mt-4 space-y-3 text-sm leading-relaxed">
        <li>Гребешков/кайков/рафтов (зависит от участка и уровня воды).</li>
        <li>Спасательные жилеты — обязательны для всех, выдаются на месте.</li>
        <li>Каски — на сложных участках (’Arский камень’ и ниже).</li>
        <li>Инструктаж перед водой (переворот, работа веслом, команды).</li>
        <li>Инструктор на каждом судне или сопровождающий катер.</li>
      </ul>

      <h2 class="mt-8 text-2xl font-semibold">Чем одеться на сплав</h2>
      <ul class="mt-4 space-y-3 text-sm leading-relaxed">
        <li><strong>Одежда, которая не боится воды.</strong> Синтетика/неопрен/трековые шорты. Джинсы и хлопок — нет (мокнут, стужат, тянут вниз).</li>
        <li><strong>Обувь на воде.</strong> Неопреновые ботинки, водные кроссовки или старые кроссовки, которые не жаль намокнуть. Босоноги/шлепанцы — слетают при перевороте.</li>
        <li><strong>Сменная сухая одежда в герметичном мешке.</strong> После сплава переодевание на берегу — 50 % комфорта.</li>
        <li><strong>Шляпа/кепка с завязкой.</strong> Солнце от воды бьёт сильно.</li>
      </ul>

      <h2 class="mt-8 text-2xl font-semibold">Как проходит день (пример однодневки Арский камень → Азапкина поляна)</h2>
      <ol class="mt-4 space-y-3 text-sm leading-relaxed list-decimal pl-6">
        <li>Сбор в Белорецке, трансфер к воде (партнёр встречает).</li>
        <li>Раздевалка, надение жилетов/касок, инструктаж 20 мин.</li>
        <li>Посадка, отход от берега, первые гребки — привыкание.</li>
        <li>Участок Арский камень — Азапкина поляна: 2–3 часа на воде, перевал, пейзажи скал.</li>
        <li>Выход на берег, сдача снаряжения, переодевание.</li>
        <li>Обед/привал (по договорённости с партнёром), трансфер обратно.</li>
      </ol>

      <h2 class="mt-8 text-2xl font-semibold">Безопасность: жёсткие правила</h2>
      <ul class="mt-4 space-y-3 text-sm leading-relaxed">
        <li>Жилет надеваешь на берегу — снимаешь только после выхода на берегу. Никаких исключений.</li>
        <li>Алкоголь до и во время сплава — запрет. Группа с алкоголем на воду не пускается.</li>
        <li>Не умеешь плавать — говори инструктору заранее, получишь жилет с большим плавом и внимание инструктора.</li>
        <li>Переворот — не паника, слушай команды инструктора («ноги по течению», «держись за бортик»).</li>
      </ul>

      <p class="mt-8 border-l-2 border-sand bg-sand-soft p-4 text-xs text-foreground/85">
        Уточнить даты, цены, состав у партнёра и записаться можно через <a href="${CONTACTS.vkUrl}" target="_blank" rel="noopener noreferrer" class="underline">ВКонтакте</a> или по телефонам <a href="${CONTACTS.phonePrimaryHref}" class="underline">${CONTACTS.phonePrimary}</a> / <a href="${CONTACTS.phoneSecondaryHref}" class="underline">${CONTACTS.phoneSecondary}</a>.
      </p>
    `,
  },
  "zima-na-ural-ne-bojtes": {
    slug: "zima-na-ural-ne-bojtes",
    title: "Зима на Урале: не бойтесь, идите",
    date: "2026-01-12",
    category: "Зимние выходы",
    excerpt:
      "Снег на камнях, короткий день, снегоступы и другой свет. Зимний формат короче, выход раньше, требования к снаряжению — строже. И это лучшее время для тишины.",
    readTime: "4 мин",
    content: `
      <p class="mt-4 text-sm leading-relaxed">
        Многие думают: «Зимой в горы? Холодно, скользко, страшно». На самом деле — зимой Урал самый красивый, самый тихий и самый честный. Нет пыли, нет комаров, нет толп. Есть снег, хруст под ногами и свет, которого нет летом.
      </p>

      <h2 class="mt-8 text-2xl font-semibold">Что меняется зимой</h2>
      <ul class="mt-4 space-y-3 text-sm leading-relaxed">
        <li><strong>День короче.</strong> Выход в 8:00, возврат к 16:00 — светим фонарями на спуске (берём фонари).</li>
        <li><strong>Маршрут короче.</strong> Яндык вместо Ялангаса, Айгир без выхода на открытый гребень при ветре. Безопасность важнее амбций.</li>
        <li><strong>Снегоступы обязательны.</strong> На Курумнике и гребне без них — проваливаешься по пояс каждый шаг. Есть в аренде (говорите рост/размер заранее).</li>
        <li><strong>Трекинговые палки — с большими колечками (зимними).</strong> Обычные проваливаются в снег.</li>
      </ul>

      <h2 class="mt-8 text-2xl font-semibold">Снаряжение: чек-лист</h2>
      <ul class="mt-4 space-y-3 text-sm leading-relaxed">
        <li>Термобельё (верх + низ) — обязательно. Хлопок — запрет.</li>
        <li>Флис/пуховик (средний слой).</li>
        <li>Мембранная куртка и брюки (ветрозащита + влагозащита).</li>
        <li>Перчатки: тонкие (под основные) + основные вятровые/водостойкие. Две пары — одна мокрая, одна сухая.</li>
        <li>Шапка + балаклава/буфф (лицо и шею закрываем от ветра).</li>
        <li>Ботинки: треккинговые зимние (горка, мембрана) + горячие носки (mérinos).</li>
        <li>Снегоступы + палки с зимними колечками (аренда есть).</li>
        <li>Термос 0.7–1 л (горячий сладкий чай), высококалорийный перекус (шоколад, орехи, сало/сыр — жиры дают тепло).</li>
        <li>Фонарик на голове + запасные батареи (холод сажает литий).</li>
      </ul>

      <h2 class="mt-8 text-2xl font-semibold">Почему стоит прийти именно зимой</h2>
      <ul class="mt-4 space-y-3 text-sm leading-relaxed">
        <li>Лёд на деревьях и камнях — невероятная графика, фото «на обложку» получаются сами собой.</li>
        <li>Тишина. Абсолютная. Только хруст снега и дыхание.</li>
        <li>Свежий след зверя на трассе — знаешь, кто тут ходил ночью.</li>
        <li>Группа сплачивается быстрее: общий чай из термоса на привале — лучший тимбилдинг.</li>
      </ul>

      <h2 class="mt-8 text-2xl font-semibold">Когда мы НЕ идём</h2>
      <ul class="mt-4 space-y-3 text-sm leading-relaxed">
        <li>Температура ниже −20 °C (риск обморожения при ветре).</li>
        <li>Ветер &gt; 10 м/с на гребне (ощущаемая температура ниже −30 °C).</li>
        <li>Метель/снежная буря (нулевая видимость, потеря ориентации).</li>
        <li>В этих случаях — перенос на ближайшую подходящую дату. Деньги не сгорают.</li>
      </ul>

      <p class="mt-8 border-l-2 border-sand bg-sand-soft p-4 text-xs text-foreground/85">
        Зимний сезон — по погоде. Даты ставят за 3–5 дней до выезда. Пишите в <a href="${CONTACTS.vkUrl}" target="_blank" rel="noopener noreferrer" class="underline">ВКонтакте</a> — включу в список ожидания зимних выходов.
      </p>
    `,
  },
};

export const Route = createFileRoute("/jurnal/$slug")({
  head: ({ params }) => {
    const post = POSTS[params.slug];
    if (!post) {
      return {
        meta: [
          { title: "Статья не найдена — Журнал Хрустального горизонта" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const formattedDate = new Date(post.date).toLocaleDateString("ru-RU", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
    return {
      meta: [
        { title: `${post.title} — Журнал Хрустального горизонта` },
        {
          name: "description",
          content: post.excerpt,
        },
        { property: "og:title", content: post.title },
        { property: "og:description", content: post.excerpt },
        { property: "og:url", content: `${SITE_URL}/jurnal/${post.slug}` },
        { property: "og:type", content: "article" },
        { property: "article:published_time", content: post.date },
        { property: "article:section", content: post.category },
        { name: "twitter:card", content: "summary" },
      ],
      links: [{ rel: "canonical", href: `${SITE_URL}/jurnal/${post.slug}` }],
    };
  },
  component: JurnalPostPage,
});

function JurnalPostPage({ params }: { params: { slug: string } }) {
  const post = POSTS[params.slug];

  if (!post) {
    return (
      <div className="flex min-h-screen flex-col bg-background text-foreground">
        <SiteHeader lang="ru" />
        <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-14 sm:px-8 sm:py-20">
          <Link
            to="/jurnal"
            className="inline-flex items-center gap-2 text-xs font-medium tracking-wider text-turquoise uppercase hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>К журналу</span>
          </Link>
          <h1 className="mt-10 text-3xl font-semibold">Статья не найдена</h1>
          <p className="mt-3 text-muted-foreground">
            Возможно, слаг изменился. Вернитесь в <Link to="/jurnal" className="underline">журнал</Link>.
          </p>
        </main>
        <SiteFooter lang="ru" />
      </div>
    );
  }

  const formattedDate = new Date(post.date).toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader lang="ru" />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-14 sm:px-8 sm:py-20">
        <Link
          to="/jurnal"
          className="inline-flex items-center gap-2 text-xs font-medium tracking-wider text-turquoise uppercase hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>К журналу</span>
        </Link>

        <div className="mt-6 flex flex-wrap items-center gap-3 text-xs font-medium tracking-wider text-turquoise uppercase">
          <span className="bg-turquoise/10 px-3 py-1 rounded-full">{post.category}</span>
          <time dateTime={post.date} className="text-muted-foreground flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            {formattedDate}
          </time>
          <span className="text-muted-foreground flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {post.readTime}
          </span>
        </div>

        <h1 className="mt-3 text-3xl font-semibold sm:text-4xl leading-tight">
          {post.title}
        </h1>

        <article className="mt-8 prose prose-sm sm:prose max-w-none text-sm leading-relaxed text-foreground/90">
          <div dangerouslySetInnerHTML={{ __html: post.content }} />
        </article>

        <nav className="mt-12 border-t border-border pt-8 flex items-center justify-between">
          <Link
            to="/jurnal"
            className="inline-flex items-center gap-2 text-xs font-medium tracking-wider text-turquoise hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Все статьи</span>
          </Link>
          <div className="flex items-center gap-3">
            <a
              href={`${CONTACTS.vkUrl}?text=${encodeURIComponent(post.title)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 border border-border px-3 py-2 text-xs font-medium hover:border-primary transition-colors"
            >
              Обсудить в ВК
            </a>
          </div>
        </nav>
      </main>
      <SiteFooter lang="ru" />
    </div>
  );
}