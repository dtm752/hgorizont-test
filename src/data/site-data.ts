
const BASE = import.meta.env.BASE_URL;

/**
 * Реальные ширины исходников в `public/assets/img`. Используются, чтобы не
 * предлагать браузеру кандидата шире оригинала.
 */
const IMAGE_WIDTHS: Record<string, number> = {
  "hero-ridge-light": 1672,
  "malinovaya": 1200,
  "quad-passengers": 1280,
  "zuby-shurale": 1280,
  "zuby-shurale-valley": 1280,
  "gastro": 1000,
  "guide-andrey": 960,
  "yandyk": 1536,
  "yalangas-ridge": 1543,
  "zubchatki": 1000,
  "aigir-real": 1280,
  "rafting": 1200,
  "gallery-1": 1280,
  "gallery-2": 1080,
  "gallery-3": 1080,
  "gallery-4": 1080,
  "gallery-5": 1080,
  "gallery-6": 1080,
  "gallery-7": 1280,
  "gallery-8": 1280,
  "gallery-9": 1280,
  "gallery-10": 1280,
  "gallery-11": 1280,
  "gallery-12": 1280,
};

/** Набор WebP-кандидатов (400w / 800w / 1200w / оригинал) для `<picture>`. */
export function webpSrcSet(name: string): string {
  const width = IMAGE_WIDTHS[name] ?? 1200;
  const base = `${BASE}assets/img/webp/${name}`;
  const candidates: string[] = [];
  for (const w of [400, 800, 1200]) {
    if (w < width) candidates.push(`${base}-${w}w.webp ${w}w`);
  }
  candidates.push(`${base}.webp ${width}w`);
  return candidates.join(", ");
}

/** JPEG-фолбэк для браузеров без поддержки WebP. */
export function jpgFallback(name: string): string {
  return `${BASE}assets/img/${name}.jpg`;
}

/** Канонический адрес сайта: используется в canonical, og:url, JSON-LD и sitemap. */
export const SITE_URL = "https://hgorizont.ru";

/** Обложка для превью в соцсетях и мессенджерах (1200x630). */
export const OG_IMAGE = `${SITE_URL}/assets/og-image.jpg`;

/**
 * Логотип и его производные.
 * - `header` — лок-ап без подписи «Горы. Реки. Люди.»: в шапке название читается,
 *   а трёхпиксельная подпись превращалась в шум.
 * - `full` — полный утверждённый лок-ап для подвала и микроразметки.
 */
/**
 * Логотип. Выбран вариант `design/logo-candidate-a.svg`: прозрачный фон,
 * чистые края и палитра в тон токенам сайта (--turquoise 198°, --sand 86°).
 * Второй вариант (`logo-candidate-b`) — тот же рисунок, но с оливковым
 * оттенком холмов, белым (непрозрачным) фоном и JPEG-артефактами.
 *
 * `header` — лок-ап без подписи «Горы. Реки. Люди.»: в шапке название
 * должно читаться крупнее. `full` — полный лок-ап для подвала и обложек.
 */
export const LOGO = {
  header: `${BASE}assets/logo-header.webp`,
  headerSrcSet: `${BASE}assets/logo-header-640.webp 640w, ${BASE}assets/logo-header-1280.webp 1280w`,
  headerWidth: 1280,
  headerHeight: 403,
  full: `${BASE}assets/logo-approved.webp`,
  fullSrcSet: `${BASE}assets/logo-approved-640.webp 640w, ${BASE}assets/logo-approved-1280.webp 1280w`,
  fullWidth: 1280,
  fullHeight: 460,
} as const;

export const ASSETS = {
  logo: LOGO.full,
  logoOriginal: LOGO.full,
  heroRidge: import.meta.env.BASE_URL + "assets/img/hero-ridge-light.jpg",
  yalangas: import.meta.env.BASE_URL + "assets/img/yalangas-ridge.jpg",
  aigir: import.meta.env.BASE_URL + "assets/img/aigir-real.jpg",
  yandyk: import.meta.env.BASE_URL + "assets/img/yandyk.jpg",
  rafting: import.meta.env.BASE_URL + "assets/img/rafting.jpg",
  guideAndrey: import.meta.env.BASE_URL + "assets/img/guide-andrey.jpg",
  zubchatki: import.meta.env.BASE_URL + "assets/img/zubchatki.jpg",
  malinovaya: import.meta.env.BASE_URL + "assets/img/malinovaya.jpg",
  quadPassengers: import.meta.env.BASE_URL + "assets/img/quad-passengers.jpg",
  zubyShurale: import.meta.env.BASE_URL + "assets/img/zuby-shurale.jpg",
  zubyShuraleValley: import.meta.env.BASE_URL + "assets/img/zuby-shurale-valley.jpg",
  gastro: import.meta.env.BASE_URL + "assets/img/gastro.jpg",
} as const;

export const CONTACTS = {
  phonePrimary: "+7 (917) 793-61-80",
  phonePrimaryHref: "tel:+79177936180",
  phoneSecondary: "+7 (918) 893-61-80",
  phoneSecondaryHref: "tel:+79188936180",
  vkUrl: "https://vk.ru/ivaniutaandrei",
  orgsUrl: "https://cryst-horizon.orgs.biz/",
  regionRu: "Белорецк · Республика Башкортостан · Южный Урал",
  regionEn: "Beloretsk · Republic of Bashkortostan · Southern Urals",
} as const;

export const HEADER_QUOTE =
  "«Мир имеет свойство раздвигаться» — Райнхольд Месснер, «Хрустальный горизонт»";

export interface DayRouteInfo {
  slug: "/marshrut-yalangas" | "/marshrut-aigir" | "/marshrut-yandyk";
  indexLabel: string;
  tagRu: string;
  titleRu: string;
  elevationRu: string;
  summaryRu: string;
  detailLeadRu: string;
  image: string;
  /** Базовое имя файла для `webpSrcSet` (без расширения). */
  imageName: string;
  imageAltRu: string;
  timelineRu: Array<{ step: string; title: string; text: string }>;
  bringRu: string[];
  notesRu: string;
  tagEn: string;
  titleEn: string;
  elevationEn: string;
  summaryEn: string;
}

export const DAY_ROUTES: DayRouteInfo[] = [
  {
    slug: "/marshrut-yalangas",
    indexLabel: "01 / ВЫСОТА",
    tagRu: "Горный маршрут",
    titleRu: "Ялангас",
    elevationRu: "1 297 м · хребет Ялангас",
    summaryRu:
      "Высшая точка — 1 297 метров. Открытый гребень с круговой панорамой уральских хребтов; пеший подъём или формат с квадро-заброской к началу тропы.",
    detailLeadRu:
      "Подъём на высшую точку хребта Ялангас (1 297 м): лес постепенно расступается, под ногами остаётся камень и горная трава, а вокруг открываются волны хребтов Южного Урала.",
    image: ASSETS.yalangas,
    imageName: "yalangas-ridge",
    imageAltRu: "Открытый горный гребень хребта Ялангас на Южном Урале",
    timelineRu: [
      {
        step: "01",
        title: "Сбор в Белорецке",
        text: "Точное место, время выезда и трансфер к началу тропы согласовываются перед каждым выходом.",
      },
      {
        step: "02",
        title: "Горно-лесная тропа и гребень",
        text: "Спокойный подъём по лесу с выходом на открытый каменный гребень. Возможен вариант с квадро-заброской к старту пешей части.",
      },
      {
        step: "03",
        title: "Вершина 1 297 м и привал",
        text: "Панорама хребтов и долин на все стороны, отдых с горячим чаем из термосов и перекусом.",
      },
      {
        step: "04",
        title: "Спуск и возвращение",
        text: "Возвращение в Белорецк в тот же день. Продолжительность зависит от погоды и темпа группы.",
      },
    ],
    bringRu: [
      "Разношенная треккинговая или удобная спортивная обувь",
      "Ветрозащитная куртка и одежда слоями по погоде",
      "Термос с горячим чаем и лёгкий перекус",
      "Треккинговые палки и туристическая сидушка (хоба)",
    ],
    notesRu:
      "Даты ближайших выходов, формат заброски, стоимость и состав включённых услуг уточняются лично с организатором до подтверждения участия.",
    tagEn: "Mountain ridge",
    titleEn: "Yalangas",
    elevationEn: "1,297 m · Yalangas Ridge",
    summaryEn:
      "High open ridge at 1,297 m with sweeping panoramas of the Southern Urals. Available on foot or with ATV transfer to the trailhead.",
  },
  {
    slug: "/marshrut-aigir",
    indexLabel: "02 / СКАЛЫ",
    tagRu: "Пеший маршрут",
    titleRu: "Айгир",
    elevationRu: "689 м · Зубы Шурале",
    summaryRu:
      "Зубчатые скалы Зубы Шурале на хребте Караташ, лесные тропы, каменные россыпи, открытые виды на долину Малого Инзера и пик Уфа (919 м) в округе.",
    detailLeadRu:
      "Маршрут к отвесным скалам-зубцам Зубы Шурале на хребте Караташ. Отсюда открывается вид на долину реки Малый Инзер и заповедные хребты Башкирии. В окрестностях — пик Уфа (919 м), ещё одна точка Южного Урала с открытыми видами.",
    image: ASSETS.aigir,
    imageName: "aigir-real",
    imageAltRu: "Скалы у станции Айгир на рассвете: туман в долине и хребет Караташ",
    timelineRu: [
      {
        step: "01",
        title: "Выезд из Белорецка",
        text: "Переезд в сторону станции Айгир вдоль долины Инзера. Время сбора подтверждается заранее.",
      },
      {
        step: "02",
        title: "Подъём по лесу и курумнику",
        text: "Маркированная тропа ведёт через лес и каменистый участок к скальному гребню. Инструктор держит темп по группе.",
      },
      {
        step: "03",
        title: "Зубы Шурале (689 м)",
        text: "Видовые площадки над долиной Малого Инзера, время на фотографии и спокойный привал с чаем.",
      },
      {
        step: "04",
        title: "Возвращение к вечеру",
        text: "Спуск к подножию и обратный переезд в Белорецк.",
      },
    ],
    bringRu: [
      "Обувь с надёжным протектором для курумника",
      "Перчатки и ветровка для открытого гребня",
      "Термос с чаем, вода и перекус",
      "Небольшой рюкзак, чтобы руки оставались свободными",
    ],
    notesRu:
      "Подъём короткий, но местами крутой и каменистый. Перед выездом обсуждаем подготовку участников и погодные условия.",
    tagEn: "Rocky cliffs",
    titleEn: "Aigir (Shurale's Teeth)",
    elevationEn: "689 m · Karatash Ridge",
    summaryEn:
      "Jagged limestone cliffs overlooking the Maly Inzer valley, reached by a forest trail and short boulder ascent.",
  },
  {
    slug: "/marshrut-yandyk",
    indexLabel: "03 / ТИШИНА",
    tagRu: "Пеший маршрут",
    titleRu: "Яндык",
    elevationRu: "929 м · хребет Маярдак",
    summaryRu:
      "Тихий горный день среди лесов, травянистых склонов и кварцитовых останцев хребта Маярдак — мягкий маршрут для знакомства с Уралом.",
    detailLeadRu:
      "Яндык (929 м) — высшая точка хребта Маярдак. Мягкий подъём без резких участков, открытые травянистые горбы и белые кварцитовые останцы.",
    image: ASSETS.yandyk,
    imageName: "yandyk",
    imageAltRu: "Травянистый гребень горы Яндык в вечернем свете",
    timelineRu: [
      {
        step: "01",
        title: "Короткий выезд из Белорецка",
        text: "Дорога в сторону Серменево — один из самых близких выездов к горам из Белорецка.",
      },
      {
        step: "02",
        title: "Спокойный подъём по лесу",
        text: "Плавная тропа через лес выводит на открытые склоны хребта Маярдак и кварцитовые останцы.",
      },
      {
        step: "03",
        title: "Вершина 929 м",
        text: "Просторная вершина с видами на окрестные хребты, привал с термосами и неспешный отдых.",
      },
      {
        step: "04",
        title: "Возвращение в город",
        text: "Мягкий спуск и возвращение в Белорецк. Формат удобен для первого знакомства с горами и семейных прогулок.",
      },
    ],
    bringRu: [
      "Удобная закрытая обувь для лесной и каменной тропы",
      "Одежда по сезону и защита от ветра на вершине",
      "Термос, вода и перекус",
      "Треккинговые палки по желанию",
    ],
    notesRu:
      "Точный график, условия участия и трансфер согласовываются перед выездом с учётом состава группы и сезона.",
    tagEn: "Gentle ridge",
    titleEn: "Yandyk",
    elevationEn: "929 m · Mayardak Ridge",
    summaryEn:
      "Quiet mountain day along forest trails, open grassy slopes, and white quartzite outcrops — well suited for a first Ural hike.",
  },
];

export const MULTIDAY_TRIPS_RU = [
  {
    duration: "2 дня",
    title: "Первые горы Урала",
    description:
      "Спокойное знакомство с регионом: лесные тропы, кварцитовые останцы и Каменная река.",
  },
  {
    duration: "2 дня",
    title: "Скалы и река",
    description:
      "Урал с двух сторон: Синие скалы и Арская скала сверху, летний сплав по реке Белой снизу.",
  },
  {
    duration: "3 дня",
    title: "Большой Урал",
    description:
      "Открытые хребты и каменные зубья: Ялангас с обзором 360°, Инзерские Зубчатки и Айгир.",
  },
  {
    duration: "7 дней",
    title: "Горная неделя и маршрут № 59",
    description:
      "Радиальные выходы из Белорецка (Малиновая, Каменная река, Ялангас, Зубчатки, Синие скалы) или недельный водный маршрут по следам Всесоюзного маршрута № 59 по реке Белой.",
  },
];

export const MULTIDAY_TRIPS_EN = [
  {
    duration: "2 days",
    title: "First Mountains of the Urals",
    description:
      "A gentle introduction to the region: forest trails, quartzite outcrops, and the Stone River.",
  },
  {
    duration: "2 days",
    title: "Cliffs and River",
    description:
      "Two sides of the Southern Urals: Blue Cliffs and Arsky Stone from above, Belaya River rafting from the water.",
  },
  {
    duration: "3 days",
    title: "Grand Urals",
    description:
      "Open ridges and rocky spires: Yalangas panoramic ridge, Inzer Zubchatki, and Aigir.",
  },
  {
    duration: "7 days",
    title: "Mountain Week & Route No. 59",
    description:
      "Day hikes from a Beloretsk base (Malinovaya, Stone River, Yalangas, Zubchatki) or a 7-day river expedition following the historic All-Union Route No. 59 on the Belaya River.",
  },
];

export const GALLERY_ITEMS = [
  {
    src: ASSETS.yalangas,
    imageName: "yalangas-ridge",
    altRu: "Хребет Ялангас в золотом вечернем свете",
    altEn: "Yalangas Ridge in warm evening light",
    captionRu: "Хребет Ялангас · 1 297 м",
    captionEn: "Yalangas Ridge · 1,297 m",
    featured: true,
  },
  {
    src: ASSETS.zubchatki,
    imageName: "zubchatki",
    altRu: "Скальный хребет Инзерские Зубчатки в тумане",
    altEn: "Inzer Zubchatki cliffs rising through mist",
    captionRu: "Инзерские Зубчатки",
    captionEn: "Inzer Zubchatki",
    featured: false,
  },
  {
    src: ASSETS.rafting,
    imageName: "rafting",
    altRu: "Сплав по реке Белой вдоль известняковых скал",
    altEn: "Rafting along limestone cliffs on the Belaya River",
    captionRu: "Сплав по реке Белой",
    captionEn: "Belaya River rafting",
    featured: false,
  },
  {
    src: ASSETS.aigir,
    imageName: "aigir-real",
    altRu: "Группа с флагом на скалах Зубы Шурале у Айгира, за спиной хребет Караташ",
    altEn: "The group with a flag on the Zuby Shurale rocks near Aigir, Karatash ridge behind",
    captionRu: "Айгир · скалы Зубы Шурале",
    captionEn: "Aigir · Zuby Shurale rocks",
    featured: false,
  },
  {
    src: ASSETS.zubyShurale,
    imageName: "zuby-shurale",
    altRu: "Каменные зубья скал Зубы Шурале на фоне перистых облаков",
    altEn: "Stone teeth of the Zuby Shurale rocks against a mackerel sky",
    captionRu: "Зубы Шурале · каменные зубья",
    captionEn: "Zuby Shurale · stone teeth",
    featured: false,
  },
  {
    src: ASSETS.zubyShuraleValley,
    imageName: "zuby-shurale-valley",
    altRu: "Скальная стена над долиной Малого Инзера, ель на краю обрыва",
    altEn: "Cliff wall above the Maly Inzer valley with a spruce at the edge",
    captionRu: "Скалы над долиной Малого Инзера",
    captionEn: "Cliffs above the Maly Inzer valley",
    featured: false,
  },
  {
    src: ASSETS.malinovaya,
    imageName: "malinovaya",
    altRu: "Сосны и скальные выходы на горе Малиновой",
    altEn: "Pine trees and granite outcrops on Mount Malinovaya",
    captionRu: "Гора Малиновая",
    captionEn: "Mount Malinovaya",
    featured: false,
  },
  {
    src: ASSETS.yandyk,
    imageName: "yandyk",
    altRu: "Открытый травянистый склон горы Яндык",
    altEn: "Open grassy ridge of Mount Yandyk",
    captionRu: "Яндык · хребет Маярдак",
    captionEn: "Yandyk · Mayardak Ridge",
    featured: false,
  },
  {
    src: ASSETS.quadPassengers,
    imageName: "quad-passengers",
    // Собственное фото из VK: группа у квадроцикла перед выходом на Ялангас.
    altRu: "Группа с флагом Башкортостана у квадроцикла перед выходом на Ялангас",
    altEn: "The group with a Bashkortostan flag by the quad bike before the Yalangas hike",
    captionRu: "Квадро-заброска к началу тропы",
    captionEn: "Quad transfer to the trailhead",
    featured: false,
  },
  // Реальные фотографии из архива походов (источник — страница организации).
  {
    src: `${BASE}assets/img/gallery-1.jpg`,
    imageName: "gallery-1",
    altRu: "Вид с обзорной точки на долину реки Белой",
    altEn: "View over the Belaya river valley from a ridge",
    captionRu: "Долина Белой · с обзорной точки",
    captionEn: "The Belaya valley from the ridge",
    featured: false,
  },
  {
    src: `${BASE}assets/img/gallery-2.jpg`,
    imageName: "gallery-2",
    altRu: "Фотография из похода по Южному Уралу",
    altEn: "Photo from a Southern Urals hike",
    captionRu: "Из архива походов",
    captionEn: "From the trip archive",
    featured: false,
  },
  {
    src: `${BASE}assets/img/gallery-3.jpg`,
    imageName: "gallery-3",
    altRu: "Фотография из похода по Южному Уралу",
    altEn: "Photo from a Southern Urals hike",
    captionRu: "Из архива походов",
    captionEn: "From the trip archive",
    featured: false,
  },
  {
    src: `${BASE}assets/img/gallery-4.jpg`,
    imageName: "gallery-4",
    altRu: "Фотография из похода по Южному Уралу",
    altEn: "Photo from a Southern Urals hike",
    captionRu: "Из архива походов",
    captionEn: "From the trip archive",
    featured: false,
  },
  {
    src: `${BASE}assets/img/gallery-5.jpg`,
    imageName: "gallery-5",
    altRu: "Фотография из похода по Южному Уралу",
    altEn: "Photo from a Southern Urals hike",
    captionRu: "Из архива походов",
    captionEn: "From the trip archive",
    featured: false,
  },
  {
    src: `${BASE}assets/img/gallery-6.jpg`,
    imageName: "gallery-6",
    altRu: "Фотография из похода по Южному Уралу",
    altEn: "Photo from a Southern Urals hike",
    captionRu: "Из архива походов",
    captionEn: "From the trip archive",
    featured: false,
  },
  {
    src: `${BASE}assets/img/gallery-7.jpg`,
    imageName: "gallery-7",
    altRu: "Скалы у воды в Белорецком районе",
    altEn: "Cliffs by the water near Beloretsk",
    captionRu: "Скалы у воды",
    captionEn: "Cliffs by the water",
    featured: false,
  },
  {
    src: `${BASE}assets/img/gallery-8.jpg`,
    imageName: "gallery-8",
    altRu: "Берег реки Белой",
    altEn: "The bank of the Belaya River",
    captionRu: "Берег Белой",
    captionEn: "Belaya riverbank",
    featured: false,
  },
  {
    src: `${BASE}assets/img/gallery-9.jpg`,
    imageName: "gallery-9",
    altRu: "Долина реки с видом на лагерь",
    altEn: "River valley with a camp",
    captionRu: "Долина · вид на лагерь",
    captionEn: "The valley and the camp",
    featured: false,
  },
  {
    src: `${BASE}assets/img/gallery-10.jpg`,
    imageName: "gallery-10",
    altRu: "Лёд на ветвях деревьев зимой",
    altEn: "Ice on tree branches in winter",
    captionRu: "Лёд на деревьях",
    captionEn: "Ice on the trees",
    featured: false,
  },
  {
    src: `${BASE}assets/img/gallery-11.jpg`,
    imageName: "gallery-11",
    altRu: "Заснеженный хребет Южного Урала",
    altEn: "Snow-covered ridge in the Southern Urals",
    captionRu: "Зимний хребет",
    captionEn: "Winter ridge",
    featured: false,
  },
  {
    src: `${BASE}assets/img/gallery-12.jpg`,
    imageName: "gallery-12",
    altRu: "Вид с обзорной точки на долину реки",
    altEn: "View from a viewpoint over the river valley",
    captionRu: "На обзорной точке",
    captionEn: "At the viewpoint",
    featured: false,
  },
];

export interface FaqItem {
  q: string;
  a: string;
}

export const FAQ_RU: FaqItem[] = [
  {
    q: "Где начинаются маршруты и как уточнить ближайшие даты?",
    a: "Выезды организуются из Белорецка. Ближайшие даты, наличие мест, точка сбора и условия участия согласовываются напрямую с организатором до подтверждения записи.",
  },
  {
    q: "Подойдут ли маршруты новичкам и семьям с детьми?",
    a: "Да, маршруты Башкирии доступны для семейного отдыха и походов выходного дня. Перед выездом мы обсуждаем физическую нагрузку, протяжённость пешей части и подбираем подходящий темп и маршрут (например, мягкий подъём на Яндык).",
  },
  {
    q: "Когда проходит сезон сплавов по реке Белой?",
    a: "Сезон сплавов — с мая по август. Водную часть проводит партнёр-организатор; возможность конкретного участка, программу, условия и стоимость согласуем до подтверждения участия. Пешие маршруты по Южному Уралу проводятся круглый год.",
  },
  {
    q: "Что происходит, если погода перед выходом ухудшится?",
    a: "Перед каждым выездом организатор оценивает прогноз и состояние тропы или реки. Если условия небезопасны, заранее обсуждаются перенос даты или корректировка маршрута.",
  },
  {
    q: "Можно ли собрать индивидуальную или многодневную программу?",
    a: "Да. Мы формируем многодневные программы от 2 до 7 дней, а также выезды для семей, компаний друзей и корпоративных групп — с согласованием трансфера, размещения и наполнения программы.",
  },
  {
    q: "Ходите ли вы в горы зимой?",
    a: "Да, пешие маршруты идут круглый год, включая зиму: заснеженные хребты и лёд на деревьях. Зимой день короче, снаряжение тяжелее, поэтому маршрут строим с запасом времени, а при сильном морозе или ветре выход переносится. Снегоступы и тёплые слои обсуждаем до выезда.",
  },
  {
    q: "Мы приезжаем из другого города — как всё устроено?",
    a: "Выезды начинаются в Белорецке: сюда приходят поезда и автобусы, и на машине из Уфы или Магнитогорска ехать несколько часов. Мы заранее подсказываем, как добраться, где остановиться и во сколько нужно быть на месте, а для группы из другого города собираем программу на 2–7 дней, чтобы дорога не оказалась длиннее самого похода.",
  },
];

export const FAQ_EN: FaqItem[] = [
  {
    q: "Where do trips start and how are dates confirmed?",
    a: "Trips depart from Beloretsk in the Republic of Bashkortostan. Exact dates, meeting points, group size, and participation terms are confirmed directly with the organizer before booking.",
  },
  {
    q: "Are the trails suitable for beginners or families?",
    a: "Yes. We discuss route difficulty, distance, and terrain in advance and match the pace to the group — including gentler ridges such as Yandyk for first-time mountain hikers.",
  },
  {
    q: "When is the Belaya River rafting season?",
    a: "River rafting runs from May through August, while mountain hikes operate year-round. Options range from day floats to multi-day river expeditions.",
  },
  {
    q: "What if the weather changes before departure?",
    a: "Trail and river conditions are reviewed ahead of every trip. If weather makes a route unsafe, rescheduling or an alternative itinerary is agreed with participants in advance.",
  },
];

/** Проверяемые факты, на которых держится доверие (см. docs/company-brief.md). */
export interface TrustFact {
  title: string;
  detail: string;
}

export const TRUST_FACTS: TrustFact[] = [
  {
    title: "Лицензия гида-проводника",
    detail:
      "Одна из первых в Башкортостане. Маршруты ведёт лично Андрей Иванюта, а не подрядчик со стороны.",
  },
  {
    title: "Работаем как ИП",
    detail:
      "Официальный статус: условия поездки, оплата и договорённости — в правовом поле, а не «на словах».",
  },
  {
    title: "Около 30 лет в горах",
    detail:
      "Альпинизм с юности: 2-й разряд, участие в походах категории А6, восхождение на пик Ленина (7 134 м, Памир).",
  },
  {
    title: "Группы до 15 человек",
    detail:
      "Небольшая группа — это честный темп по силам участников и внимание к каждому на тропе.",
  },
];

/** Продуктовые направления: полный портфель, а не только то, что уже продаётся. */
export interface DirectionInfo {
  slug: string;
  eyebrow: string;
  title: string;
  summary: string;
  forWhom: string;
  format: string;
  status: string;
}

export const DIRECTIONS: DirectionInfo[] = [
  {
    slug: "day",
    eyebrow: "Круглый год",
    title: "Однодневные походы",
    summary:
      "Ялангас, Айгир, Яндык: выезд из Белорецка утром, возвращение вечером. Подъём по силам группы, без гонки.",
    forWhom: "Семьи, новички, гости города",
    format: "1 день · до 15 человек",
    status: "Демонстрационная программа",
  },
  {
    slug: "rafting",
    eyebrow: "Май — август · партнёр",
    title: "Сплавы по рекам",
    summary:
      "Белая, Инзер, Зилим, Ай, Агидель: водную часть проводит партнёр-организатор. Возможность конкретного сплава, состав услуги, условия и стоимость согласуем до подтверждения участия.",
    forWhom: "Компании друзей, семьи",
    format: "1–4 дня",
    status: "Партнёрский формат",
  },
  {
    slug: "multiday",
    eyebrow: "2–7 дней",
    title: "Многодневные программы",
    summary:
      "База в Белорецке и радиальные выходы или недельный водный маршрут по следам Всесоюзного маршрута № 59.",
    forWhom: "Те, кому мало одного дня; приезжие группы",
    format: "2, 3 или 7 дней",
    status: "Демонстрационная программа",
  },
  {
    slug: "kyrgyzstan",
    eyebrow: "Международный туризм",
    title: "Киргизия · 8–9 дней",
    summary:
      "Горные маршруты в Киргизии по договорённости с партнёрами на месте. Логистику и программу собираем под группу.",
    forWhom: "Опытные путешественники, которым мало Урала",
    format: "8–9 дней",
    status: "Демонстрационная программа",
  },
  {
    slug: "taganay",
    eyebrow: "Школа альпинизма",
    title: "Таганай",
    summary:
      "Учебная площадка для тех, кто хочет не просто дойти, а понимать горы: снаряжение, страховка, движение по рельефу.",
    forWhom: "Новички и те, кто готовится к серьёзным маршрутам",
    format: "2 дня · до 15 участников",
    status: "Демонстрационная программа",
  },
  {
    slug: "solnechnaya-dolina",
    eyebrow: "Поездки",
    title: "Солнечная Долина",
    summary:
      "Семейная поездка на один или два дня: прогулки по окрестностям, видовые точки, озёра и неспешный отдых на природе.",
    forWhom: "Тем, кто хочет новое место, а не только знакомые тропы",
    format: "1–2 дня",
    status: "Демонстрационная программа",
  },
  {
    slug: "teambuilding",
    eyebrow: "Семейные и командные выезды",
    title: "Командные и семейные программы",
    summary:
      "Совместный маршрут для команды или семьи: ориентирование, задачи на взаимодействие, общий привал и разбор опыта. Демонстрационный формат без психологических и терапевтических услуг.",
    forWhom: "Рабочие команды и семьи",
    format: "1–2 дня · до 15 участников",
    status: "Демонстрационная программа",
  },
  {
    slug: "social",
    eyebrow: "Социальный туризм",
    title: "Походы для детей",
    summary:
      "Образовательные и познавательные выезды для школьных групп: ориентирование, знакомство с природой, основы туристских навыков и безопасное движение по тропе.",
    forWhom: "Партнёры, фонды, школы",
    format: "1 день · до 15 участников",
    status: "Социальная программа",
  },
  {
    slug: "winter",
    eyebrow: "Круглый год",
    title: "Зимние выходы",
    summary:
      "Зимой идём тот же хребет: снег на камнях, короткий день, снегоступы. Даты ставим по погоде, снаряжение и аренду обсуждаем до выезда.",
    forWhom: "Тем, кто не хочет ждать мая",
    format: "1 день · группа до 15 человек",
    status: "Сезонная программа",
  },
];

/** Авторские маршруты (основание: docs/new-routes.md). */
export interface AuthorRoute {
  slug: string;
  category: string;
  title: string;
  duration: string;
  level: string;
  pitch: string;
  forWhom: string;
}

export const AUTHOR_ROUTE_CATEGORIES = [
  "Сложные тропы",
  "Пеший + вода",
  "Вкус и спорт",
  "Командные программы",
  "Для детей",
  "Подготовка",
] as const;

export const AUTHOR_ROUTES: AuthorRoute[] = [
  {
    slug: "medvezhiy-hrebet",
    category: "Сложные тропы",
    title: "Медвежий хребет",
    duration: "2 дня",
    level: "Сложный",
    pitch:
      "Инзерские Зубчатки и гора Малиновая за два дня: ночёвка в лесу, рассвет на гребне и скалы, которые видно за десятки километров.",
    forWhom: "Тем, кто уже ходил на день и хочет попробовать ночёвку",
  },
  {
    slug: "kamennyy-labirint",
    category: "Сложные тропы",
    title: "Каменный лабиринт",
    duration: "1 день",
    level: "Средний",
    pitch:
      "Каменная река и хребет Маярдак: километры камня, который течёт как вода, и тихие травянистые вершины над ним.",
    forWhom: "Тем, кто хочет не только виды, но и рельеф под ногами",
  },
  {
    slug: "siniye-skaly",
    category: "Сложные тропы",
    title: "Синие скалы и Арский камень",
    duration: "1 день",
    level: "Средний",
    pitch:
      "Скальный маршрут над Белой: отвесные стены, смотровые площадки и широкая петля реки внизу — тот вид, за которым сюда едут.",
    forWhom: "Тем, кто любит скалы и воду в одном кадре",
  },
  {
    slug: "dva-lica-urala",
    category: "Пеший + вода",
    title: "Два лица Урала",
    duration: "2 дня",
    level: "Средний",
    pitch:
      "Скалы сверху, река снизу: первый день — на гребень, второй — по воде. Один маршрут, две совершенно разные памяти о нём.",
    forWhom: "Тем, кто не хочет выбирать между горами и сплавом",
  },
  {
    slug: "gory-i-reka",
    category: "Пеший + вода",
    title: "Горы + река",
    duration: "3 дня",
    level: "Средний",
    pitch:
      "Ялангас и сплав по Инзеру: подняться, чтобы увидеть, и спуститься, чтобы почувствовать. Три дня без спешки и без гонки.",
    forWhom: "Компаниям друзей и семьям с подростками",
  },
  {
    slug: "vkus-urala",
    category: "Вкус и спорт",
    title: "Вкус Урала",
    duration: "1 день",
    level: "Новичкам",
    pitch:
      "Гастрономический выход: короткая тропа, костёр, башкирские продукты и разговор о том, что растёт и живёт в этих горах.",
    forWhom: "Тем, кому важен не километраж, а атмосфера",
  },
  {
    slug: "sportivnyy-ural",
    category: "Вкус и спорт",
    title: "Спортивный Урал",
    duration: "1 день",
    level: "Средний",
    pitch:
      "Трейл и скандинавская ходьба по хребтам: быстрее обычного похода, но с гидом, который знает тропу и умеет держать темп группы.",
    forWhom: "Тем, кто готовится к забегам или просто любит движение",
  },
  {
    slug: "gorizont-komandy",
    category: "Программы в подготовке",
    title: "Горизонт команды",
    duration: "1–2 дня",
    level: "Концепция",
    pitch:
      "Командный выезд с маршрутом, ориентированием, распределением ролей и совместными задачами. Природная среда помогает увидеть, как группа договаривается, принимает решения и действует вместе.",
    forWhom: "Рабочим командам; формат уточняется",
  },
  {
    slug: "pervye-gory",
    category: "Для детей",
    title: "Первые горы",
    duration: "1 день",
    level: "Новичкам",
    pitch:
      "Первый настоящий поход для ребёнка: короткая тропа, чай из термоса, камень, на который можно залезть, и никакой спешки.",
    forWhom: "Семьям с детьми 7–14 лет",
  },
  {
    slug: "shkola-sledopyta",
    category: "Для детей",
    title: "Школа следопыта",
    duration: "1 день",
    level: "Новичкам",
    pitch:
      "Образовательный выход: читать следы, определять деревья, ставить палатку и понимать, куда идти, если телефон сел.",
    forWhom: "Школьным группам и любознательным детям",
  },
  {
    slug: "taganay-podgotovka",
    category: "Подготовка",
    title: "Таганай · подготовка",
    duration: "2–3 дня",
    level: "Средний–сложный",
    pitch:
      "Подготовительный выход перед школой альпинизма: снаряжение, движение по рельефу, лагерь и разбор ошибок без штрафа за них.",
    forWhom: "Тем, кто планирует Киргизию или серьёзные маршруты",
  },
  {
    slug: "kirgiziya-podgotovka",
    category: "Подготовка",
    title: "Киргизия · подготовка на Урале",
    duration: "3–5 дней",
    level: "Средний",
    pitch:
      "Проверка себя до перелёта: несколько дней в горах с рюкзаком, чтобы понять, как вы переносите высоту, темп и быт группы.",
    forWhom: "Тем, кто присматривается к поездке в Киргизию",
  },
];

/**
 * Четыре способа пойти в горы — короткая карта форматов для главной страницы.
 * Все факты (длительность, сезон, состав) собраны из уже опубликованных
 * страниц сайта; цены и даты сознательно не указаны.
 */
export interface TravelFormat {
  id: "day" | "rafting" | "multiday" | "winter";
  number: string;
  title: string;
  duration: string;
  season: string;
  summary: string;
  fits: string[];
  to: "/marshruty" | "/programmy" | "/zima";
  linkLabel: string;
}

export const TRAVEL_FORMATS: TravelFormat[] = [
  {
    id: "day",
    number: "01",
    title: "Один день",
    duration: "День",
    season: "Круглый год",
    summary:
      "Утром выезд из Белорецка — вечером вы дома. Ялангас (1 297 м), Айгир (689 м) и Яндык (929 м): подъём на хребет и возвращение в тот же день.",
    fits: [
      "Первый раз в горах или после долгого перерыва",
      "Если свободен только выходной",
      "Когда хочется гор, но без ночёвки",
    ],
    to: "/marshruty",
    linkLabel: "Маршруты одного дня",
  },
  {
    id: "rafting",
    number: "02",
    title: "Сплав по реке",
    duration: "1–4 дня",
    season: "Май — август",
    summary:
      "Сплавы по Белой, Инзеру и другим рекам проводит партнёр-организатор. Возможность конкретного маршрута, состав услуги и условия согласуются отдельно.",
    fits: [
      "Хочется увидеть Урал с воды, а не только с хребта",
      "Если не готовы нести рюкзак весь маршрут",
      "Компанией: течение задаёт общий ритм",
    ],
    to: "/marshruty",
    linkLabel: "Водные маршруты",
  },
  {
    id: "multiday",
    number: "03",
    title: "Многодневка",
    duration: "2–9 дней",
    season: "Основной сезон — лето",
    summary:
      "Варианты программ на Южном Урале и в Киргизии обсуждаются индивидуально. Состав, логистика, даты и возможность проведения подтверждаются до договорённости.",
    fits: [
      "Хочется уехать дальше, чем на день",
      "Группе нужна своя программа, а не готовый тур",
      "Тем, кто ценит продуманный ритм и запас времени",
    ],
    to: "/programmy",
    linkLabel: "Программы и Киргизия",
  },
  {
    id: "winter",
    number: "04",
    title: "Зимний выход",
    duration: "День",
    season: "Зимний сезон",
    summary:
      "Тот же хребет зимой выглядит иначе: снег на камнях, тишина и другой свет. Маршрут короче, выход раньше, требования к снаряжению — строже.",
    fits: [
      "Тем, кому летняя жара в горах мешает идти",
      "Если нравится зимний свет и безлюдные тропы",
      "Снегоступы и тёплые слои обсуждаем до выезда",
    ],
    to: "/zima",
    linkLabel: "Зимние выходы",
  },
];