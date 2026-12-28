import Image from "next/image";
import { getCategory } from "@/lib/data/categories";
import { getProduct, getSimilarProducts } from "@/lib/data/products";
import { Breadcrumbs, SectionHeading, StockStatus, sectionHead } from "@/components/ui/Primitives";
import { ArrowLink, ButtonLink } from "@/components/ui/Button";
import { InViewGroup, RevealCard } from "@/components/ui/ScrollReveal";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductPurchase } from "@/components/product/ProductPurchase";
import { ProductTabs } from "@/components/product/ProductTabs";
import { ProductCard } from "@/components/product/ProductCard";

export function ProductPage({ slug }: { slug: string }) {
  const product = getProduct(slug);
  if (!product) return <NotFoundBlock />;
  const cat = getCategory(product.category)!;

  const facts = [
    ...product.specs.slice(0, 4),
    { label: "Доставка", value: "по Україні" },
    // Строки гарантії в демо-даних не підтверджені — не показуємо їх, доки немає реальних умов продавця
    { label: "Гарантія", value: "уточнюйте у менеджера" },
    { label: "Монтаж", value: "під ключ" },
  ];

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

      <div className="mt-5.5 grid overflow-hidden rounded-block border border-line lg:grid-cols-[1.15fr_1fr]">
        <ProductGallery images={product.images} name={product.name} />

        <div className="min-w-0 bg-cream p-[clamp(24px,3.2vw,50px)] text-ink">
          <div className="flex flex-wrap items-center gap-3 text-ink-soft">
            {cat.short}
            {product.badge && <span className="rounded-full bg-ink px-3 py-1 text-xs font-medium text-white">{product.badge}</span>}
          </div>
          <h1 className="mt-2 mb-3.5 text-[length:clamp(2.0625rem,3.6vw,3.375rem)] tracking-[-0.03em]">{product.name}</h1>
          <div className="mb-6 flex flex-wrap gap-x-5.5 gap-y-1.5 text-[15px]">
            <StockStatus inStock={product.inStock} onCream />
            <span className="text-ink-soft">Виробник: {product.manufacturer ?? "уточнюйте у менеджера"}</span>
          </div>

          <ProductPurchase product={product} />

          <dl className="mt-5.5 grid grid-cols-2 gap-x-6.5">
            {facts.map((f) => (
              <div key={f.label} className="border-t border-cream-line py-[11px]">
                <dt className="text-sm text-ink-soft">{f.label}</dt>
                <dd className="text-[15.5px] font-semibold">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <section aria-label="Про модель" className="mt-section">
        <span className="section-label mb-5.5">Про модель</span>
        <ProductTabs product={product} />
      </section>

      {/* Зв’язок магазину з монтажем */}
      <section
        aria-labelledby="product-install-title"
        data-theme="dark"
        className="relative isolate mt-section overflow-hidden rounded-card border border-line px-panel py-[clamp(32px,6vw,90px)] text-white"
      >
        <Image src="/images/scenes/fire-hands.jpg" alt="" fill sizes="100vw" className="-z-10 object-cover object-[50%_40%]" />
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
      </section>

      <section aria-labelledby="similar-title" className="mt-section">
        <div className={sectionHead}>
          <SectionHeading id="similar-title" label="Каталог" title="Схожі товари" />
          <ArrowLink href={`/catalog/${cat.slug}`}>Усі {cat.title.toLowerCase()}</ArrowLink>
        </div>
        <InViewGroup as="ul" amount={0.2} className="grid grid-cols-2 gap-grid lg:grid-cols-4">
          {getSimilarProducts(product).map((p) => (
            <RevealCard key={p.slug}>
              <ProductCard product={p} className="h-full" />
            </RevealCard>
          ))}
        </InViewGroup>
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
