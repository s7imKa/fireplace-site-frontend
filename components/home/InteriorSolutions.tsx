import { InteriorGallery, type InteriorSolution } from "@/components/home/InteriorGallery";

/**
 * Тимчасово без фото: плитки показують заглушку. Коли з’являться реальні фото інтер’єрів,
 * додайте image, alt і розмір файлу (width, height) — пропорції плитки візьмуться з них.
 */
const solutions: InteriorSolution[] = [
  { title: "Сучасний мінімалізм", text: "Широке пряме скло та рівний портал.", width: 1600, height: 1200, href: "/catalog/topky" },
  { title: "Камінь і дерево", text: "Топка й дровник в одній композиції.", width: 1200, height: 1200, href: "/catalog/topky" },
  { title: "Кутова топка", text: "Вогонь, який видно з двох боків.", width: 1200, height: 1500, href: "/catalog/topky" },
  { title: "Світла штукатурка", text: "Топка в білому оздобленні.", width: 1600, height: 1100, href: "/catalog/topky" },
  { title: "Окремостояча піч", text: "Піч як центр затишної вітальні.", width: 1200, height: 1500, href: "/catalog/pechi" },
  { title: "Біокамін у квартирі", text: "Живий вогонь без димоходу.", width: 1600, height: 1200, href: "/catalog/biokaminy" },
  { title: "Лофт", text: "Метал, бетон і відкритий вогонь.", width: 1200, height: 1200, href: "/catalog/topky" },
  { title: "Заміський будинок", text: "Камін у просторій вітальні.", width: 1600, height: 1100, href: "/catalog/topky" },
];

export function InteriorSolutions() {
  return <InteriorGallery items={solutions} />;
}
