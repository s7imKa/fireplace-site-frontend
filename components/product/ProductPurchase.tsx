"use client";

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
  const [consult, setConsult] = useState(false);

  useEffect(() => {
    if (!consult) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setConsult(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [consult]);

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

      <Button variant="outlineDark" className="mt-2.5 w-full border-transparent! underline-offset-4 hover:underline" onClick={() => setConsult(true)}>
        Проконсультуватися
      </Button>

      {/* Діалог консультації */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Консультація щодо товару"
        className={cn("fixed inset-0 z-50 grid place-items-end transition-[opacity,visibility] duration-200 sm:place-items-center", consult ? "visible opacity-100" : "invisible opacity-0")}
      >
        <button aria-label="Закрити" className="absolute inset-0 bg-scrim" onClick={() => setConsult(false)} />
        <div
          className={cn(
            "relative max-h-[92svh] w-full overflow-y-auto rounded-t-block border border-line bg-panel p-6 text-snow transition-transform duration-300 sm:max-w-130 sm:rounded-card sm:p-9",
            consult ? "translate-y-0" : "translate-y-8",
          )}
        >
          <button onClick={() => setConsult(false)} aria-label="Закрити" className="absolute top-4 right-4 grid size-11 place-items-center rounded-full transition-colors hover:bg-bright/10">
            <Icon name="close" />
          </button>
          <p className="text-[15px] text-muted">Консультація</p>
          <h2 className="mt-2 pr-10 text-[26px]">{product.name}</h2>
          <p className="mt-3 mb-6 text-muted">Залиште ім’я та телефон — спеціаліст передзвонить і відповість на питання щодо моделі та монтажу.</p>
          {consult && <CallbackForm submitLabel="Отримати консультацію" />}
        </div>
      </div>
    </div>
  );
}
