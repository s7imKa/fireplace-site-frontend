import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/format";

/** Підпис секції над заголовком. Колір успадковує від поверхні: працює на темному і кремовому. */
export function SectionHeading({
  label,
  title,
  id,
  large,
  className,
}: {
  label: string;
  title: ReactNode;
  id?: string;
  large?: boolean;
  className?: string;
}) {
  return (
    <div className={className}>
      <span className="section-label">{label}</span>
      <h2 id={id} className={cn("mt-3.5", large ? "text-h2-lg" : "text-h2")}>
        {title}
      </h2>
    </div>
  );
}

/** Рядок над секцією: заголовок ліворуч, дія чи пояснення праворуч */
export const sectionHead = "mb-6.5 flex flex-col items-start gap-2.5 sm:flex-row sm:items-end sm:justify-between sm:gap-6";

/** onCream — на виділеній панелі товару (warm-panel) */
export function StockStatus({ inStock, onCream }: { inStock?: boolean; onCream?: boolean }) {
  return (
    <span className={cn("flex items-center gap-2 text-sm", onCream ? "text-ink" : "text-muted")}>
      <span
        aria-hidden="true"
        className={cn("size-[7px] shrink-0 rounded-full", inStock ? (onCream ? "bg-accent-deep" : "bg-accent") : "bg-muted")}
      />
      {inStock === undefined ? "Наявність уточнюйте" : inStock ? "В наявності" : "Під замовлення"}
    </span>
  );
}

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Навігаційний ланцюжок" className="text-[15px] text-sand/85">
      <ol className="flex flex-wrap gap-x-2.5 gap-y-1">
        {items.map((it, i) => (
          <li key={it.label} className="flex items-center gap-2.5">
            {i > 0 && (
              <span aria-hidden="true" className="opacity-60">
                /
              </span>
            )}
            {it.href ? (
              <Link href={it.href} className="transition-colors hover:text-bright">
                {it.label}
              </Link>
            ) : (
              <span aria-current="page">{it.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Пігулка: категорії каталогу, вкладки товару, категорії в пошуку */
export const chipClass = (active?: boolean) =>
  cn(
    "inline-flex min-h-11 shrink-0 items-center rounded-full border px-5 text-[15px] whitespace-nowrap transition-colors",
    active ? "border-selected bg-selected text-on-selected" : "border-transparent bg-chip text-snow hover:border-line-strong",
  );
