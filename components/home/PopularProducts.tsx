import { getPopularProducts } from "@/lib/data/products";
import { ArrowLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/Primitives";
import { ProductCard } from "@/components/product/ProductCard";
import { InViewGroup, RevealCard, RevealMask, RevealText } from "@/components/ui/ScrollReveal";

export function PopularProducts() {
  const items = getPopularProducts();
  return (
    <section aria-labelledby="popular-title" className="bg-warm-bg pt-12 pb-16 lg:pt-16 lg:pb-26">
      <div className="container-x">
        <InViewGroup className="mb-9 flex items-end justify-between gap-6 lg:mb-12">
          <RevealMask>
            <SectionHeading
              eyebrow="Обирають найчастіше"
              title={<span id="popular-title">Популярні товари</span>}
            />
          </RevealMask>
          <RevealText className="hidden shrink-0 sm:block">
            <ArrowLink href="/catalog">Весь каталог</ArrowLink>
          </RevealText>
        </InViewGroup>

        {/* Mobile: горизонтальна стрічка; md+: сітка */}
        <InViewGroup
          as="ul"
          step={0.1}
          amount={0.2}
          className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6 md:mx-0 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:px-0 lg:grid-cols-4 lg:gap-6"
        >
          {items.map((p) => (
            <RevealCard key={p.slug} className="w-[74%] shrink-0 snap-start sm:w-[46%] md:w-auto">
              <ProductCard product={p} className="h-full" />
            </RevealCard>
          ))}
        </InViewGroup>
      </div>
    </section>
  );
}
