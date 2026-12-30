"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { logout } from "@/app/admin/actions";
import { deleteProduct } from "@/app/admin/products/actions";
import { Logo } from "@/components/layout/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { Icon } from "@/components/ui/Icon";
import type { Category, CategorySlug } from "@/lib/data/categories";
import type { ApiProduct } from "@/lib/products";
import { cn, formatPrice } from "@/lib/format";

const stock = (inStock: boolean | null) => (inStock ? "В наявності" : "Під замовлення");

/** Список товарів адмінки, згрупований за категоріями. Дані — з API. */
export function ProductList({ categories, products }: { categories: Category[]; products: ApiProduct[] }) {
  const [error, setError] = useState<string>();
  const [removing, setRemoving] = useState<ApiProduct>();
  const remove = async () => {
    setRemoving(undefined);
    if (!removing) return;
    try {
      setError(await deleteProduct(removing.id));
    } catch {
      setError("Не вдалося зв'язатися з сервером.");
    }
  };
  const [category, setCategory] = useState<CategorySlug | "all">("all");
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();
  const found = products.filter((p) => p.name.toLowerCase().includes(q));
  const groups = categories
    .filter((c) => category === "all" || c.slug === category)
    .map((c) => ({ ...c, items: found.filter((p) => p.category === c.slug) }))
    .filter((c) => c.items.length > 0);

  const tabs = [
    { slug: "all" as const, title: "Усі товари", count: products.length },
    ...categories.map((c) => ({ slug: c.slug, title: c.title, count: products.filter((p) => p.category === c.slug).length })),
  ];
  const current = tabs.find((t) => t.slug === category)!;
  const stats = [
    { label: "Усього товарів", value: products.length },
    { label: "В наявності", value: products.filter((p) => p.inStock === true).length },
    { label: "Під замовлення", value: products.filter((p) => !p.inStock).length },
    { label: "У «Популярних»", value: products.filter((p) => p.popular).length },
  ];
  const action = "grid size-11 shrink-0 place-items-center rounded-full transition-colors";

  return (
    <div className="lg:grid lg:min-h-dvh lg:grid-cols-[272px_1fr]">
      <aside className="flex flex-col border-line px-side py-5 max-lg:border-b lg:sticky lg:top-0 lg:h-dvh lg:border-r lg:px-5 lg:py-7">
        <div className="px-3">
          <Logo />
        </div>
        <p className="mt-9 mb-3 px-3 text-xs tracking-[0.18em] text-muted uppercase max-lg:hidden">Каталог</p>
        <nav aria-label="Категорії" className="no-scrollbar flex gap-1 overflow-x-auto max-lg:mt-4 lg:flex-col">
          {tabs.map((t) => (
            <button
              key={t.slug}
              type="button"
              onClick={() => setCategory(t.slug)}
              aria-current={category === t.slug}
              className={cn(
                "relative flex min-h-11 shrink-0 items-center justify-between gap-3 rounded-control px-3 text-[15px] whitespace-nowrap transition-colors",
                "before:absolute before:inset-y-3 before:left-0 before:w-0.5 before:rounded-full before:bg-accent before:transition-opacity max-lg:before:hidden",
                category === t.slug ? "bg-snow/7 text-snow before:opacity-100" : "text-muted before:opacity-0 hover:bg-snow/4 hover:text-snow",
              )}
            >
              {t.title}
              <span className={cn("text-sm tabular-nums", category === t.slug && "text-accent")}>{t.count}</span>
            </button>
          ))}
        </nav>
        <div className="flex gap-5 border-line px-3 text-sm text-muted max-lg:mt-3 lg:mt-auto lg:flex-col lg:gap-1 lg:border-t lg:pt-4">
          <Link href="/" className="inline-flex min-h-10 items-center gap-2.5 transition-colors hover:text-snow">
            <Icon name="arrowUpRight" size={17} />
            Відкрити сайт
          </Link>
          <form action={logout}>
            <button type="submit" className="inline-flex min-h-10 items-center gap-2.5 transition-colors hover:text-snow">
              <Icon name="arrowLeft" size={17} />
              Вийти
            </button>
          </form>
        </div>
      </aside>

      <div className="min-w-0 px-side py-8 lg:px-12 lg:py-10">
        <header className="flex flex-wrap items-center justify-between gap-5">
          <div>
            <p className="text-xs tracking-[0.18em] text-accent uppercase">Керування каталогом</p>
            <h1 className="mt-2 text-[length:clamp(2rem,3.4vw,2.875rem)] font-extralight">{current.title}</h1>
          </div>
          <ButtonLink href="/admin/products/new">
            <Icon name="plus" size={18} />
            Додати товар
          </ButtonLink>
        </header>

        <dl className="mt-8 grid grid-cols-2 gap-y-5 border-y border-line py-5 sm:grid-cols-4">
          {stats.map((st) => (
            <div key={st.label} className="flex flex-col-reverse sm:not-first:border-l sm:not-first:border-line sm:not-first:pl-6">
              <dt className="text-sm text-muted">{st.label}</dt>
              <dd className="text-3xl font-extralight tabular-nums">{st.value}</dd>
            </div>
          ))}
        </dl>

        <div className="relative mt-6 max-w-110">
          <Icon name="search" size={19} className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Пошук за назвою"
            aria-label="Пошук за назвою"
            className="field pl-12!"
          />
        </div>

        {error && (
          <p role="alert" className="mt-6 text-error">
            {error}
          </p>
        )}

        {groups.length === 0 && (
          <div className="mt-8 rounded-card bg-panel px-6 py-16 text-center">
            <Icon name="box" size={40} strokeWidth={1.1} className="mx-auto text-accent" />
            <p className="mt-4 text-lg font-light">{q ? "Нічого не знайдено" : "У цій категорії ще немає товарів"}</p>
            <p className="mt-1 text-sm text-muted">{q ? "Спробуйте інший запит." : "Додайте перший товар кнопкою вгорі."}</p>
          </div>
        )}

        {groups.map((g) => (
          <section key={g.slug} aria-labelledby={`admin-${g.slug}`} className="mt-10">
            <div className="mb-4 flex items-baseline gap-4">
              <h2 id={`admin-${g.slug}`} className="text-xl">
                {g.title}
              </h2>
              <span aria-hidden="true" className="h-px flex-1 self-center bg-line" />
              <span className="text-sm text-muted tabular-nums">{g.items.length}</span>
            </div>
            <ul className="grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-4">
              {g.items.map((p) => (
                <li key={p.id} className="group flex flex-col overflow-hidden rounded-card bg-panel">
                  <Link href={`/admin/products/${p.id}`} tabIndex={-1} aria-hidden="true" className="relative block aspect-4/3 overflow-hidden bg-coal">
                    {p.images[0] && (
                      <Image
                        src={p.images[0]}
                        alt=""
                        fill
                        sizes="(min-width:1024px) 25vw, 100vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                    )}
                    {p.popular && (
                      <span className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full bg-black/55 px-3 py-1 text-xs text-white backdrop-blur-sm">
                        <Icon name="star" size={13} className="text-glow" />
                        Популярний
                      </span>
                    )}
                    <span className="absolute right-3 bottom-3 rounded-full bg-black/55 px-2.5 py-1 text-xs text-white/85 tabular-nums backdrop-blur-sm">
                      {p.images.length} фото
                    </span>
                  </Link>
                  <div className="flex flex-1 flex-col p-4.5">
                    <p className="flex items-center gap-2 text-xs text-muted">
                      <span aria-hidden="true" className={cn("size-1.5 rounded-full", p.inStock ? "bg-accent" : "bg-muted")} />
                      {stock(p.inStock)}
                      {p.powerKw > 0 && <span className="ml-auto tabular-nums">{p.powerKw} кВт</span>}
                    </p>
                    <h3 className="mt-2 text-[17px] leading-snug font-normal tracking-normal">
                      <Link href={`/admin/products/${p.id}`} className="transition-colors hover:text-accent">
                        {p.name}
                      </Link>
                    </h3>
                    <p className="mt-auto pt-3 text-2xl font-light tabular-nums">{formatPrice(p.price)}</p>
                    <div className="mt-4 flex items-center gap-1 border-t border-line pt-3">
                      <Link
                        href={`/admin/products/${p.id}`}
                        className="flex min-h-11 flex-1 items-center justify-center rounded-control bg-snow/7 text-sm transition-colors hover:bg-bright hover:text-on-bright"
                      >
                        Редагувати
                      </Link>
                      <Link href={`/product/${p.slug}`} target="_blank" aria-label={`${p.name}: відкрити на сайті`} className={cn(action, "hover:bg-snow/8")}>
                          <Icon name="arrowUpRight" size={18} />
                        </Link>
                      <button type="button" onClick={() => setRemoving(p)} aria-label={`Видалити ${p.name}`} className={cn(action, "text-muted hover:bg-error/12 hover:text-error")}>
                        <Icon name="trash" size={18} />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <ConfirmDialog
        open={Boolean(removing)}
        title="Видалити товар?"
        text={`«${removing?.name}» зникне з каталогу. Дію не можна скасувати.`}
        onConfirm={remove}
        onClose={() => setRemoving(undefined)}
      />
    </div>
  );
}
