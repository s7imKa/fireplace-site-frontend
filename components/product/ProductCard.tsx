"use client";

import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/data/products";
import { useCart } from "@/lib/cart";
import { formatPrice, cn } from "@/lib/format";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { StockStatus } from "@/components/ui/Primitives";

export function ProductCard({ product, priority, className }: { product: Product; priority?: boolean; className?: string }) {
  const { add } = useCart();
  const href = `/product/${product.slug}`;

  return (
    <article
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-lg border border-border bg-white transition-[translate,box-shadow,border-color] duration-500 ease-[cubic-bezier(0.22,0.61,0.36,1)] hover:-translate-y-1 hover:border-transparent hover:shadow-lift motion-reduce:hover:translate-y-0",
        className,
      )}
    >
      <Link href={href} className="relative block aspect-[4/3.4] overflow-hidden bg-warm-bg" aria-label={product.name} tabIndex={-1}>
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          loading={priority ? "eager" : "lazy"}
          sizes="(min-width:1280px) 300px, (min-width:768px) 33vw, 50vw"
          className="object-cover transition-[scale,filter] duration-700 ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:scale-[1.04] motion-reduce:group-hover:scale-100 group-hover:brightness-105 group-hover:saturate-125 group-focus-within:brightness-105 group-focus-within:saturate-125"
        />
        {(product.badge || product.oldPrice) && (
          <span className="absolute top-3 left-3 rounded-md bg-white/95 px-2.5 py-1 font-display text-[11px] font-semibold text-text-primary shadow-sm">
            {product.oldPrice ? `−${Math.round((1 - product.price / product.oldPrice) * 100)}%` : product.badge}
          </span>
        )}
      </Link>

      <div className="card-pad-sm flex flex-1 flex-col">
        <StockStatus inStock={product.inStock} className="mb-2 text-[12px]" />
        <h3 className="font-display text-[15px] leading-snug font-semibold sm:text-base">
          <Link href={href} className="transition-colors duration-300 after:absolute after:inset-0 after:content-[''] hover:text-accent">
            {product.name}
          </Link>
        </h3>

        <dl className="mt-3 hidden space-y-1 text-[13px] sm:block">
          {product.specs.slice(0, 3).map((s) => (
            <div key={s.label} className="flex justify-between gap-3">
              <dt className="text-text-secondary">{s.label}</dt>
              <dd className="text-right text-text-primary/85">{s.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-auto flex items-end justify-between gap-3 pt-4">
          <div>
            {product.oldPrice && <p className="text-xs text-text-secondary line-through">{formatPrice(product.oldPrice)}</p>}
            <p className="font-display text-[17px] font-bold sm:text-lg">{formatPrice(product.price)}</p>
          </div>
          {/* Mobile: 2 колонки — лише іконка; від sm — іконка + «Купити». Назва для зчитувачів містить видимий текст */}
          <Button
            type="button"
            onClick={() => add(product.slug)}
            aria-label={`Купити ${product.name}`}
            title="Додати до кошика"
            className="relative z-10 w-11 shrink-0 px-0 sm:w-auto sm:px-4"
          >
            <Icon name="cart" size={20} />
            <span className="hidden sm:inline">Купити</span>
          </Button>
        </div>
      </div>
    </article>
  );
}
