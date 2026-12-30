import Image from "next/image";
import { getCategory } from "@/lib/data/categories";
import { getSimilarProducts } from "@/lib/data/products";
import { getProducts } from "@/lib/products";
import { site } from "@/lib/site";
import { Icon } from "@/components/ui/Icon";
import { Breadcrumbs, SectionHeading, StockStatus, sectionHead } from "@/components/ui/Primitives";
import { ArrowLink, ButtonLink } from "@/components/ui/Button";
import {
  InViewGroup,
  ParallaxPhoto,
  RevealHeading,
  RevealMask,
  RevealText,
  RiseBlock,
  RiseCard,
  RiseList,
} from "@/components/ui/ScrollReveal";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductPurchase } from "@/components/product/ProductPurchase";
import { ProductTabs } from "@/components/product/ProductTabs";
import { ProductCard } from "@/components/product/ProductCard";

export async function ProductPage({ slug }: { slug: string }) {
  const products = await getProducts();
  const product = products.find((p) => p.slug === slug);
  if (!product) return <NotFoundBlock />;
  const cat = getCategory(product.category)!;

  const { warranty } = site.facts;

  const services = [
    { icon: "truck", text: "Доставка по Україні" },
    { icon: "wrench", text: warranty ? `Монтаж під ключ, гарантія на роботи ${warranty}` : "Монтаж під ключ" },
  ] as const;

  return (
    <div className="wrap pt-22 lg:pt-28">
      <Breadcrumbs
        items={[
          { label: "Головна", href: "/" },
          { label: "Каталог", href: "/catalog" },
          { label: cat.title, href: `/catalog/${cat.slug}` },
          { label: product.name },
        ]}
      />

      <div className="mt-5.5 grid gap-grid lg:grid-cols-2">
        <ProductGallery images={product.images} name={product.name} />

        <div className="warm-panel product-panel min-w-0 rounded-block p-[clamp(24px,3.2vw,50px)]">
          {product.badge && (
            <span className="mb-3 inline-block rounded-full bg-ink px-3 py-1 text-xs font-medium text-on-ink">{product.badge}</span>
          )}
          <h1 className="mb-3.5 text-[length:clamp(1.75rem,2.9vw,2.875rem)] tracking-[-0.02em]">{product.name}</h1>
          <div className="mb-6 flex flex-wrap gap-x-5.5 gap-y-1.5 text-[15px]">
            <StockStatus inStock={product.inStock} onCream />
            {product.manufacturer && <span className="text-ink-soft">Виробник: {product.manufacturer}</span>}
          </div>

          <ProductPurchase product={product} />

          <dl className="mt-5">
            {product.specs.slice(0, 6).map((f) => (
              <div key={f.label} className="flex items-baseline gap-3 py-2 text-[15px]">
                <dt className="text-ink-soft">{f.label}</dt>
                {/* Крапкова лінія веде око від назви до значення */}
                <span aria-hidden="true" className="min-w-6 flex-1 border-b border-dotted border-ink/30" />
                <dd className="text-right font-semibold">{f.value}</dd>
              </div>
            ))}
          </dl>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {services.map((s) => (
              <li key={s.icon} className="flex items-center gap-3 rounded-control border border-cream-line p-3 text-sm leading-snug">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-ink/8 text-accent">
                  <Icon name={s.icon} size={20} />
                </span>
                {s.text}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <section aria-labelledby="about-title" className="mt-section">
        <RevealHeading className="mb-6.5">
          <SectionHeading label="Про модель" title="Опис і характеристики" id="about-title" />
        </RevealHeading>
        <RiseBlock>
          <ProductTabs product={product} />
        </RiseBlock>
      </section>

      {/* Зв’язок магазину з монтажем */}
      <section aria-labelledby="product-install-title" data-theme="dark" className="mt-section">
        <RiseBlock className="relative isolate overflow-hidden rounded-card border border-line px-panel py-[clamp(32px,6vw,90px)] text-white">
          <ParallaxPhoto className="-z-10">
            <Image src="/images/scenes/fire-hands.jpg" alt="" fill sizes="100vw" className="object-cover object-[50%_40%]" />
          </ParallaxPhoto>
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-r from-coal/95 from-25% to-coal/75 sm:to-coal/35" />
          <SectionHeading
            large
            label="Монтаж під ключ"
            id="product-install-title"
            title={`Встановимо ${cat.accusative} з дотриманням вимог безпеки`}
            className="max-w-[45rem]"
          />
          <p className="mt-4 mb-6.5 max-w-[32em] text-sand">Виїзд на об’єкт, підбір димоходу, монтаж і перший розпал — однією командою.</p>
          <ButtonLink href="/montazh#order" arrow>
            Замовити монтаж
          </ButtonLink>
        </RiseBlock>
      </section>

      <section aria-labelledby="similar-title" className="mt-section">
        <InViewGroup className={sectionHead}>
          <RevealMask>
            <SectionHeading id="similar-title" label="Каталог" title="Схожі товари" />
          </RevealMask>
          <RevealText>
            <ArrowLink href={`/catalog/${cat.slug}`}>Усі {cat.title.toLowerCase()}</ArrowLink>
          </RevealText>
        </InViewGroup>
        <RiseList className="grid grid-cols-2 gap-grid lg:grid-cols-4">
          {getSimilarProducts(products, product).map((p, i) => (
            <RiseCard key={p.slug} index={i}>
              <ProductCard product={p} className="h-full" />
            </RiseCard>
          ))}
        </RiseList>
      </section>
    </div>
  );
}

function NotFoundBlock() {
  return (
    <section className="wrap pt-40 pb-12 text-center">
      <h1 className="text-h2-lg">Товар не знайдено</h1>
      <p className="mt-3 mb-8 text-muted">Можливо, його вже немає в каталозі.</p>
      <ButtonLink href="/catalog" arrow>
        До каталогу
      </ButtonLink>
    </section>
  );
}
