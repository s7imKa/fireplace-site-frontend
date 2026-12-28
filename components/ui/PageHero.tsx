import Image from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/lib/format";

/** Перший екран внутрішніх сторінок: фото праворуч, текст на темному тлі ліворуч (на мобільних — під фото) */
export function PageHero({
  image,
  alt,
  imageClassName,
  className,
  children,
}: {
  image: string;
  alt: string;
  imageClassName?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section data-theme="dark" data-header-solid-after className={cn("relative isolate flex flex-col justify-end overflow-hidden rounded-b-block bg-coal text-white", className)}>
      <div className="absolute inset-x-0 top-0 -z-10 h-105 sm:h-full">
        <Image src={image} alt={alt} fill preload quality={90} sizes="(max-width: 640px) 750px, 100vw" className={cn("object-cover", imageClassName)} />
        <div className="absolute inset-0 bg-linear-to-b from-coal/65 via-transparent via-40% to-coal sm:hidden" />
        <div className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgb(9_8_8/0.9)_8%,rgb(9_8_8/0.6)_36%,transparent_68%),linear-gradient(0deg,rgb(9_8_8/0.6),transparent_40%,transparent_76%,rgb(9_8_8/0.75))] sm:block" />
      </div>
      <div className="wrap flex flex-col gap-7 pt-72 pb-6 sm:flex-row sm:items-end sm:justify-between sm:gap-8 sm:pt-32 sm:pb-10">{children}</div>
    </section>
  );
}

export const pageHeroTitle = "text-[length:clamp(2.375rem,5.2vw,5rem)] leading-[1.06] tracking-[-0.035em]";
