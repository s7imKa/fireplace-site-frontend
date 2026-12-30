import type { CategorySlug } from "./categories";

/**
 * ⚠️ ДЕМО-ДАНІ.
 * Назви, ціни та характеристики нижче — тимчасовий контент для верстки,
 * а не дані реальних товарів. Замініть їх на дані з вашого API/CMS
 * (функції getProducts / getProduct залишаться тими самими).
 */

export interface Spec {
  label: string;
  value: string;
}

export interface Product {
  /** Є лише в товарів з API */
  id?: string;
  popular?: boolean;
  slug: string;
  name: string;
  category: CategorySlug;
  price: number;
  oldPrice?: number;
  /** true — в наявності, false — під замовлення */
  inStock: boolean;
  manufacturer?: string;
  images: string[];
  /** Перші 6 характеристик показуються на сторінці товару поруч із ціною */
  specs: Spec[];
  description: string;
  /** Комплектація. Якщо відсутня — вкладка показує підказку звернутися до менеджера */
  package?: string[];
  warrantyMonths?: number;
  powerKw: number;
  badge?: string;
}

// Фото товару: public/images/products/<slug>.jpg. TODO: замініть на реальні фото моделей.

const s = (power: number, eff: number, flue: string | null, weight: number): Spec[] =>
  [
    { label: "Потужність", value: `${power} кВт` },
    { label: "ККД", value: `${eff}%` },
    flue ? { label: "Діаметр димоходу", value: flue } : { label: "Димохід", value: "Не потрібен" },
    { label: "Вага", value: `${weight} кг` },
  ];

const items: Product[] = [
  {
    slug: "kaminna-topka-linea-70",
    name: "Камінна топка Linea 70",
    category: "topky",
    price: 82500,
    inStock: true,
    images: ["/images/products/kaminna-topka-linea-70.jpg"],
    specs: [...s(12, 78, "200 мм", 180), { label: "Скло", value: "Пряме" }],
    powerKw: 12,
    description:
      "Сучасна камінна топка для вбудовування в облицювання. Пряме скло відкриває вид на полум’я, а система подачі повітря допомагає підтримувати скло чистим. Підходить для вітальні та заміського будинку.",
    package: ["Топка", "Регулятор подачі повітря", "Рукавиця", "Інструкція з монтажу та експлуатації"],
    warrantyMonths: 24,
  },
  {
    slug: "pich-tondo-8",
    name: "Піч Tondo 8",
    category: "pechi",
    price: 34900,
    inStock: true,
    images: ["/images/products/pich-tondo-8.jpg"],
    specs: [...s(8, 77, "150 мм", 115)],
    powerKw: 8,
    description:
      "Компактна окремо стояча піч на ніжці з поворотною основою. Підходить для будинку, дачі або студії до 80 м².",
    package: ["Піч", "Рукавиця", "Інструкція"],
    warrantyMonths: 24,
  },
  {
    slug: "biokamin-terra-100",
    name: "Біокамін Terra 100",
    category: "biokaminy",
    price: 21400,
    inStock: false,
    images: ["/images/products/biokamin-terra-100.jpg"],
    specs: [...s(3, 95, null, 38)],
    powerKw: 3,
    description:
      "Підлоговий біокамін для тераси чи вітальні. Не потребує димоходу — достатньо стандартної вентиляції приміщення.",
    warrantyMonths: 12,
  },
  {
    slug: "kaminna-topka-prisma-60",
    name: "Камінна топка Prisma 60",
    category: "topky",
    price: 64800,
    inStock: true,
    images: ["/images/products/kaminna-topka-prisma-60.jpg"],
    specs: [...s(9, 79, "180 мм", 140), { label: "Скло", value: "Пряме" }],
    powerKw: 9,
    description: "Компактна топка для невеликих вітальнь та кутових порталів.",
    warrantyMonths: 24,
  },
  {
    slug: "pich-nordline-11",
    name: "Піч Nordline 11",
    category: "pechi",
    price: 47500,
    inStock: true,
    images: ["/images/products/pich-nordline-11.jpg"],
    specs: [...s(11, 78, "150 мм", 160)],
    powerKw: 11,
    description: "Піч із вбудованою нішею для дров та великим склом.",
    warrantyMonths: 24,
  },
  {
    slug: "biokamin-slim-60",
    name: "Біокамін Slim 60",
    category: "biokaminy",
    price: 18000,
    inStock: true,
    images: ["/images/products/biokamin-slim-60.jpg"],
    specs: [...s(2, 95, null, 22)],
    powerKw: 2,
    description: "Вбудований біокамін-пальник для меблевих стінок і порталів.",
    warrantyMonths: 12,
  },
  {
    slug: "kaminna-topka-corner-75",
    name: "Камінна топка Corner 75",
    category: "topky",
    price: 91200,
    inStock: false,
    images: ["/images/products/kaminna-topka-corner-75.jpg"],
    specs: [...s(13, 78, "200 мм", 195), { label: "Скло", value: "Кутове" }],
    powerKw: 13,
    description: "Кутова топка з Г-подібним склом для кутових та пристінних порталів.",
    warrantyMonths: 24,
  },
  {
    slug: "pich-cube-6",
    name: "Піч Cube 6",
    category: "pechi",
    price: 28000,
    inStock: false,
    images: ["/images/products/pich-cube-6.jpg"],
    specs: [...s(6, 75, "120 мм", 90)],
    powerKw: 6,
    description: "Невелика піч для приміщень до 60 м².",
  },
  {
    slug: "biokamin-garden-140",
    name: "Біокамін Garden 140",
    category: "biokaminy",
    price: 39600,
    inStock: true,
    images: ["/images/products/biokamin-garden-140.jpg"],
    specs: [...s(4, 95, null, 64)],
    powerKw: 4,
    description: "Вуличний біокамін-лава для тераси та саду.",
    warrantyMonths: 12,
  },
];

// ДЕМО: додаткові фото-заглушки, щоб було видно гортання галереї. TODO: прибрати, коли будуть фото моделей.
const scenes = (...names: string[]) => names.map((n) => `/images/scenes/${n}.jpg`);

const demoPhotos: Record<CategorySlug, string[]> = {
  topky: scenes("modern", "stone", "corner", "plaster", "loft"),
  pechi: scenes("pechi", "stove-lounge", "lake-house", "country", "fire-hands"),
  biokaminy: scenes("biokaminy", "plaster", "modern", "lake-house", "fire-portal"),
  komplektuyuchi: scenes("komplektuyuchi", "installer", "fire-hands", "stone", "loft"),
};

// ДЕМО: паливо й матеріал, щоб на сторінці товару було шість характеристик. TODO: замінити даними моделей.
const demoExtra: Partial<Record<CategorySlug, [fuel: string, material: string]>> = {
  topky: ["Дрова", "Сталь і шамот"],
  pechi: ["Дрова, брикети", "Сталь"],
  biokaminy: ["Біоетанол", "Нержавіюча сталь"],
};

/** Запасні дані: показуються, лише коли API товарів недоступне */
export const demoProducts: Product[] = items.map((p) => ({
  ...p,
  specs: demoExtra[p.category]
    ? [...p.specs, { label: "Паливо", value: demoExtra[p.category]![0] }, { label: "Матеріал", value: demoExtra[p.category]![1] }]
    : p.specs,
  popular: ["kaminna-topka-linea-70", "pich-tondo-8", "kaminna-topka-prisma-60", "biokamin-terra-100"].includes(p.slug),
  images: [...p.images, ...demoPhotos[p.category]],
}));

/** Характеристики для картки: main — «12 кВт · ККД 78%», flue — «димохід 200 мм». Відсутні пропускаються */
export const getBrief = (p: Product) => {
  const value = (label: string) => p.specs.find((x) => x.label === label)?.value;
  const efficiency = value("ККД");
  const flue = value("Діаметр димоходу");
  return {
    main: [value("Потужність") ?? (p.powerKw ? `${p.powerKw} кВт` : ""), efficiency && `ККД ${efficiency}`].filter(Boolean).join(" · "),
    flue: flue ? `димохід ${flue}` : value("Димохід") ? "димохід не потрібен" : "",
  };
};

export const getPopularProducts = (products: Product[]) => products.filter((p) => p.popular).slice(0, 4);

export const getSimilarProducts = (products: Product[], product: Product, limit = 4) =>
  products
    .filter((p) => p.slug !== product.slug)
    .sort((a, b) => Number(b.category === product.category) - Number(a.category === product.category))
    .slice(0, limit);
