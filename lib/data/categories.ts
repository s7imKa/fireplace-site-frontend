export type CategorySlug = "komplektuyuchi" | "pechi" | "topky" | "biokaminy";

export interface Category {
  slug: CategorySlug;
  title: string;
  /** Назва в однині — для хлібних крихт і карток */
  short: string;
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
    description:
      "Топки для вбудовування в облицювання — основа сучасного каміна. Різні формати скла та способи монтажу.",
    image: "/images/category-topky-v3.jpg",
  },
  {
    slug: "pechi",
    tagline: "Окремо стоячі · Для дому й дачі",
    title: "Печі",
    short: "Піч",
    description:
      "Окремо стоячі печі для опалення будинку, дачі чи студії. Компактні рішення з видимим полум’ям.",
    image: "/images/category-pechi-v4.jpg",
  },
  {
    slug: "biokaminy",
    tagline: "Без димоходу · Для квартир і терас",
    title: "Біокаміни",
    short: "Біокамін",
    description:
      "Живе полум’я без димоходу: для квартир, терас і комерційних просторів.",
    image: "/images/category-biokaminy-v2.jpg",
  },
  {
    slug: "komplektuyuchi",
    tagline: "Димоходи · Коліна · Теплоізоляція",
    title: "Комплектуючі",
    short: "Комплектуючі",
    description:
      "Димохідні труби, коліна, хомути, ревізії та теплоізоляційні плити для монтажу каміна чи печі.",
    image: "/images/category-komplektuyuchi-v2.jpg",
  },
];

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
