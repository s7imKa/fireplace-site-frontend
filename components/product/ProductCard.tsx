"use client";

import Image from "next/image";
import Link from "next/link";
import { getBrief, type Product } from "@/lib/data/products";
import { useCart } from "@/lib/cart";
import { formatPrice, cn } from "@/lib/format";
import { Icon } from "@/components/ui/Icon";
import { StockStatus } from "@/components/ui/Primitives";

export function ProductCard({ product, priority, className }: { product: Product; priority?: boolean; className?: string }) {
  const { add } = useCart();
  const brief = getBrief(product);
  const badge = product.oldPrice ? `−${Math.round((1 - product.price / product.oldPrice) * 100)}%` : product.badge;

  return (
    <article
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-card border border-line bg-panel transition-[translate,border-color] duration-500 ease-[cubic-bezier(0.22,0.61,0.36,1)] hover:-translate-y-1 hover:border-line-strong motion-reduce:hover:translate-y-0",
        className,
      )}
    >
      <div className="relative aspect-[1.16] overflow-hidden">
        <Image
          src={product.images[0]}
          alt=""
          fill
          loading={priority ? "eager" : "lazy"}
          sizes="(min-width:1024px) 25vw, 50vw"
          className="object-cover brightness-110 transition-[scale,filter] duration-700 ease-[cubic-bezier(0.22,0.61,0.36,1)] group-focus-within:brightness-125 group-hover:scale-[1.04] group-hover:brightness-125 motion-reduce:group-hover:scale-100"
        />
        {badge && <span className="absolute top-3 left-3 rounded-full bg-cream px-3 py-1 text-xs font-medium text-ink">{badge}</span>}
      </div>

      <div className="flex flex-1 flex-col p-3 pt-4 sm:px-4.5 sm:pb-4.5">
        <StockStatus inStock={product.inStock} />
        <h3 className="mt-1.5 text-base sm:text-lg font-medium tracking-normal">
          <Link href={`/product/${product.slug}`} className="transition-colors duration-300 after:absolute after:inset-0 hover:text-accent">
            {product.name}
          </Link>
        </h3>
        <p className="mt-1 mb-3.5 text-sm leading-[1.45] text-muted">
          {brief.main}
          <span className="max-sm:hidden"> · {brief.flue}</span>
        </p>

        <div className="mt-auto flex items-center justify-between gap-1.5 sm:items-end sm:gap-2.5">
          <div>
            {product.oldPrice && <p className="text-sm text-muted line-through">{formatPrice(product.oldPrice)}</p>}
            <p className="text-base tracking-[-0.02em] whitespace-nowrap sm:text-[22px]">{formatPrice(product.price)}</p>
          </div>
          <button
            type="button"
            onClick={() => add(product.slug)}
            aria-label={`Купити ${product.name}`}
            title="Купити"
            className="relative z-10 grid size-10 shrink-0 place-items-center rounded-full border border-line-strong text-bright transition-[background-color,color,border-color,translate] duration-200 hover:border-bright hover:bg-bright hover:text-on-bright active:translate-y-px sm:size-11.5"
          >
            <Icon name="cart" size={20} />
          </button>
        </div>
      </div>
    </article>
  );
}
