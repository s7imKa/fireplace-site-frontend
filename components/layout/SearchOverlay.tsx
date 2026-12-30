"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { useProducts } from "@/lib/products-context";
import { categories } from "@/lib/data/categories";
import { formatPrice, cn } from "@/lib/format";
import { Icon } from "@/components/ui/Icon";
import { chipClass } from "@/components/ui/Primitives";

export function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState("");
  const products = useProducts();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => inputRef.current?.focus(), 60);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return [];
    return products.filter((p) => p.name.toLowerCase().includes(term)).slice(0, 6);
  }, [q, products]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Пошук товарів"
      className={cn("fixed inset-0 z-50 transition-[opacity,visibility] duration-200", open ? "visible opacity-100" : "invisible opacity-0")}
    >
      <button aria-label="Закрити пошук" className="absolute inset-0 bg-scrim" onClick={onClose} />
      <div className={cn("relative mx-auto mt-3.5 w-[calc(100%-24px)] max-w-190 rounded-card border border-line bg-panel p-5 text-snow transition-transform duration-300", open ? "translate-y-0" : "-translate-y-6")}>
          <div className="flex items-center gap-2.5">
            <input
              ref={inputRef}
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Пошук: камін, піч, біокамін…"
              aria-label="Пошуковий запит"
              className="field flex-1"
            />
            <button onClick={onClose} aria-label="Закрити" className="grid size-11 shrink-0 place-items-center rounded-full transition-colors hover:bg-bright/10">
              <Icon name="close" />
            </button>
          </div>

          {q.trim() === "" ? (
            <div className="flex flex-wrap items-center gap-1.5 pt-3.5">
              <span className="mr-1 text-muted">Категорії:</span>
              {categories.map((c) => (
                <Link
                  key={c.slug}
                  href={`/catalog/${c.slug}`}
                  onClick={onClose}
                  className={chipClass()}
                >
                  {c.title}
                </Link>
              ))}
            </div>
          ) : results.length ? (
            <ul className="mt-3.5 max-h-[55dvh] overflow-y-auto">
              {results.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/product/${p.slug}`}
                    onClick={onClose}
                    className="flex items-center gap-3.5 rounded-control p-2.5 transition-colors hover:bg-bright/7 focus-visible:-outline-offset-2"
                  >
                    <span className="relative size-15 shrink-0 overflow-hidden rounded-[10px]">
                      <Image src={p.images[0]} alt="" fill sizes="60px" className="object-cover" />
                    </span>
                    <span className="flex-1">{p.name}</span>
                    <span className="whitespace-nowrap">{formatPrice(p.price)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="pt-5 text-muted">Нічого не знайдено. Спробуйте інший запит або перегляньте каталог.</p>
          )}
      </div>
    </div>
  );
}
