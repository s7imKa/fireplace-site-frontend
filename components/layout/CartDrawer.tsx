"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "@/lib/cart";
import { formatPrice, cn } from "@/lib/format";
import { Icon } from "@/components/ui/Icon";
import { Button, ButtonLink } from "@/components/ui/Button";
import { CallbackForm } from "@/components/forms/CallbackForm";

export function CartDrawer() {
  const cart = useCart();
  const [checkout, setCheckout] = useState(false);

  useEffect(() => {
    if (!cart.isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && cart.close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [cart]);

  return (
    <div
      className={cn("fixed inset-0 z-50 transition-[opacity,visibility] duration-200", cart.isOpen ? "visible opacity-100" : "invisible opacity-0")}
      role="dialog"
      aria-modal="true"
      aria-label="Кошик"
    >
      <button aria-label="Закрити кошик" className="absolute inset-0 bg-scrim" onClick={cart.close} />
      <aside
        className={cn(
          "absolute top-2.5 right-2.5 bottom-2.5 flex w-[calc(100%-20px)] max-w-115 flex-col overflow-hidden rounded-card border border-line bg-panel text-snow transition-transform duration-300 ease-out",
          cart.isOpen ? "translate-x-0" : "translate-x-[calc(100%+10px)]",
        )}
      >
        <div className="flex items-center justify-between px-6 pt-6 pb-3">
          <h2 className="text-[26px]">
            Кошик {cart.count > 0 && `(${cart.count})`}
          </h2>
          <button onClick={cart.close} aria-label="Закрити" className="grid size-11 place-items-center rounded-full transition-colors hover:bg-bright/10">
            <Icon name="close" />
          </button>
        </div>

        {cart.lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <Icon name="cart" size={44} strokeWidth={1.1} className="text-accent" />
            <p className="mt-4 text-xl font-medium">Кошик порожній</p>
            <p className="mt-2 max-w-[20em] text-muted">Оберіть камін, піч чи біокамін у нашому каталозі.</p>
            <ButtonLink href="/catalog" className="mt-6" arrow>
              До каталогу
            </ButtonLink>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-line overflow-y-auto px-6">
              {cart.lines.map((l) => (
                <li key={l.slug} className="flex gap-4 py-5">
                  <Link href={`/product/${l.slug}`} onClick={cart.close} tabIndex={-1} aria-hidden="true" className="relative size-21 shrink-0 overflow-hidden rounded-control border border-line">
                    <Image src={l.product.images[0]} alt="" fill sizes="84px" className="object-cover" />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <Link href={`/product/${l.slug}`} onClick={cart.close} className="block text-[15px] leading-[1.3] font-semibold transition-colors hover:text-accent">
                      {l.product.name}
                    </Link>
                    {l.withInstallation && (
                      <span className="mt-1 block text-sm text-muted">+ консультація щодо монтажу</span>
                    )}
                    <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                      <QtyControl value={l.qty} onChange={(v) => cart.setQty(l.slug, v)} />
                      <span className="whitespace-nowrap tabular-nums">{formatPrice(l.product.price * l.qty)}</span>
                    </div>
                  </div>
                  <button onClick={() => cart.remove(l.slug)} aria-label={`Видалити ${l.product.name}`} className="-mr-2 grid size-11 shrink-0 place-items-center self-start rounded-full text-muted transition-colors hover:bg-bright/10 hover:text-snow">
                    <Icon name="trash" size={20} />
                  </button>
                </li>
              ))}
            </ul>
            <div className="max-h-[60%] overflow-y-auto border-t border-line px-6 py-5">
              <div className="mb-4 flex items-baseline justify-between">
                <span className="text-muted">Разом</span>
                <span className="text-[28px] tracking-[-0.02em] tabular-nums">{formatPrice(cart.total)}</span>
              </div>
              {/* Поки бекенд не приймає замовлення, оформлення йде через заявку на дзвінок */}
              {checkout ? (
                <div>
                  <p className="mb-4 text-muted">
                    Залиште контакти — менеджер передзвонить, уточнить замовлення та доставку.
                  </p>
                  <CallbackForm submitLabel="Оформити замовлення" />
                </div>
              ) : (
                <Button className="w-full" arrow onClick={() => setCheckout(true)}>
                  Оформити замовлення
                </Button>
              )}
            </div>
          </>
        )}
      </aside>
    </div>
  );
}

/** Колір успадковує від поверхні: панель кошика або кремова панель товару */
export function QtyControl({ value, onChange, size = "sm" }: { value: number; onChange: (v: number) => void; size?: "sm" | "lg" }) {
  const h = size === "lg" ? "h-[50px]" : "h-11";
  const w = size === "lg" ? "w-11" : "w-10";
  return (
    <div className={cn("inline-flex items-center rounded-control", size === "lg" ? "bg-current/8" : "border border-current/40", h)}>
      <button type="button" aria-label="Зменшити кількість" onClick={() => onChange(Math.max(1, value - 1))} className={cn("grid h-full place-items-center rounded-control transition-opacity hover:opacity-65", w)}>
        <Icon name="minus" size={16} />
      </button>
      <span className="min-w-7 text-center text-sm font-semibold tabular-nums" aria-live="polite">{value}</span>
      <button type="button" aria-label="Збільшити кількість" onClick={() => onChange(value + 1)} className={cn("grid h-full place-items-center rounded-control transition-opacity hover:opacity-65", w)}>
        <Icon name="plus" size={16} />
      </button>
    </div>
  );
}
