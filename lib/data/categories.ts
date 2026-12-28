export type CategorySlug = "komplektuyuchi" | "pechi" | "topky" | "biokaminy";

export interface Category {
  slug: CategorySlug;
  title: string;
  /** Назва в однині — для хлібних крихт і карток */
  short: string;
  /** Знахідний відмінок: «Встановимо камінну топку» */
  accusative: string;
  description: string;
  /** Короткий підпис для компактних карток */
  tagline: string;
  image: string;
}

export const categories: Category[] = [
  {
    slug: "topky",
    tagline: "Для вбудовування в облицювання",
    title: "Камінні топки",
    short: "Камінна топка",
    accusative: "камінну топку",
    description:
      "Топки для вбудовування в облицювання — основа сучасного каміна. Різні формати скла та способи монтажу.",
    image: "/images/scenes/topky.jpg",
  },
  {
    slug: "pechi",
    tagline: "Окремо стоячі · Для дому й дачі",
    title: "Печі",
    short: "Піч",
    accusative: "піч",
    description:
      "Окремо стоячі печі для опалення будинку, дачі чи студії. Компактні рішення з видимим полум’ям.",
    image: "/images/scenes/pechi.jpg",
  },
  {
    slug: "biokaminy",
    tagline: "Без димоходу · Для квартир і терас",
    title: "Біокаміни",
    short: "Біокамін",
    accusative: "біокамін",
    description:
      "Живе полум’я без димоходу: для квартир, терас і комерційних просторів.",
    image: "/images/scenes/biokaminy.jpg",
  },
  {
    slug: "komplektuyuchi",
    tagline: "Димоходи · Коліна · Теплоізоляція",
    title: "Комплектуючі",
    short: "Комплектуючі",
    accusative: "комплектуючі",
    description:
      "Димохідні труби, коліна, хомути, ревізії та теплоізоляційні плити для монтажу каміна чи печі.",
    image: "/images/scenes/komplektuyuchi.jpg",
  },
];

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
