import { getPopularProducts } from "@/lib/data/products";
import { ArrowLink } from "@/components/ui/Button";
import { SectionHeading, sectionHead } from "@/components/ui/Primitives";
import { ProductCard } from "@/components/product/ProductCard";
import { InViewGroup, RevealCard, RevealMask, RevealText } from "@/components/ui/ScrollReveal";

export function PopularProducts() {
  return (
    <section aria-labelledby="popular-title" className="mt-section">
      <InViewGroup className={sectionHead}>
        <RevealMask>
          <SectionHeading label="Товари" title="Популярні товари" id="popular-title" className="pb-1" />
        </RevealMask>
        <RevealText>
          <ArrowLink href="/catalog">Весь каталог</ArrowLink>
        </RevealText>
      </InViewGroup>

      <InViewGroup as="ul" step={0.1} amount={0.2} className="grid grid-cols-2 gap-grid lg:grid-cols-4">
        {getPopularProducts().map((p) => (
          <RevealCard key={p.slug}>
            <ProductCard product={p} className="h-full" />
          </RevealCard>
        ))}
      </InViewGroup>
    </section>
  );
}
