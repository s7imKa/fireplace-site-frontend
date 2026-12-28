import Link from "next/link";
import { categories, getCategory } from "@/lib/data/categories";
import { Breadcrumbs, chipClass } from "@/components/ui/Primitives";
import { PageHero, pageHeroTitle } from "@/components/ui/PageHero";
import { Categories } from "@/components/home/Categories";
import { CatalogView } from "@/components/catalog/CatalogView";

export function CatalogPage({ category }: { category?: string }) {
  const cat = category ? getCategory(category) : undefined;
  const title = cat?.title ?? "Каталог";
  const description =
    cat?.description ??
    "Каміни, печі, камінні топки та біокаміни для дому, дачі й комерційних просторів. Оберіть категорію або скористайтеся фільтрами.";

  return (
    <>
      <PageHero
        image="/images/scenes/lake-house.jpg"
        alt="Підвісний камін у будинку з видом на озеро"
        imageClassName="object-[80%_50%] sm:object-[50%_62%]"
        className="sm:min-h-[min(660px,86svh)]"
      >
        <div className="min-w-0 animate-fade-up">
          <Breadcrumbs
            items={[
              { label: "Головна", href: "/" },
              ...(cat ? [{ label: "Каталог", href: "/catalog" }, { label: cat.title }] : [{ label: "Каталог" }]),
            ]}
          />
          <h1 className={`mt-5.5 ${pageHeroTitle}`}>{title}</h1>
          <p className="mt-4 max-w-[34em] text-sand">{description}</p>
          <nav aria-label="Категорії" className="mt-6">
            <ul className="flex flex-wrap gap-1.5">
              {[{ slug: undefined, title: "Усі" }, ...categories].map((c) => {
                const active = c.slug === cat?.slug;
                return (
                  <li key={c.title}>
                    <Link href={c.slug ? `/catalog/${c.slug}` : "/catalog"} aria-current={active ? "page" : undefined} className={chipClass(active)}>
                      {c.title}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </PageHero>

      <div className="wrap">
        {!cat && <Categories label="Категорії" />}
        <section aria-label="Товари" className="mt-section">
          <span className="section-label mb-5.5">Товари</span>
          <CatalogView key={cat?.slug ?? "all"} category={cat?.slug} />
        </section>
      </div>
    </>
  );
}
