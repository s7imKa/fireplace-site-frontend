import Link from "next/link";
import { categories, getCategory } from "@/lib/data/categories";
import { getProducts } from "@/lib/products";
import { Breadcrumbs, SectionHeading, chipClass } from "@/components/ui/Primitives";
import { PageHero, pageHeroTitle } from "@/components/ui/PageHero";
import { Reveal, RevealItem } from "@/components/home/HeroMotion";
import { RevealHeading } from "@/components/ui/ScrollReveal";
import { RequestPanel } from "@/components/forms/RequestPanel";
import { Icon } from "@/components/ui/Icon";
import { CatalogView } from "@/components/catalog/CatalogView";

export async function CatalogPage({ category }: { category?: string }) {
  const cat = category ? getCategory(category) : undefined;
  const hasProducts = (await getProducts()).some((p) => !cat || p.category === cat.slug);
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
        <Reveal className="min-w-0">
          <RevealItem>
            <Breadcrumbs
              items={[
                { label: "Головна", href: "/" },
                ...(cat ? [{ label: "Каталог", href: "/catalog" }, { label: cat.title }] : [{ label: "Каталог" }]),
              ]}
            />
          </RevealItem>
          <RevealItem>
            <h1 className={`mt-5.5 ${pageHeroTitle}`}>{title}</h1>
          </RevealItem>
          <RevealItem as="p" className="mt-4 max-w-[34em] text-sand">
            {description}
          </RevealItem>
          <RevealItem>
            <nav aria-label="Категорії" className="mt-6">
              <ul className="flex flex-wrap gap-1.5">
                {[{ slug: undefined, title: "Усі" }, ...categories].map((c) => {
                  const active = c.slug === cat?.slug;
                  return (
                    <li key={c.title}>
                      <Link
                        href={c.slug ? `/catalog/${c.slug}` : "/catalog"}
                        aria-current={active ? "page" : undefined}
                        className={chipClass(active)}
                      >
                        {c.title}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </RevealItem>
        </Reveal>
      </PageHero>

      <div className="wrap">
        {hasProducts ? (
          <section aria-labelledby="products-title" className="mt-section">
            <RevealHeading className="mb-6.5">
              <SectionHeading label="Товари" title="Моделі та ціни" id="products-title" />
            </RevealHeading>
            <CatalogView key={cat?.slug ?? "all"} category={cat?.slug} />
          </section>
        ) : (
          // Категорія без товарів: замість порожньої сітки з фільтрами — підбір через менеджера
          <RequestPanel
            id="request"
            label={title}
            title="Підберемо під ваше обладнання"
            text="Товарів цієї категорії ще немає в онлайн-каталозі. Залиште телефон — менеджер допоможе з підбором."
            formTitle="Замовити підбір"
            submitLabel="Передзвоніть мені"
          >
            <ul className="mt-7.5">
              {["Уточнимо модель каміна чи печі", "Підберемо сумісні елементи", "Розрахуємо вартість"].map((text) => (
                <li key={text} className="flex gap-3 border-t border-cream-line py-3 font-medium">
                  <Icon name="check" size={20} className="mt-0.5 shrink-0" />
                  {text}
                </li>
              ))}
            </ul>
          </RequestPanel>
        )}
      </div>
    </>
  );
}
