import { PhotoGallery, type GalleryPhoto } from "@/components/ui/PhotoGallery";
import { SectionHeading } from "@/components/ui/Primitives";
import { InViewGroup, RevealMask } from "@/components/ui/ScrollReveal";

const solutions: GalleryPhoto[] = [
  { title: "Сучасний мінімалізм", text: "Широке пряме скло та рівний портал.", image: "/images/scenes/modern.jpg", href: "/catalog/topky" },
  { title: "Камінь і дерево", text: "Топка й дровник в одній композиції.", image: "/images/scenes/stone.jpg", href: "/catalog/topky" },
  { title: "Кутова топка", text: "Вогонь, який видно з двох боків.", image: "/images/scenes/corner.jpg", href: "/catalog/topky" },
  { title: "Світла штукатурка", text: "Топка в білому оздобленні.", image: "/images/scenes/plaster.jpg", href: "/catalog/topky" },
  { title: "Окремостояча піч", text: "Піч як центр затишної вітальні.", image: "/images/scenes/pechi.jpg", href: "/catalog/pechi" },
  { title: "Біокамін у квартирі", text: "Живий вогонь без димоходу.", image: "/images/scenes/biokaminy.jpg", href: "/catalog/biokaminy" },
  { title: "Лофт", text: "Метал, бетон і відкритий вогонь.", image: "/images/scenes/loft.jpg", href: "/catalog/topky" },
  { title: "Заміський будинок", text: "Камін у просторій вітальні.", image: "/images/scenes/country.jpg", href: "/catalog/topky" },
];

export function InteriorSolutions() {
  return (
    <section aria-labelledby="interior-title" className="mt-section">
      <InViewGroup className="mb-6.5">
        <RevealMask>
          <SectionHeading label="Для вашого дому" title="Рішення для інтер’єру" id="interior-title" className="pb-1" />
        </RevealMask>
      </InViewGroup>
      <PhotoGallery photos={solutions} />
    </section>
  );
}
