import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/format";
import { Icon } from "./Icon";

/** light і outline — на тлі сторінки та фото, колір залежить від теми; dark і outlineDark — на виділених панелях (warm-panel) */
type Variant = "light" | "outline" | "dark" | "outlineDark";
type Size = "sm" | "md" | "icon";

const base =
  "inline-flex items-center justify-center gap-3.5 rounded-control font-medium transition-[background-color,color,border-color,translate] duration-200 ease-out active:translate-y-px disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  light: "bg-bright text-on-bright hover:bg-bright-hover",
  outline: "border border-bright/50 text-snow hover:border-bright hover:bg-bright/10",
  dark: "bg-bright text-on-bright hover:bg-bright-hover",
  outlineDark: "border border-ink/55 text-ink hover:border-ink hover:bg-ink/5",
};

const sizes: Record<Size, string> = {
  sm: "min-h-11 px-5 text-[15px] whitespace-nowrap",
  md: "min-h-[50px] px-6.5 text-[15px] whitespace-nowrap",
  icon: "size-11 shrink-0 p-0",
};

interface Common {
  variant?: Variant;
  size?: Size;
  arrow?: boolean;
  className?: string;
  children: ReactNode;
}

const Arrow = () => (
  <Icon name="arrowRight" size={20} className="shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" />
);

export function buttonClass({ variant = "light", size = "md", className }: Omit<Common, "children">) {
  return cn(base, variants[variant], sizes[size], className);
}

export function ButtonLink({ href, arrow, children, ...rest }: Common & { href: string }) {
  return (
    <Link href={href} className={cn(buttonClass(rest), "group")}>
      {children}
      {arrow && <Arrow />}
    </Link>
  );
}

export function Button({
  arrow,
  children,
  variant,
  size,
  className,
  loading,
  disabled,
  ...rest
}: Common & ButtonHTMLAttributes<HTMLButtonElement> & { loading?: boolean }) {
  return (
    <button
      className={cn(buttonClass({ variant, size, className }), "group", loading && "disabled:opacity-100")}
      // Під час loading кнопка недоступна: повторний клік або submit неможливі
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading && <Icon name="loader" size={16} className="animate-spin" />}
      {children}
      {arrow && !loading && <Arrow />}
    </button>
  );
}

/** Текстове посилання зі стрілкою — «Весь каталог →» */
export function ArrowLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link
      href={href}
      className={cn("group inline-flex min-h-11 items-center gap-2.5 text-[15px] font-semibold whitespace-nowrap", className)}
    >
      {children}
      <Icon name="arrowRight" size={20} className="transition-transform duration-200 group-hover:translate-x-1" />
    </Link>
  );
}
