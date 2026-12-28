"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { CategorySlug } from "@/lib/data/categories";
import { getProductsByCategory, type Product } from "@/lib/data/products";
import { cn, plural } from "@/lib/format";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { InViewCard } from "@/components/ui/ScrollReveal";
import { ProductCard } from "@/components/product/ProductCard";

type Sort = "popular" | "price-asc" | "price-desc" | "name";
const SORTS: { value: Sort; label: string }[] = [
  { value: "popular", label: "За популярністю" },
  { value: "price-asc", label: "Спочатку дешевші" },
  { value: "price-desc", label: "Спочатку дорожчі" },
  { value: "name", label: "За назвою" },
];
const POWER = [
  { id: "p1", label: "До 5 кВт", min: 0, max: 5 },
  { id: "p2", label: "5–10 кВт", min: 5.01, max: 10 },
  { id: "p3", label: "10–15 кВт", min: 10.01, max: 15 },
  { id: "p4", label: "Понад 15 кВт", min: 15.01, max: Infinity },
];
/** Ділиться на 2 і 3 колонки: останній ряд без дірок */
const PAGE = 12;

interface Filters {
  priceFrom: string;
  priceTo: string;
  inStock: boolean;
  power: string[];
}
const EMPTY: Filters = { priceFrom: "", priceTo: "", inStock: false, power: [] };

export function CatalogView({ category }: { category?: CategorySlug }) {
  const base = useMemo(() => getProductsByCategory(category), [category]);
  const [filters, setFiltersRaw] = useState<Filters>(EMPTY);
  const [sort, setSortRaw] = useState<Sort>("popular");
  const [visible, setVisible] = useState(PAGE);
  const [drawer, setDrawer] = useState(false);

  // Зміна фільтрів чи сортування повертає до першої «сторінки»
  const setFilters = (f: Filters | ((f: Filters) => Filters)) => {
    setFiltersRaw(f);
    setVisible(PAGE);
  };
  const setSort = (v: Sort) => {
    setSortRaw(v);
    setVisible(PAGE);
  };
  useEffect(() => {
    document.body.style.overflow = drawer ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawer]);

  const list = useMemo(() => {
    const from = Number(filters.priceFrom) || 0;
    const to = Number(filters.priceTo) || Infinity;
    let r = base.filter(
      (p) =>
        p.price >= from &&
        p.price <= to &&
        (!filters.inStock || p.inStock === true) &&
        (filters.power.length === 0 || POWER.some((g) => filters.power.includes(g.id) && p.powerKw >= g.min && p.powerKw <= g.max)),
    );
    const by: Record<Sort, (a: Product, b: Product) => number> = {
      popular: () => 0,
      "price-asc": (a, b) => a.price - b.price,
      "price-desc": (a, b) => b.price - a.price,
      name: (a, b) => a.name.localeCompare(b.name, "uk"),
    };
    r = [...r].sort(by[sort]);
    return r;
  }, [base, filters, sort]);

  const activeCount =
    (filters.priceFrom ? 1 : 0) + (filters.priceTo ? 1 : 0) + (filters.inStock ? 1 : 0) + filters.power.length;

  const panel = (
    <FilterPanel
      filters={filters}
      setFilters={setFilters}
      onReset={() => setFilters(EMPTY)}
      activeCount={activeCount}
    />
  );

  return (
    <div className="grid gap-grid lg:grid-cols-[276px_minmax(0,1fr)]">
      {/* Desktop фільтри */}
      <aside aria-label="Фільтри" className="hidden lg:block">
        <div className="sticky top-22 rounded-card border border-line bg-panel p-6">{panel}</div>
      </aside>

      <div className="min-w-0">
        {/* Панель керування */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3.5 lg:pl-3">
          <p aria-live="polite">
            {list.length} {plural(list.length, ["товар", "товари", "товарів"])}
          </p>
          <div className="flex max-w-full items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawer(true)}
              className="inline-flex h-13 shrink-0 items-center gap-2 rounded-control border border-line-strong px-4 text-[15px] font-medium transition-colors hover:bg-bright/10 lg:hidden"
            >
              <Icon name="filter" size={20} />
              Фільтри
              {activeCount > 0 && (
                <span className="grid size-5 place-items-center rounded-full bg-cream text-xs font-semibold text-ink">{activeCount}</span>
              )}
            </button>
            <label className="relative min-w-0 flex-1 sm:flex-none">
              <span className="sr-only">Сортування</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as Sort)}
                className="field appearance-none bg-panel pr-10 sm:w-55"
              >
                {SORTS.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </select>
              <Icon name="chevronDown" size={16} className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2" />
            </label>
          </div>
        </div>

        {list.length === 0 ? (
          <div className="rounded-card border border-line bg-panel px-6 py-[clamp(40px,7vw,90px)] text-center">
            <h2 className="text-[26px] font-normal">За цими фільтрами нічого не знайдено</h2>
            <p className="mt-2.5 text-muted">Спробуйте змінити умови або скиньте фільтри.</p>
            <Button className="mt-6" onClick={() => setFilters(EMPTY)}>
              Скинути фільтри
            </Button>
          </div>
        ) : (
          <>
            <ul className="grid grid-cols-2 gap-grid xl:grid-cols-3">
              {list.slice(0, visible).map((p, i) => (
                <InViewCard key={p.slug} delay={(i % 3) * 0.1}>
                  <ProductCard product={p} priority={i < 3} className="h-full" />
                </InViewCard>
              ))}
            </ul>
            {visible < list.length && (
              <div className="mt-7 flex flex-col items-center gap-3">
                <p className="text-muted">
                  Показано {Math.min(visible, list.length)} з {list.length}
                </p>
                <Button variant="outline" onClick={() => setVisible((v) => v + PAGE)}>
                  Показати ще
                </Button>
              </div>
            )}
          </>
        )}
      </div>

      {/* Mobile: панель фільтрів */}
      <div
        className={cn("fixed inset-0 z-50 transition-[opacity,visibility] duration-200 lg:hidden", drawer ? "visible opacity-100" : "invisible opacity-0")}
        role="dialog"
        aria-modal="true"
        aria-label="Фільтри товарів"
      >
        <button aria-label="Закрити фільтри" className="absolute inset-0 bg-scrim" onClick={() => setDrawer(false)} />
        <div
          className={cn(
            "absolute inset-x-0 bottom-0 flex max-h-[88svh] flex-col rounded-t-block border-t border-line bg-panel transition-transform duration-300 ease-out",
            drawer ? "translate-y-0" : "translate-y-full",
          )}
        >
          <div className="flex items-center justify-between px-5 pt-5 pb-2">
            <h2 className="text-[26px] font-normal">Фільтри</h2>
            <button onClick={() => setDrawer(false)} aria-label="Закрити" className="grid size-11 place-items-center rounded-full transition-colors hover:bg-bright/10">
              <Icon name="close" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto px-5 py-5">{panel}</div>
          <div className="border-t border-line p-4">
            <Button className="w-full" onClick={() => setDrawer(false)}>
              Показати {list.length} {plural(list.length, ["товар", "товари", "товарів"])}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

function FilterPanel({
  filters,
  setFilters,
  onReset,
  activeCount,
}: {
  filters: Filters;
  setFilters: (f: Filters | ((f: Filters) => Filters)) => void;
  onReset: () => void;
  activeCount: number;
}) {
  const togglePower = (id: string) =>
    setFilters((f) => ({ ...f, power: f.power.includes(id) ? f.power.filter((x) => x !== id) : [...f.power, id] }));

  return (
    <div className="space-y-7">
      <FilterGroup title="Ціна, грн">
        <div className="flex items-center gap-2">
          <input
            inputMode="numeric"
            placeholder="від"
            aria-label="Ціна від"
            value={filters.priceFrom}
            onChange={(e) => setFilters((f) => ({ ...f, priceFrom: e.target.value.replace(/\D/g, "") }))}
            className="field"
          />
          <input
            inputMode="numeric"
            placeholder="до"
            aria-label="Ціна до"
            value={filters.priceTo}
            onChange={(e) => setFilters((f) => ({ ...f, priceTo: e.target.value.replace(/\D/g, "") }))}
            className="field"
          />
        </div>
      </FilterGroup>

      <FilterGroup title="Наявність">
        <Check checked={filters.inStock} onChange={() => setFilters((f) => ({ ...f, inStock: !f.inStock }))}>
          Лише в наявності
        </Check>
      </FilterGroup>

      <FilterGroup title="Потужність">
        <div className="space-y-1">
          {POWER.map((g) => (
            <Check key={g.id} checked={filters.power.includes(g.id)} onChange={() => togglePower(g.id)}>
              {g.label}
            </Check>
          ))}
        </div>
      </FilterGroup>

      {activeCount > 0 && (
        <button type="button" onClick={onReset} className="min-h-11 text-[15px] font-semibold text-accent underline-offset-4 hover:underline">
          Скинути фільтри ({activeCount})
        </button>
      )}

      <div className="rounded-control bg-cream p-5 text-ink">
        <p className="font-semibold">Не знаєте, що обрати?</p>
        <p className="mt-1.5 mb-3.5 text-[15px] leading-normal text-ink-soft">Підкажемо модель під площу та інтер’єр.</p>
        {/* Не ButtonLink: довгий напис має переноситися у вузькій колонці */}
        <Link
          href="/#contacts"
          className="grid min-h-11 place-items-center rounded-control bg-ink px-3.5 py-2 text-center text-[15px] leading-[1.45] font-medium text-white transition-colors hover:bg-ink-hover"
        >
          Отримати консультацію
        </Link>
      </div>
    </div>
  );
}

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset>
      <legend className="mb-2.5 font-semibold">{title}</legend>
      {children}
    </fieldset>
  );
}

function Check({ checked, onChange, children }: { checked: boolean; onChange: () => void; children: React.ReactNode }) {
  return (
    <label className="flex cursor-pointer items-center min-h-10 gap-3 text-[15px] select-none">
      <input type="checkbox" checked={checked} onChange={onChange} className="peer sr-only" />
      <span
        className={cn(
          "grid size-5.5 shrink-0 place-items-center rounded-md border transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-accent",
          checked ? "border-selected bg-selected text-on-selected" : "border-line-strong",
        )}
      >
        {checked && <Icon name="check" size={13} strokeWidth={2.6} />}
      </span>
      {children}
    </label>
  );
}
