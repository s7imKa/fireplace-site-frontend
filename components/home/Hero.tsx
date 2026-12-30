import Image from "next/image";
import Link from "next/link";
import { categories, getCategory } from "@/lib/data/categories";
import { getPopularProducts } from "@/lib/data/products";
import { getProducts } from "@/lib/products";
import { formatPrice } from "@/lib/format";
import { OfferCard } from "@/components/ui/OfferCard";
import { HeroScene, HeroTitle, Reveal, RevealButton, RevealButtons, RevealItem } from "./HeroMotion";

const subtitle = "які створюють затишок у вашому домі".split(" ");

export async function Hero() {
  // Товар у картці праворуч — перший із популярних
  const featured = getPopularProducts(await getProducts())[0];
  const featuredType = featured && getCategory(featured.category)?.short;

  return (
    <HeroScene
      media={
        // Mobile: фото лише зверху, текст під ним на темному тлі
        <div className="absolute inset-x-0 top-0 h-[68svh] min-h-100 sm:h-full">
          <Image
            src="/images/scenes/hero-room.jpg"
            alt="Сучасний камін зі скляною топкою на кам’яному подіумі в темній вітальні"
            fill
            preload
            quality={90}
            sizes="(max-width: 640px) max(720px, 112vh), (max-aspect-ratio: 16/9) 196vh, 100vw"
            className="object-cover object-[60%_50%] brightness-[1.04] sm:object-[62%_50%]"
          />
          <div className="absolute inset-x-0 top-0 -bottom-px bg-linear-to-b from-coal/60 via-transparent via-65% to-coal sm:hidden" />
          <div className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgb(12_8_6/0.85),rgb(12_8_6/0.55)_24%,transparent_54%,transparent_80%,rgb(12_8_6/0.45)),linear-gradient(0deg,rgb(12_8_6/0.6),transparent_40%,transparent_82%,rgb(12_8_6/0.6))] sm:block" />
        </div>
      }
    >
      {/* Перший екран трохи вищий за вікно, щоб обвуглений край наступної секції не заходив у перший кадр. Від sm нижні 10svh — запас фото під «шторку» */}
      <div className="wrap flex min-h-[calc(100svh+3rem)] flex-col justify-end gap-7 pt-24 pb-20 sm:min-h-[110svh] sm:flex-row sm:items-end sm:justify-between sm:gap-8 sm:pt-32 sm:pb-[calc(10svh+28px)]">
        <Reveal step={0.2} className="min-w-0">
          {/* opacity-(--hero-fade): блоки гаснуть при прокрутці (див. HeroScene) */}
          <div className="opacity-(--hero-fade)">
            <HeroTitle id="hero-title" lead="Каміни" words={subtitle} />
          </div>
          <RevealButtons className="mt-7.5 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
            <RevealButton href="/catalog" arrow>
              Переглянути каталог
            </RevealButton>
            {/* Предки кнопки не мають змінювати opacity (див. HeroScene), інакше backdrop-blur зникає */}
            <RevealButton href="/montazh#order" variant="outline" className="bg-black/20 backdrop-blur-sm">
              Замовити монтаж
            </RevealButton>
          </RevealButtons>
          <div className="opacity-(--hero-fade)">
            <RevealItem className="mt-7 max-sm:hidden">
              <ul aria-label="Категорії товарів" className="flex flex-wrap text-sm tracking-[0.11em] uppercase">
                {categories.map((c) => (
                  <li
                    key={c.slug}
                    className="flex items-center not-last:after:mx-4 not-last:after:size-1 not-last:after:rounded-full not-last:after:bg-white/80"
                  >
                    <Link
                      href={`/catalog/${c.slug}`}
                      className="inline-flex min-h-10 items-center underline-offset-[5px] hover:underline"
                    >
                      {c.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </RevealItem>
          </div>
        </Reveal>

        {featured && featuredType && (
          // Без opacity на обгортках: картка скляна, як і кнопка вище
          <Reveal delay={0.9} className="shrink-0">
            <OfferCard
              href={`/product/${featured.slug}`}
              image={featured.images[0]}
              eyebrow={featuredType}
              title={featured.name.replace(`${featuredType} `, "")}
              note={formatPrice(featured.price)}
            />
          </Reveal>
        )}
      </div>
    </HeroScene>
  );
}
