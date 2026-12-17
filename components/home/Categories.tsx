import Image from "next/image";
import Link from "next/link";
import { categories, type Category } from "@/lib/data/categories";
import { ArrowLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/Primitives";
import { InViewGroup, RevealMask, RevealText } from "@/components/ui/ScrollReveal";
import { cn } from "@/lib/format";
import { CurtainSheet, SheetCard } from "./HeroMotion";

function CategoryCard({ c, i }: { c: Category; i: number }) {
  return (
    <Link href={`/catalog/${c.slug}`} className="group flex h-full flex-col">
      <div className="relative aspect-square overflow-hidden rounded-xl bg-warm-beige">
        <Image
          src={c.image}
          alt={c.title}
          fill
          sizes="(min-width:1024px) 25vw, (min-width:640px) 40vw, 72vw"
          // Повільне наближення + «спалах» полум'я: фото трохи яскравіше й насиченіше
          className="object-cover transition-[scale,filter] duration-1000 ease-out group-hover:scale-[1.05] group-hover:brightness-105 group-hover:saturate-125 group-focus-visible:brightness-105 group-focus-visible:saturate-125"
        />
        {/* Теплий тон поверх нейтрального студійного фону */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-warm-beige/35 mix-blend-multiply" />
      </div>

      <div className="relative mt-3 flex flex-1 items-center gap-3 py-3">
        {/* Лінія над підписом «загоряється» зліва направо */}
        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-text-primary/15" />
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-500 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none"
        />
        <span
          aria-hidden="true"
          className="font-display text-[11px] font-semibold tracking-widest text-text-secondary tabular-nums"
        >
          {String(i + 1).padStart(2, "0")}
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-display text-base leading-tight font-semibold lg:text-lg">
            {c.title}
          </h3>
          <p className="mt-1 truncate text-[13px] text-text-secondary">{c.tagline}</p>
        </div>
        <span className="grid size-9 shrink-0 place-items-center rounded-full border border-text-primary/20 text-text-primary transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-white">
          <Icon
            name="arrowRight"
            size={16}
            className="transition-transform duration-300 ease-out group-hover:-rotate-45 group-focus-visible:-rotate-45 motion-reduce:transition-none"
          />
        </span>
      </div>
    </Link>
  );
}

export function Categories() {
  return (
    <CurtainSheet
      aria-labelledby="cats-title"
      className="relative z-10 bg-warm-bg pt-16 pb-12 lg:rounded-t-4xl lg:pt-24 lg:pb-16 lg:shadow-[0_-24px_60px_-20px_rgb(0_0_0/0.4)]"
    >
      <div className="container-x">
        <InViewGroup className="mb-7 flex items-end justify-between gap-6 lg:mb-10">
          <RevealMask>
            <SectionHeading eyebrow="Каталог" title={<span id="cats-title">Популярні категорії</span>} />
          </RevealMask>
          <RevealText className="hidden shrink-0 sm:block">
            <ArrowLink href="/catalog">Всі категорії</ArrowLink>
          </RevealText>
        </InViewGroup>

        <InViewGroup
          as="ul"
          step={0.1}
          amount={0.2}
          className={cn(
            // Mobile/tablet: стрічка з прокруткою на всю ширину екрана
            "no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-4 px-4 pb-1 sm:-mx-6 sm:scroll-px-6 sm:gap-5 sm:px-6",
            // Desktop: 4 квадратні картки в ряд
            "lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-5 lg:overflow-visible lg:px-0 lg:pb-0",
          )}
        >
          {categories.map((c, i) => (
            <SheetCard key={c.slug} index={i} className="w-[72%] shrink-0 snap-start sm:w-[40%] lg:w-auto">
              <CategoryCard c={c} i={i} />
            </SheetCard>
          ))}
        </InViewGroup>

        <div className="mt-6 sm:hidden">
          <ArrowLink href="/catalog">Всі категорії</ArrowLink>
        </div>
      </div>
    </CurtainSheet>
  );
}
