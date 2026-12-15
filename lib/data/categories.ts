export type CategorySlug = "komplektuyuchi" | "pechi" | "topky" | "biokaminy";

export interface Category {
  slug: CategorySlug;
  title: string;
  /** Назва в однині — для хлібних крихт і карток */
  short: string;
  description: string;
  image: string;
}

export const categories: Category[] = [
  {
    slug: "topky",
    title: "Камінні топки",
    short: "Камінна топка",
    description:
      "Топки для вбудовування в облицювання — основа сучасного каміна. Різні формати скла та способи монтажу.",
    image: "/images/category-topky-v2.jpg",
  },
  {
    slug: "pechi",
    title: "Печі",
    short: "Піч",
    description:
      "Окремо стоячі печі для опалення будинку, дачі чи студії. Компактні рішення з видимим полум’ям.",
    image: "/images/category-pechi-v3.jpg",
  },
  {
    slug: "biokaminy",
    title: "Біокаміни",
    short: "Біокамін",
    description:
      "Живе полум’я без димоходу: для квартир, терас і комерційних просторів.",
    image: "/images/category-biokaminy-bio.jpg",
  },
  {
    slug: "komplektuyuchi",
    title: "Комплектуючі",
    short: "Комплектуючі",
    description:
      "Димохідні труби, коліна, хомути, ревізії та теплоізоляційні плити для монтажу каміна чи печі.",
    image: "/images/category-komplektuyuchi.jpg",
  },
];

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
