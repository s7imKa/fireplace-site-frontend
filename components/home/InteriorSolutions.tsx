import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/Primitives";
import { getProductsByCategory, type Product } from "@/lib/data/products";
import { formatPrice } from "@/lib/format";

const topky = getProductsByCategory("topky");
const withGlass = (glass: string) => topky.filter((p) => p.specs.some((s) => s.label === "Скло" && s.value === glass));
/** Ціна «від» рахується з каталогу — вручну не вписуємо */
const minPrice = (items: Product[]) => Math.min(...items.map((p) => p.price));

const solutions = [
  {
    title: "Сучасний мінімалізм",
    text: "Широке пряме скло та рівний кам’яний портал.",
    image: "/images/interior-living.jpg",
    alt: "Вітальня з широким каміном у сірому кам’яному порталі",
    href: "/catalog/topky",
    price: minPrice(withGlass("Пряме")),
  },
  {
    title: "Камінь і дерево",
    text: "Топка й дровник в одній композиції.",
    image: "/images/about-interior.jpg",
    alt: "Камін із високим дровником у світлій вітальні",
    href: "/catalog/topky",
    price: minPrice(topky),
  },
  {
    title: "Кутова топка",
    text: "Вогонь, який видно з двох боків.",
    image: "/images/interior-wood.jpg",
    alt: "Кутова камінна топка з дровами поруч",
    href: "/product/kaminna-topka-corner-75",
    price: minPrice(withGlass("Кутове")),
  },
];

export function InteriorSolutions() {
  return (
    <section aria-labelledby="interior-title" className="section-y bg-warm-bg">
      <div className="container-x">
        <SectionHeading eyebrow="Для вашого дому" title="Рішення для інтер’єру" id="interior-title" className="mb-9 lg:mb-12" />

        <ul className="grid gap-8 md:grid-cols-3 md:gap-5 lg:gap-6">
          {solutions.map((s) => (
            <li key={s.title}>
              <Link href={s.href} className="group block">
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-graphite md:aspect-[4/4.6]">
                  <Image
                    src={s.image}
                    alt={s.alt}
                    fill
                    sizes="(min-width:768px) 33vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold transition-colors group-hover:text-accent">{s.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-text-secondary">{s.text}</p>
                <p className="mt-3 flex items-center gap-2 font-display text-[15px] font-semibold">
                  від {formatPrice(s.price)}
                  <Icon name="arrowRight" size={18} className="text-accent transition-transform duration-200 group-hover:translate-x-1" />
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
