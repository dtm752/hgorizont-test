/**
 * Единый каталог продуктов «Хрустального горизонта».
 *
 * Источник: задача t2, `docs/program/06-product-line-a-b.md` (продуктовая линейка A–Ж).
 * Каждый продукт соответствует строке из таблиц t2. Поля берутся строго из t2:
 * категория, длительность, статус, цена «от» (всегда пуста — статус «неизвестно»),
 * мин/макс группа (вместимость индивидуальна, минимум уточняется).
 *
 * Правило достоверности: цены, даты, отзывы и выдуманные функции не публикуются.
 * Где данных нет — проставлен статус «неизвестно» / «уточняется».
 */

export type ProductCategoryId = "А" | "Б" | "В" | "Г" | "Д" | "Е" | "Ё" | "Ж";

export type ProductStatusId =
  | "в продаже"
  | "пилот сезона"
  | "по запросу"
  | "в разработке"
  | "анонс / лист ожидания"
  | "пилот сезона (опция к ядру)"
  | "по запросу (опция к ядру)"
  | "пилот (по запросу)";

export type ClientSegment = "S1" | "S2" | "S3" | "S4" | "S5" | "S6" | "S7" | "S8" | "S9" | "S10";

export interface GroupCapacityConfig {
  /** Название конфигурации (например, «Стандартный выезд», «Расширенный выезд») */
  label: string;
  /** Количество платящих участников */
  maxPaying: number;
  /** Дополнительное описание (что входит, условия) */
  description?: string;
  /** Доступна ли всегда или по запросу/условиям */
  availability: "всегда" | "по запросу" | "зависит от наличия техники";
}

export interface ProductCardData {
  /** Код продукта из t2 (А1, Б2, В1 и т.д.). Уникальный идентификатор. */
  id: string;
  /** Буква категории (А–Ж). */
  category: ProductCategoryId;
  /** Название категории для отображения. */
  categoryLabel: string;
  /** Название продукта. */
  title: string;
  /** Краткое описание (суть продукта из t2 §3 или lead из route-details). */
  summary: string;
  /** Длительность из t2. */
  duration: string;
  /** Статус продукта из t2 §1. */
  status: ProductStatusId;
  /** Цена «от» — всегда null (статус «неизвестно», нет согласованных цифр владельца). */
  priceFrom: null;
  /** Подпись к цене для отображения. */
  priceLabel: string;
  /** Минимальная группа (всегда «уточняется (A4)» за исключением Б2B — «за группу»). */
  minGroup: string;
  /** Максимальная группа — либо строка для простых случаев, либо конфигурации. */
  maxGroup: string | GroupCapacityConfig[];
  /** Покрываемые клиентские сегменты S1–S10 из t1. */
  segments: ClientSegment[];
  /** Имя изображения для `<Picture name="...">` (см. IMAGE_WIDTHS в site-data.ts). */
  imageName: string;
  /** Альтернативный текст изображения. */
  imageAlt: string;
  /** CTA на сайте из t2 §3. */
  cta: string;
  /** Ссылка на страницу продукта или на заявку. */
  linkTo: "/marshrut-yalangas" | "/marshrut-aigir" | "/marshrut-yandyk" | "/marshruty/$slug" | "/booking";
  /** Параметры для dynamic-роута /marshruty/$slug. */
  linkParams?: { slug: string } | undefined;
  /** Хэш для ссылки на заявку. */
  linkHash?: string | undefined;
  /** Признак партнёрского продукта (сплав исполняет партнёр). */
  partnerProduct: boolean;
  /** Признак того, что продукт не выводится как отдельная карточка в витрине
   * (опция к ядру, допродажа). Отображается в каталоге с пометкой. */
  notInVitrine: boolean;
  /** Дополнительное поле: варианты конфигурации вместимости (для Ялангаса и др.) */
  capacityConfigs?: GroupCapacityConfig[];
  /** Примечание для больших групп */
  largeGroupNote?: string;
}

/** Метки статусов для отображения. */
export const PRODUCT_STATUS_LABELS: Record<ProductStatusId, string> = {
  "в продаже": "В продаже",
  "пилот сезона": "Пилот сезона",
  "по запросу": "По запросу",
  "в разработке": "В разработке",
  "анонс / лист ожидания": "Анонс / лист ожидания",
  "пилот сезона (опция к ядру)": "Пилот сезона (опция к ядру)",
  "по запросу (опция к ядру)": "По запросу (опция к ядру)",
  "пилот (по запросу)": "Пилот (по запросу)",
} as const;

/** Метки категорий для отображения. */
export const PRODUCT_CATEGORY_LABELS: Record<ProductCategoryId, string> = {
  А: "Однодневные пешие маршруты",
  Б: "Авторские однодневные маршруты",
  В: "Комбинированные маршруты (горы + вода)",
  Г: "Сплавы по рекам",
  Д: "Многодневные программы",
  Е: "Детские и семейные маршруты",
  Ё: "Корпоративный формат / тимбилдинг",
  Ж: "Направления в разработке и анонс",
} as const;

/** Доступные значения фильтров. */
export const PRODUCT_FILTERS = {
  statuses: [
    "в продаже",
    "пилот сезона",
    "по запросу",
    "в разработке",
    "анонс / лист ожидания",
  ] as ProductStatusId[],
  durations: ["1 день", "2 дня", "3 дня", "1–4 дня", "до 7 дней", "8–9 дней", "2–3 дня", "1–2 дня", "3–5 дней"] as const,
  segments: ["S1", "S2", "S3", "S4", "S5", "S6", "S7", "S8", "S9", "S10"] as ClientSegment[],
} as const;

/**
 * Продуктовая линейка A–Ж (21 продукт в 7 категориях, источник — t2).
 * Цены пустые, даты не указаны, отзывов нет — в соответствии с правилом достоверности.
 */
export const PRODUCT_CATALOG: ProductCardData[] = [
  // ========== А. Однодневные пешие маршруты ==========
  {
    id: "А1",
    category: "А",
    categoryLabel: PRODUCT_CATEGORY_LABELS.А,
    title: "Ялангас (1 297 м)",
    summary:
      "Высшая точка — 1 297 метров. Открытый гребень с круговой панорамой уральских хребтов; пеший подъём или формат с квадро-заброской к началу тропы. Выезд из Белорецка.",
    duration: "1 день",
    status: "в продаже",
    priceFrom: null,
    priceLabel: "цена по запросу",
    minGroup: "уточняется (A4)",
    maxGroup: [
      { label: "Стандартный выезд", maxPaying: 11, description: "2 квадроцикла: гид + 5 клиентов + 6 клиентов. Аренда 2 квадроциклов — 8 000 ₽/выезд.", availability: "всегда" },
      { label: "Расширенный выезд", maxPaying: 17, description: "3 квадроцикла: +6 клиентов. Третий квадроцикл привлекается дополнительно. Стоимость третьего квадроцикла уточняется.", availability: "зависит от наличия техники" },
    ],
    minGroup: "уточняется (A4)",
    maxGroup: "до 11 (стандарт) / до 17 (расширенный)",
    segments: ["S1", "S6"],
    imageName: "yalangas-ridge",
    imageAlt: "Открытый горный гребень хребта Ялангас на Южном Урале",
    cta: "Узнать о выезде",
    linkTo: "/marshrut-yalangas",
    linkParams: undefined,
    linkHash: undefined,
    partnerProduct: false,
    notInVitrine: false,
    capacityConfigs: [
      { label: "Стандартный выезд", maxPaying: 11, description: "2 квадроцикла: гид + 5 клиентов + 6 клиентов. Аренда 2 квадроциклов — 8 000 ₽/выезд.", availability: "всегда" },
      { label: "Расширенный выезд", maxPaying: 17, description: "3 квадроцикла: +6 клиентов. Третий квадроцикл привлекается дополнительно. Стоимость третьего квадроцикла уточняется.", availability: "зависит от наличия техники" },
    ],
    largeGroupNote: "Путешествуете большой компанией? Организуем выезд с учётом количества участников: при необходимости привлекаем дополнительную технику, транспорт и сопровождающих. Возможности и условия согласовываются индивидуально.",
  },
  {
    id: "А2",
    category: "А",
    categoryLabel: PRODUCT_CATEGORY_LABELS.А,
    title: "Айгир / Зубы Шурале (689 м)",
    summary:
      "Зубчатые скалы Зубы Шурале на хребте Караташ, лесные тропы, каменные россыпи, открытые виды на долину Малого Инзера. Выезд из Белорецка.",
    duration: "1 день",
    status: "в продаже",
    priceFrom: null,
    priceLabel: "цена по запросу",
    minGroup: "уточняется (A4)",
    maxGroup: "индивидуально",
    segments: ["S1", "S6"],
    imageName: "aigir-real",
    imageAlt: "Скалы у станции Айгир на рассвете: туман в долине и хребт Караташ",
    cta: "Узнать о выезде",
    linkTo: "/marshrut-aigir",
    linkParams: undefined,
    linkHash: undefined,
    partnerProduct: false,
    notInVitrine: false,
    largeGroupNote: "Путешествуете большой компанией? Организуем выезд с учётом количества участников: при необходимости привлекаем дополнительную технику, транспорт и сопровождающих. Возможности и условия согласовываются индивидуально.",
  },
  {
    id: "А3",
    category: "А",
    categoryLabel: PRODUCT_CATEGORY_LABELS.А,
    title: "Яндык (929 м)",
    summary:
      "Тихий горный день среди лесов, травянистых склонов и кварцитовых останцев хребта Маярдак — мягкий маршрут для знакомства с Уралом. Выезд из Белорецка.",
    duration: "1 день",
    status: "в продаже",
    priceFrom: null,
    priceLabel: "цена по запросу",
    minGroup: "уточняется (A4)",
    maxGroup: "индивидуально",
    segments: ["S1", "S6"],
    imageName: "yandyk",
    imageAlt: "Травянистый гребень горы Яндык в вечернем свете",
    cta: "Узнать о выезде",
    linkTo: "/marshrut-yandyk",
    linkParams: undefined,
    linkHash: undefined,
    partnerProduct: false,
    notInVitrine: false,
    largeGroupNote: "Путешествуете большой компанией? Организуем выезд с учётом количества участников: при необходимости привлекаем дополнительную технику, транспорт и сопровождающих. Возможности и условия согласовываются индивидуально.",
  },

  // ========== Б. Авторские однодневные маршруты ==========
  {
    id: "Б1",
    category: "Б",
    categoryLabel: PRODUCT_CATEGORY_LABELS.Б,
    title: "«Каменный лабиринт» (Каменная река + Яндык)",
    summary:
      "Каменная река и хребет Маярдак: километры камня, который течёт как вода, и тихие травянистые вершины над ним. Один день, без ночёвки. Пилот сезона.",
    duration: "1 день",
    status: "пилот сезона",
    priceFrom: null,
    priceLabel: "цена по запросу",
    minGroup: "уточняется (A4)",
    maxGroup: "индивидуально",
    segments: ["S1", "S5", "S7"],
    imageName: "gallery-1",
    imageAlt: "Каменная река и хребет Маярдак: каменные поля и травянистые вершины",
    cta: "Узнать о выезде",
    linkTo: "/marshruty/$slug",
    linkParams: { slug: "kamennyy-labirint" },
    linkHash: undefined,
    partnerProduct: false,
    notInVitrine: false,
    largeGroupNote: "Путешествуете большой компанией? Организуем выезд с учётом количества участников: при необходимости привлекаем дополнительную технику, транспорт и сопровождающих. Возможности и условия согласовываются индивидуально.",
  },
  {
    id: "Б2",
    category: "Б",
    categoryLabel: PRODUCT_CATEGORY_LABELS.Б,
    title: "«Синие скалы и Арский камень»",
    summary:
      "Скальный маршрут над Белой: отвесные стены, смотровые площадки и широкая петля реки внизу. Короткий крутой подъём, вид без многодневки. Пилот сезона.",
    duration: "1 день",
    status: "пилот сезона",
    priceFrom: null,
    priceLabel: "цена по запросу",
    minGroup: "уточняется (A4)",
    maxGroup: "индивидуально",
    segments: ["S1", "S5", "S7"],
    imageName: "zuby-shurale",
    imageAlt: "Синие скалы и Арский камень: скальные стены над долиной Белой",
    cta: "Узнать о выезде",
    linkTo: "/marshruty/$slug",
    linkParams: { slug: "siniye-skaly" },
    linkHash: undefined,
    partnerProduct: false,
    notInVitrine: false,
    largeGroupNote: "Путешествуете большой компанией? Организуем выезд с учётом количества участников: при необходимости привлекаем дополнительную технику, транспорт и сопровождающих. Возможности и условия согласовываются индивидуально.",
  },
  {
    id: "Б3",
    category: "Б",
    categoryLabel: PRODUCT_CATEGORY_LABELS.Б,
    title: "«Вкус Урала» (гастрономический)",
    summary:
      "Гастрономический выход: короткая тропа, костёр, башкирские продукты и разговор о том, что растёт и живёт в этих горах. Опция к ядру — не отдельный продукт в витрине (бизнес-аудит §4).",
    duration: "1 день",
    status: "пилот сезона (опция к ядру)",
    priceFrom: null,
    priceLabel: "цена по запросу",
    minGroup: "уточняется (A4)",
    maxGroup: "индивидуально",
    segments: ["S1", "S5"],
    imageName: "gastro",
    imageAlt: "Гастрономический выход: башкирские продукты и обед у костра",
    cta: "Узнать о выезде",
    linkTo: "/booking",
    linkHash: "request",
    partnerProduct: false,
    notInVitrine: true,
    largeGroupNote: "Путешествуете большой компанией? Организуем выезд с учётом количества участников: при необходимости привлекаем дополнительную технику, транспорт и сопровождающих. Возможности и условия согласовываются индивидуально.",
  },
  {
    id: "Б4",
    category: "Б",
    categoryLabel: PRODUCT_CATEGORY_LABELS.Б,
    title: "«Медвежий хребет» (Зубчатки + Малиновая)",
    summary:
      "Инзерские Зубчатки и гора Малиновая за два дня: ночёвка в лесу, рассвет на гребне и скалы, которые видно за десятки километров. По запросу, не в пилоте первого сезона.",
    duration: "2 дня",
    status: "по запросу",
    priceFrom: null,
    priceLabel: "цена по запросу",
    minGroup: "уточняется (A4)",
    maxGroup: "индивидуально",
    segments: ["S1", "S5", "S7"],
    imageName: "zubchatki",
    imageAlt: "Инзерские Зубчатки и Малиновая: двухдневный маршрут с ночёвкой",
    cta: "Запросить программу",
    linkTo: "/marshruty/$slug",
    linkParams: { slug: "medvezhiy-hrebet" },
    linkHash: undefined,
    partnerProduct: false,
    notInVitrine: false,
    largeGroupNote: "Путешествуете большой компанией? Организуем выезд с учётом количества участников: при необходимости привлекаем дополнительную технику, транспорт и сопровождающих. Возможности и условия согласовываются индивидуально.",
  },
  {
    id: "Б5",
    category: "Б",
    categoryLabel: PRODUCT_CATEGORY_LABELS.Б,
    title: "«Спортивный Урал» (трейл / скандинавская ходьба)",
    summary:
      "Трейл и скандинавская ходьба по хребтам: быстрее обычного похода, но с гидом. Опция к ядру, не отдельный продукт в витрине (бизнес-аудит §4).",
    duration: "1 день",
    status: "по запросу (опция к ядру)",
    priceFrom: null,
    priceLabel: "цена по запросу",
    minGroup: "уточняется (A4)",
    maxGroup: "индивидуально",
    segments: ["S8"],
    imageName: "gallery-3",
    imageAlt: "Горная трасса для трейла и скандинавской ходьбы на Южном Урале",
    cta: "Запросить программу",
    linkTo: "/booking",
    linkHash: "request",
    partnerProduct: false,
    notInVitrine: true,
    largeGroupNote: "Путешествуете большой компанией? Организуем выезд с учётом количества участников: при необходимости привлекаем дополнительную технику, транспорт и сопровождающих. Возможности и условия согласовываются индивидуально.",
  },

  // ========== В. Комбинированные маршруты (пеший + водный) ==========
  {
    id: "В1",
    category: "В",
    categoryLabel: PRODUCT_CATEGORY_LABELS.В,
    title: "«Два лица Урала» (скалы + сплав по Белой)",
    summary:
      "Скалы сверху, река снизу: первый день — на гребне Синих скал, второй — сплав по Белой до Азапкиной поляны. Один organisator, одна логистика. Пилот сезона.",
    duration: "2 дня",
    status: "пилот сезона",
    priceFrom: null,
    priceLabel: "цена по запросу",
    minGroup: "уточняется (A4)",
    maxGroup: "индивидуально",
    segments: ["S2", "S6"],
    imageName: "rafting",
    imageAlt: "Синие скалы и сплав по реке Белой: два лица Урала",
    cta: "Запросить программу",
    linkTo: "/marshruty/$slug",
    linkParams: { slug: "dva-lica-urala" },
    linkHash: undefined,
    partnerProduct: false,
    notInVitrine: false,
    largeGroupNote: "Путешествуете большой компанией? Организуем выезд с учётом количества участников: при необходимости привлекаем дополнительную технику, транспорт и сопровождающих. Возможности и условия согласовываются индивидуально.",
  },
  {
    id: "В2",
    category: "В",
    categoryLabel: PRODUCT_CATEGORY_LABELS.В,
    title: "«Горы + река» (Ялангас + сплав по Инзеру)",
    summary:
      "Подъём на Ялангас (1 297 м) и сплав по Инзеру: один выезд, два лица Урала. По запросу, в проработке к флагману «Южный Урал за 3 дня».",
    duration: "3 дня",
    status: "по запросу",
    priceFrom: null,
    priceLabel: "цена по запросу",
    minGroup: "уточняется (A4)",
    maxGroup: "индивидуально",
    segments: ["S2", "S6"],
    imageName: "yandyk",
    imageAlt: "Ялангас и сплав по Инзеру: горы и вода за один выезд",
    cta: "Запросить программу",
    linkTo: "/marshruty/$slug",
    linkParams: { slug: "gory-i-reka" },
    linkHash: undefined,
    partnerProduct: false,
    notInVitrine: false,
    largeGroupNote: "Путешествуете большой компанией? Организуем выезд с учётом количества участников: при необходимости привлекаем дополнительную технику, транспорт и сопровождающих. Возможности и условия согласовываются индивидуально.",
  },

  // ========== Г. Сплавы по рекам (партнёр исполняет) ==========
  {
    id: "Г1",
    category: "Г",
    categoryLabel: PRODUCT_CATEGORY_LABELS.Г,
    title: "Сплав по реке Белой (Арский камень → Азапкина поляна)",
    summary:
      "Однодневный сплав по Белой вдоль известняковых скал от Арского камня до Азапкиной поляны. Сплав исполняется партнёром — честная маркировка на сайте.",
    duration: "1 день",
    status: "в продаже",
    priceFrom: null,
    priceLabel: "цена по запросу",
    minGroup: "уточняется (A4)",
    maxGroup: "индивидуально",
    segments: ["S2", "S3"],
    imageName: "rafting",
    imageAlt: "Сплав по реке Белой вдоль известняковых скал",
    cta: "Узнать о выезде",
    linkTo: "/booking",
    linkHash: "request",
    partnerProduct: true,
    notInVitrine: false,
    largeGroupNote: "Путешествуете большой компанией? Организуем выезд с учётом количества участников: при необходимости привлекаем дополнительную технику, транспорт и сопровождающих. Возможности и условия согласовываются индивидуально.",
  },
  {
    id: "Г2",
    category: "Г",
    categoryLabel: PRODUCT_CATEGORY_LABELS.Г,
    title: "Сплавы по Инзеру, Зилиму, Ай, Агидель",
    summary:
      "Водные маршруты от 1 до 4 дней по рекам Инзер, Зилим, Ай и Агидель. Сплав исполняется партнёром — условия, цены и безопасность на воде уточняются с ним.",
    duration: "1–4 дня",
    status: "в продаже",
    priceFrom: null,
    priceLabel: "цена по запросу",
    minGroup: "уточняется (A4)",
    maxGroup: "индивидуально",
    segments: ["S2", "S3"],
    imageName: "rafting",
    imageAlt: "Сплавы по Инзеру, Зилиму, Ай и Агидель",
    cta: "Узнать о выезде",
    linkTo: "/booking",
    linkHash: "request",
    partnerProduct: true,
    notInVitrine: false,
    largeGroupNote: "Путешествуете большой компанией? Организуем выезд с учётом количества участников: при необходимости привлекаем дополнительную технику, транспорт и сопровождающих. Возможности и условия согласовываются индивидуально.",
  },

  // ========== Д. Многодневные программы ==========
  {
    id: "Д1",
    category: "Д",
    categoryLabel: PRODUCT_CATEGORY_LABELS.Д,
    title: "«Первые горы Урала»",
    summary:
      "Спокойное знакомство с регионом: лесные тропы, кварцитовые останцы и Каменная река. База в Белорецке, радиальные выходы. 2 дня.",
    duration: "2 дня",
    status: "в продаже",
    priceFrom: null,
    priceLabel: "цена по запросу",
    minGroup: "уточняется (A4)",
    maxGroup: "индивидуально",
    segments: ["S2", "S3"],
    imageName: "yandyk",
    imageAlt: "Первые горы Урала: лесные тропы и кварцитовые останцы",
    cta: "Запросить программу",
    linkTo: "/booking",
    linkHash: "request",
    partnerProduct: false,
    notInVitrine: false,
    largeGroupNote: "Путешествуете большой компанией? Организуем выезд с учётом количества участников: при необходимости привлекаем дополнительную технику, транспорт и сопровождающих. Возможности и условия согласовываются индивидуально.",
  },
  {
    id: "Д2",
    category: "Д",
    categoryLabel: PRODUCT_CATEGORY_LABELS.Д,
    title: "«Скалы и река»",
    summary:
      "Урал с двух сторон: Синие скалы и Арская скала сверху, летний сплав по реке Белой снизу. 2 дня, база в Белорецке.",
    duration: "2 дня",
    status: "в продаже",
    priceFrom: null,
    priceLabel: "цена по запросу",
    minGroup: "уточняется (A4)",
    maxGroup: "индивидуально",
    segments: ["S2", "S3"],
    imageName: "zuby-shurale-valley",
    imageAlt: "Скалы и река: Синие скалы и сплав по Белой",
    cta: "Запросить программу",
    linkTo: "/booking",
    linkHash: "request",
    partnerProduct: false,
    notInVitrine: false,
    largeGroupNote: "Путешествуете большой компанией? Организуем выезд с учётом количества участников: при необходимости привлекаем дополнительную технику, транспорт и сопровождающих. Возможности и условия согласовываются индивидуально.",
  },
  {
    id: "Д3",
    category: "Д",
    categoryLabel: PRODUCT_CATEGORY_LABELS.Д,
    title: "«Большой Урал»",
    summary:
      "Открытые хребты и каменные зубья: Ялангас с обзором 360°, Инзерские Зубчатки и Айгир. 3 дня, для приезжих из Уфы, Магнитогорска и Челябинска.",
    duration: "3 дня",
    status: "в продаже",
    priceFrom: null,
    priceLabel: "цена по запросу",
    minGroup: "уточняется (A4)",
    maxGroup: "индивидуально",
    segments: ["S2", "S3"],
    imageName: "yalangas-ridge",
    imageAlt: "Большой Урал: Ялангас, Зубчатки и Айгир за 3 дня",
    cta: "Запросить программу",
    linkTo: "/booking",
    linkHash: "request",
    partnerProduct: false,
    notInVitrine: false,
    largeGroupNote: "Путешествуете большой компанией? Организуем выезд с учётом количества участников: при необходимости привлекаем дополнительную технику, транспорт и сопровождающих. Возможности и условия согласовываются индивидуально.",
  },
  {
    id: "Д4",
    category: "Д",
    categoryLabel: PRODUCT_CATEGORY_LABELS.Д,
    title: "«Горная неделя» / маршрут № 59",
    summary:
      "Радиальные выходы из Белорецка (Малиновая, Каменная река, Ялангас, Зубчатки, Синие скалы) или недельный водный маршрут по следам Всесоюзного маршрута № 59 по реке Белой. До 7 дней.",
    duration: "до 7 дней",
    status: "в продаже",
    priceFrom: null,
    priceLabel: "цена по запросу",
    minGroup: "уточняется (A4)",
    maxGroup: "индивидуально",
    segments: ["S2", "S3"],
    imageName: "gallery-7",
    imageAlt: "Горная неделя: радиальные выходы из Белорецка",
    cta: "Запросить программу",
    linkTo: "/booking",
    linkHash: "request",
    partnerProduct: false,
    notInVitrine: false,
    largeGroupNote: "Путешествуете большой компанией? Организуем выезд с учётом количества участников: при необходимости привлекаем дополнительную технику, транспорт и сопровождающих. Возможности и условия согласовываются индивидуально.",
  },
  {
    id: "Д5",
    category: "Д",
    categoryLabel: PRODUCT_CATEGORY_LABELS.Д,
    title: "«Южный Урал за 3 дня» (флагман для приезжих)",
    summary:
      "Флагманская 3-дневная программа для приезжих из Уфы, Магнитогорска и Челябинска: база в Белорецке, трансфер, размещение, питание. В разработке — упаковывается.",
    duration: "3 дня",
    status: "в разработке",
    priceFrom: null,
    priceLabel: "цена по запросу",
    minGroup: "уточняется (A4)",
    maxGroup: "индивидуально",
    segments: ["S2", "S3"],
    imageName: "gallery-9",
    imageAlt: "Южный Урал за 3 дня: флагманская программа для приезжих",
    cta: "Запросить программу",
    linkTo: "/booking",
    linkHash: "request",
    partnerProduct: false,
    notInVitrine: false,
    largeGroupNote: "Путешествуете большой компанией? Организуем выезд с учётом количества участников: при необходимости привлекаем дополнительную технику, транспорт и сопровождающих. Возможности и условия согласовываются индивидуально.",
  },

  // ========== Е. Детские и семейные маршруты ==========
  {
    id: "Е1",
    category: "Е",
    categoryLabel: PRODUCT_CATEGORY_LABELS.Е,
    title: "«Первые горы» (детский, с родителями, 7–14 лет)",
    summary:
      "Первый настоящий поход для ребёнка: короткая тропа, чай из термоса, камень, на который можно залезть. Родители идут с детьми. Пилот сезона.",
    duration: "1 день",
    status: "пилот сезона",
    priceFrom: null,
    priceLabel: "цена по запросу",
    minGroup: "уточняется (A4)",
    maxGroup: "индивидуально",
    segments: ["S4", "S5", "S9"],
    imageName: "gallery-5",
    imageAlt: "Детский маршрут «Первые горы»: родители и дети на тропе",
    cta: "Записать ребёнка",
    linkTo: "/booking",
    linkHash: "request",
    partnerProduct: false,
    notInVitrine: false,
    largeGroupNote: "Путешествуете большой компанией? Организуем выезд с учётом количества участников: при необходимости привлекаем дополнительную технику, транспорт и сопровождающих. Возможности и условия согласовываются индивидуально.",
  },
  {
    id: "Е2",
    category: "Е",
    categoryLabel: PRODUCT_CATEGORY_LABELS.Е,
    title: "«Школа следопыта» (образовательный, 8–14 лет)",
    summary:
      "Образовательный выход: читать следы, определять деревья, ставить палатку и понимать, куда идти, если телефон сел. Пилот (по запросу).",
    duration: "1 день",
    status: "пилот (по запросу)",
    priceFrom: null,
    priceLabel: "цена по запросу",
    minGroup: "уточняется (A4)",
    maxGroup: "индивидуально",
    segments: ["S5", "S9"],
    imageName: "gallery-6",
    imageAlt: "Школа следопыта: следы, деревья, ориентирование для детей",
    cta: "Записать ребёнка",
    linkTo: "/booking",
    linkHash: "request",
    partnerProduct: false,
    notInVitrine: false,
    largeGroupNote: "Путешествуете большой компанией? Организуем выезд с учётом количества участников: при необходимости привлекаем дополнительную технику, транспорт и сопровождающих. Возможности и условия согласовываются индивидуально.",
  },

  // ========== Ё. Корпоративный формат / тимбилдинг ==========
  {
    id: "Ё1",
    category: "Ё",
    categoryLabel: PRODUCT_CATEGORY_LABELS.Ё,
    title: "«Горизонт команды» (тимбилдинг с психологом)",
    summary:
      "Тимбилдинг, где команда сначала идёт вместе, а потом говорит о том, как она работает. Гид ведёт тропу, психолог поддерживает разговор. Продаётся за группу, а не за человека.",
    duration: "1–2 дня",
    status: "в продаже",
    priceFrom: null,
    priceLabel: "цена по запросу",
    minGroup: "за группу",
    maxGroup: "индивидуально",
    segments: ["S3"],
    imageName: "gallery-8",
    imageAlt: "Тимбилдинг с психологом: команда на горном маршруте",
    cta: "Запросить программу",
    linkTo: "/booking",
    linkHash: "request",
    partnerProduct: false,
    notInVitrine: false,
    largeGroupNote: "Путешествуете большой компанией? Организуем выезд с учётом количества участников: при необходимости привлекаем дополнительную технику, транспорт и сопровождающих. Возможности и условия согласовываются индивидуально.",
  },

  // ========== Ж. Направления в разработке и анонс ==========
  {
    id: "Ж1",
    category: "Ж",
    categoryLabel: PRODUCT_CATEGORY_LABELS.Ж,
    title: "«Таганай — подготовка» (школа альпинизма)",
    summary:
      "Учебная площадка для тех, кто хочет понимать горы: снаряжение, страховка, движение по рельефу. В разработке — не продукт, без снаряжения и второго инструктора.",
    duration: "2–3 дня",
    status: "в разработке",
    priceFrom: null,
    priceLabel: "цена по запросу",
    minGroup: "уточняется (A4)",
    maxGroup: "индивидуально",
    segments: ["S10"],
    imageName: "gallery-10",
    imageAlt: "Таганай: подготовка к школе альпинизма",
    cta: "Запросить программу",
    linkTo: "/booking",
    linkHash: "request",
    partnerProduct: false,
    notInVitrine: false,
  },
  {
    id: "Ж2",
    category: "Ж",
    categoryLabel: PRODUCT_CATEGORY_LABELS.Ж,
    title: "«Солнечная Долина»",
    summary:
      "Выезд в Солнечную Долину. Формат и даты появятся, когда программа будет собрана и проверена. Рекомендация бизнес-аудита — убрать с витрины.",
    duration: "1–2 дня",
    status: "в разработке",
    priceFrom: null,
    priceLabel: "цена по запросу",
    minGroup: "уточняется (A4)",
    maxGroup: "индивидуально",
    segments: ["S10"],
    imageName: "gallery-11",
    imageAlt: "Солнечная Долина: выезд на курорт",
    cta: "Запросить программу",
    linkTo: "/booking",
    linkHash: "request",
    partnerProduct: false,
    notInVitrine: false,
  },
  {
    id: "Ж3",
    category: "Ж",
    categoryLabel: PRODUCT_CATEGORY_LABELS.Ж,
    title: "Киргизия (тур 8–9 дней)",
    summary:
      "Горные маршруты в Киргизии по договорённости с партнёрами на месте. Логистику и программу собираем под группу. Анонс / лист ожидания — без статуса туроператора продавать как ИП нельзя.",
    duration: "8–9 дней",
    status: "анонс / лист ожидания",
    priceFrom: null,
    priceLabel: "цена по запросу",
    minGroup: "уточняется (A4)",
    maxGroup: "индивидуально",
    segments: ["S10"],
    imageName: "gallery-12",
    imageAlt: "Киргизия: горный тур на 8–9 дней, лист ожидания",
    cta: "Лист ожидания",
    linkTo: "/booking",
    linkHash: "request",
    partnerProduct: false,
    notInVitrine: false,
  },
  {
    id: "Ж4",
    category: "Ж",
    categoryLabel: PRODUCT_CATEGORY_LABELS.Ж,
    title: "«Киргизия — подготовка в Урале»",
    summary:
      "Подготовительный выезд перед поездкой в Киргизию: несколько дней в горах с рюкзаком, акклиматизация, техника. В разработке — подготовка, а не тур.",
    duration: "3–5 дней",
    status: "в разработке",
    priceFrom: null,
    priceLabel: "цена по запросу",
    minGroup: "уточняется (A4)",
    maxGroup: "индивидуально",
    segments: ["S10"],
    imageName: "gallery-4",
    imageAlt: "Киргизия: подготовка на Урале перед поездкой в высокие горы",
    cta: "Запросить программу",
    linkTo: "/booking",
    linkHash: "request",
    partnerProduct: false,
    notInVitrine: false,
  },
];

/** Количество продуктов в каталоге. */
export const PRODUCT_COUNT = PRODUCT_CATALOG.length;

/** Доступные буквы категорий для фильтра. */
export const PRODUCT_CATEGORY_IDS: ProductCategoryId[] = ["А", "Б", "В", "Г", "Д", "Е", "Ё", "Ж"];

/**
 * Фильтрует каталог по заданным критериям.
 * Пустой массив критериев означает «не фильтровать по этому полю».
 */
export function filterProducts(
  products: ProductCardData[],
  {
    categories,
    statuses,
    segments,
    search,
  }: {
    categories?: ProductCategoryId[];
    statuses?: ProductStatusId[];
    segments?: ClientSegment[];
    search?: string;
  }
): ProductCardData[] {
  return products.filter((product) => {
    if (categories?.length && !categories.includes(product.category)) return false;
    if (statuses?.length && !statuses.includes(product.status)) return false;
    if (segments?.length && !segments.some((s) => product.segments.includes(s))) return false;
    if (search) {
      const q = search.toLowerCase().trim();
      const haystack = [
        product.id,
        product.title,
        product.summary,
        product.categoryLabel,
        product.duration,
      ].join(" ").toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });
}

/** Сгруппировать продукты по категории. */
export function groupProductsByCategory(products: ProductCardData[]) {
  const groups: Record<ProductCategoryId, ProductCardData[]> = {} as Record<
    ProductCategoryId,
    ProductCardData[]
  >;
  for (const cat of PRODUCT_CATEGORY_IDS) {
    groups[cat] = products.filter((p) => p.category === cat);
  }
  return groups;
}
