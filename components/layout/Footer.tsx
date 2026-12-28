import Link from "next/link";
import type { ReactNode } from "react";
import { categories } from "@/lib/data/categories";
import { mainNav, site } from "@/lib/site";
import { ButtonLink } from "@/components/ui/Button";
import { Logo } from "./Logo";

const year = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="m-[clamp(8px,1vw,16px)] mt-section rounded-block border border-line bg-footer pt-[clamp(36px,4vw,60px)] pb-8 text-bright">
      <div className="wrap">
        <div className="flex flex-wrap items-center justify-between gap-6 pb-[clamp(36px,4vw,60px)]">
          <p className="max-w-[24em] text-[length:clamp(1.5rem,2.6vw,2.375rem)] leading-[1.2] font-display tracking-[-0.015em] text-balance">
            Підберемо камін і змонтуємо його під ключ
          </p>
          <ButtonLink href="/montazh#order" arrow>
            Замовити монтаж
          </ButtonLink>
        </div>

        <div className="grid grid-cols-2 gap-9 lg:grid-cols-[1.7fr_1fr_1fr_1.3fr]">
          <div className="col-span-2 lg:col-span-1">
            <Logo />
            <p className="mt-4 max-w-[27em] text-[15px] text-muted">
              Продаж камінів, печей, камінних топок і біокамінів. Професійний монтаж та димохідні системи.
            </p>
            {site.socials.length > 0 && (
              <ul className="mt-5 flex gap-4 text-[15px]">
                {site.socials.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} className="transition-colors hover:text-accent" target="_blank" rel="noreferrer">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <FooterCol title="Каталог">
            {categories.map((c) => (
              <FooterLink key={c.slug} href={`/catalog/${c.slug}`}>
                {c.title}
              </FooterLink>
            ))}
            <FooterLink href="/catalog">Усі товари</FooterLink>
          </FooterCol>

          <FooterCol title="Компанія">
            {mainNav
              .filter((n) => n.href !== "/catalog")
              .map((n) => (
                <FooterLink key={n.href} href={n.href}>
                  {n.label}
                </FooterLink>
              ))}
          </FooterCol>

          <FooterCol title="Контакти" className="col-span-2 lg:col-span-1">
            <FooterLink href={site.phoneHref}>{site.phone}</FooterLink>
            <FooterLink href={`mailto:${site.email}`}>{site.email}</FooterLink>
            <li className="flex min-h-9 items-center pointer-coarse:min-h-11">{site.address}</li>
            <li className="flex min-h-9 items-center pointer-coarse:min-h-11">{site.hours}</li>
          </FooterCol>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-t border-line pt-5.5 text-sm text-muted">
          <p>© {year} FireHome. Усі права захищено.</p>
          <p>Ціни на сайті вказані в гривнях.</p>
          <a href="#" className="inline-flex min-h-11 items-center text-bright transition-colors hover:text-accent">
            Вгору ↑
          </a>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, className, children }: { title: string; className?: string; children: ReactNode }) {
  return (
    <div className={className}>
      <h3 className="mb-2.5 text-[15px] font-normal tracking-normal text-muted">{title}</h3>
      <ul className="text-[15px]">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <li>
      <Link href={href} className="inline-flex min-h-9 items-center pointer-coarse:min-h-11 transition-colors hover:text-accent">
        {children}
      </Link>
    </li>
  );
}
