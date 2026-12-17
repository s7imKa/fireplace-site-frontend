"use client";

import { usePathname } from "next/navigation";
import { ButtonLink } from "@/components/ui/Button";

/** Смуга-заклик до монтажу у Footer. На головній і /montazh не показується: одразу над нею вже є форма. */
export function FooterCta() {
  const pathname = usePathname();
  if (pathname === "/" || pathname === "/montazh") return null;

  return (
    <div className="border-b border-white/10">
      <div className="container-x flex flex-col items-start justify-between gap-5 py-9 md:flex-row md:items-center">
        <p className="max-w-xl font-display text-xl leading-snug font-semibold text-white sm:text-2xl">
          Підберемо камін і змонтуємо його <span className="text-accent">під ключ</span>
        </p>
        <ButtonLink href="/montazh#order" arrow>
          Замовити монтаж
        </ButtonLink>
      </div>
    </div>
  );
}
