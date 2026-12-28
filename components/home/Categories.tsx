import Image from "next/image";
import Link from "next/link";
import { categories } from "@/lib/data/categories";
import { Icon } from "@/components/ui/Icon";
import { sectionHead } from "@/components/ui/Primitives";
import { RiseCard, RiseList } from "./HeroMotion";

/** Плитки категорій: на головній і на сторінці «Каталог» */
export function Categories({ label = "Каталог" }: { label?: string }) {
  return (
    <section aria-labelledby="cats-title" className="mt-section">
      <div className={sectionHead}>
        <span className="section-label">{label}</span>
        <h2 id="cats-title" className="text-h2">
          Тепло в різних формах
        </h2>
      </div>

      <RiseList className="grid grid-cols-2 gap-grid lg:grid-cols-4">
        {categories.map((c, i) => (
          <RiseCard key={c.slug} index={i}>
            <Link
              href={`/catalog/${c.slug}`}
              data-theme="dark"
              className="group relative block aspect-4/5 overflow-hidden rounded-card border border-line text-white transition-colors duration-300 hover:border-line-strong sm:aspect-[1/0.9] lg:aspect-[1/1.05]"
            >
              <Image
                src={c.image}
                alt=""
                fill
                sizes="(min-width:1024px) 25vw, 50vw"
                // Повільне наближення + «спалах» полум'я: фото трохи яскравіше й насиченіше
                className="object-cover transition-[scale,filter] duration-1000 ease-out group-hover:scale-[1.05] group-hover:brightness-110 group-focus-visible:brightness-110"
              />
              <span aria-hidden="true" className="absolute inset-x-0 top-1/2 bottom-0 bg-linear-to-t from-coal/90 from-10% to-transparent" />
              <span className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 p-3 sm:p-[clamp(16px,1.6vw,24px)]">
                <h3 className="text-[15px] min-[400px]:text-[17px] sm:text-[length:clamp(1.25rem,1.75vw,1.6875rem)]">{c.title}</h3>
                <span className="grid size-8.5 shrink-0 place-items-center rounded-full border border-cream/40 bg-chip transition-colors duration-300 group-hover:bg-white group-hover:text-ink sm:size-10">
                  <Icon
                    name="arrowRight"
                    size={18}
                    className="transition-transform duration-300 ease-out group-hover:-rotate-45 group-focus-visible:-rotate-45"
                  />
                </span>
              </span>
            </Link>
          </RiseCard>
        ))}
      </RiseList>
    </section>
  );
}
