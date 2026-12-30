"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { Product } from "@/lib/data/products";
import { useCart } from "@/lib/cart";
import { formatPrice, cn } from "@/lib/format";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { QtyControl } from "@/components/layout/CartDrawer";
import { CallbackForm } from "@/components/forms/CallbackForm";

export function ProductPurchase({ product }: { product: Product }) {
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [install, setInstall] = useState(false);
  const [quick, setQuick] = useState(false);

  useEffect(() => {
    if (!quick) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setQuick(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [quick]);

  return (
    <div>
      <div className="flex items-end gap-3">
        <p className="text-[length:clamp(1.9375rem,3vw,2.75rem)] leading-none tracking-[-0.02em] whitespace-nowrap">{formatPrice(product.price)}</p>
        {product.oldPrice && <p className="pb-1 text-ink-soft line-through">{formatPrice(product.oldPrice)}</p>}
      </div>

      <div className="mt-5 flex gap-2.5">
        <QtyControl value={qty} onChange={setQty} size="lg" />
        <Button variant="dark" className="flex-1 px-4" onClick={() => add(product.slug, qty, install || undefined)}>
          Купити
          <Icon name="cart" size={20} />
        </Button>
      </div>
      {/* Опція монтажу */}
      <label
        className={cn(
          "mt-4 flex cursor-pointer items-center gap-3.5 rounded-control p-4.5 transition-colors",
          install ? "bg-ink/12" : "bg-ink/5 hover:bg-ink/8",
        )}
      >
        <input type="checkbox" checked={install} onChange={() => setInstall((v) => !v)} className="peer sr-only" />
        <span
          className={cn(
            "grid size-5.5 shrink-0 place-items-center rounded-md border transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-accent-deep",
            install ? "border-ink bg-ink text-on-ink" : "border-ink/60",
          )}
        >
          {install && <Icon name="check" size={13} strokeWidth={2.6} />}
        </span>
        <span className="flex-1">
          <span className="block font-semibold">Додати професійний монтаж</span>
          <span className="mt-[3px] block text-[15px] leading-[1.45] text-ink-soft">
            Вартість залежить від приміщення та димоходу — менеджер розрахує її після консультації.
          </span>
        </span>
      </label>

      <button
        type="button"
        onClick={() => setQuick(true)}
        className="group mt-2.5 flex w-full items-center gap-3.5 rounded-control bg-[#c79561] p-4.5 text-left text-coal shadow-lg shadow-[#c79561]/30 transition-[filter,translate] duration-200 hover:brightness-110 active:translate-y-px"
      >
        <span className="grid size-11 shrink-0 place-items-center rounded-full bg-coal/15">
          <Icon name="phone" size={20} />
        </span>
        <span className="flex-1">
          <span className="block text-[17px] font-semibold">Швидке замовлення</span>
          <span className="block text-sm font-medium">+ консультація та підбір комплектуючих</span>
        </span>
        <Icon name="arrowRight" size={20} className="shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
      </button>

      {/* Діалог швидкого замовлення */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Швидке замовлення"
        className={cn("fixed inset-0 z-50 grid place-items-end transition-[opacity,visibility] duration-200 sm:place-items-center", quick ? "visible opacity-100" : "invisible opacity-0")}
      >
        <button aria-label="Закрити" className="absolute inset-0 bg-scrim" onClick={() => setQuick(false)} />
        <div
          className={cn(
            "relative max-h-[92svh] w-full overflow-y-auto rounded-t-block border border-line bg-panel p-6 text-snow transition-transform duration-300 sm:max-w-130 sm:rounded-card sm:p-9",
            quick ? "translate-y-0" : "translate-y-8",
          )}
        >
          <button onClick={() => setQuick(false)} aria-label="Закрити" className="absolute top-4 right-4 grid size-11 place-items-center rounded-full transition-colors hover:bg-bright/10">
            <Icon name="close" />
          </button>
          <p className="text-[15px] text-muted">Швидке замовлення</p>
          <div className="mt-4 flex items-center gap-4">
            <span className="relative size-20 shrink-0 overflow-hidden rounded-control border border-line">
              <Image src={product.images[0]} alt="" fill sizes="80px" className="object-cover" />
            </span>
            <span className="min-w-0">
              <h2 className="text-xl leading-snug">{product.name}</h2>
              <p className="mt-1 text-muted tabular-nums">
                {qty} шт. · {formatPrice(product.price * qty)}
                {install && " · з монтажем"}
              </p>
            </span>
          </div>
          <p className="mt-6 text-[15px] text-muted">Залиште телефон — менеджер передзвонить і допоможе:</p>
          <ul className="mt-4 mb-6 space-y-3">
            {(
              [
                ["phone", "Консультація"],
                ["box", "Підбір комплектуючих"],
                ["check", "Оформлення замовлення"],
              ] as const
            ).map(([icon, title]) => (
              <li key={icon} className="flex items-center gap-3.5 font-semibold">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-accent/15 text-accent">
                  <Icon name={icon} size={19} />
                </span>
                {title}
              </li>
            ))}
          </ul>
          {quick && (
            <CallbackForm
              submitLabel="Замовити"
              successText="Дякуємо за замовлення!"
              fixedName={`Замовлення: ${product.name}, ${qty} шт.${install ? ", з монтажем" : ""}`}
            />
          )}
        </div>
      </div>
    </div>
  );
}
