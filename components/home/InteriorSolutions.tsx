import { InteriorGallery, type InteriorSolution } from "@/components/home/InteriorGallery";

const solutions: InteriorSolution[] = [
  { title: "Сучасний мінімалізм", text: "Широке пряме скло та рівний портал.", image: "/images/scenes/modern.jpg", ratio: "4 / 3", href: "/catalog/topky" },
  { title: "Камінь і дерево", text: "Топка й дровник в одній композиції.", image: "/images/scenes/stone.jpg", ratio: "1 / 1", href: "/catalog/topky" },
  { title: "Кутова топка", text: "Вогонь, який видно з двох боків.", image: "/images/scenes/corner.jpg", ratio: "4 / 5", href: "/catalog/topky" },
  { title: "Світла штукатурка", text: "Топка в білому оздобленні.", image: "/images/scenes/plaster.jpg", ratio: "16 / 11", href: "/catalog/topky" },
  { title: "Окремостояча піч", text: "Піч як центр затишної вітальні.", image: "/images/scenes/pechi.jpg", ratio: "4 / 5", href: "/catalog/pechi" },
  { title: "Біокамін у квартирі", text: "Живий вогонь без димоходу.", image: "/images/scenes/biokaminy.jpg", ratio: "4 / 3", href: "/catalog/biokaminy" },
  { title: "Лофт", text: "Метал, бетон і відкритий вогонь.", image: "/images/scenes/loft.jpg", ratio: "1 / 1", href: "/catalog/topky" },
  { title: "Заміський будинок", text: "Камін у просторій вітальні.", image: "/images/scenes/country.jpg", ratio: "16 / 11", href: "/catalog/topky" },
];

export function InteriorSolutions() {
  return <InteriorGallery items={solutions} />;
}
