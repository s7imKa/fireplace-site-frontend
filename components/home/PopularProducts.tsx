import { getPopularProducts } from "@/lib/data/products";
import { getProducts } from "@/lib/products";
import { ArrowLink } from "@/components/ui/Button";
import { SectionHeading, sectionHead } from "@/components/ui/Primitives";
import { ProductCard } from "@/components/product/ProductCard";
import { InViewGroup, RevealMask, RevealText, RiseCard, RiseList } from "@/components/ui/ScrollReveal";

export async function PopularProducts() {
  const popular = getPopularProducts(await getProducts());
  if (popular.length === 0) return null;

  return (
    <section aria-labelledby="popular-title" className="mt-section">
      <InViewGroup className={sectionHead}>
        <RevealMask>
          <SectionHeading label="Товари" title="Популярні товари" id="popular-title" />
        </RevealMask>
        <RevealText>
          <ArrowLink href="/catalog">Весь каталог</ArrowLink>
        </RevealText>
      </InViewGroup>

      <RiseList className="grid grid-cols-2 gap-grid lg:grid-cols-4">
        {popular.map((p, i) => (
          <RiseCard key={p.slug} index={i}>
            <ProductCard product={p} className="h-full" />
          </RiseCard>
        ))}
      </RiseList>
    </section>
  );
}
