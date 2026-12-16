import { InteriorGallery, type InteriorSolution } from "@/components/home/InteriorGallery";
import { getProductsByCategory, type Product } from "@/lib/data/products";

const topky = getProductsByCategory("topky");
const withGlass = (glass: string) => topky.filter((p) => p.specs.some((s) => s.label === "Скло" && s.value === glass));
/** Ціна «від» рахується з каталогу — вручну не вписуємо */
const minPrice = (items: Product[]) => Math.min(...items.map((p) => p.price));

const solutions: InteriorSolution[] = [
  {
    title: "Сучасний мінімалізм",
    text: "Широке пряме скло та рівний кам’яний портал.",
    image: "/images/interior-living.jpg",
    alt: "Вітальня з широким каміном у сірому кам’яному порталі",
    width: 824,
    height: 652,
    href: "/catalog/topky",
    price: minPrice(withGlass("Пряме")),
  },
  {
    title: "Камінь і дерево",
    text: "Топка й дровник в одній композиції.",
    image: "/images/about-interior.jpg",
    alt: "Камін із високим дровником у світлій вітальні",
    width: 688,
    height: 648,
    href: "/catalog/topky",
    price: minPrice(topky),
  },
  {
    title: "Кутова топка",
    text: "Вогонь, який видно з двох боків.",
    image: "/images/interior-wood.jpg",
    alt: "Кутова камінна топка з дровами поруч",
    width: 552,
    height: 572,
    href: "/product/kaminna-topka-corner-75",
    price: minPrice(withGlass("Кутове")),
  },
  {
    title: "Світла штукатурка",
    text: "Топка в білому оздобленні біля вікна.",
    image: "/images/interior-corner.jpg",
    alt: "Камінна топка в білій штукатурці поруч із вікном",
    width: 392,
    height: 472,
    href: "/catalog/topky",
    price: minPrice(topky),
  },
];

export function InteriorSolutions() {
  return <InteriorGallery items={solutions} />;
}
