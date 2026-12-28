import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "./Icon";

/** Картка-посилання у правому нижньому куті першого екрана. */
export function OfferCard({
  href,
  image,
  eyebrow,
  title,
  note,
}: {
  href: string;
  image: string;
  eyebrow: string;
  title: string;
  note?: ReactNode;
}) {
  return (
    <div className="relative shrink-0">
      <Link
        href={href}
        className="group relative flex h-42.5 w-full items-end gap-2.5 overflow-hidden rounded-card border border-white/55 bg-coal p-4 text-white transition-colors hover:border-white sm:size-54"
      >
        <Image
          src={image}
          alt=""
          fill
          loading="eager"
          sizes="(min-width:640px) 216px, 100vw"
          className="object-cover object-[50%_34%] transition-transform duration-600 group-hover:scale-105 sm:object-center"
        />
        <span aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-coal/95 from-24% via-coal/55 via-46% to-transparent to-72%" />
        <span className="relative flex-1 text-sm leading-[1.35] text-sand">
          {eyebrow}
          <span className="block text-base font-medium text-white">{title}</span>
          {note}
        </span>
        <span className="relative grid size-9 shrink-0 place-items-center rounded-full bg-white text-ink">
          <Icon
            name="arrowRight"
            size={17}
            className="transition-transform duration-300 group-hover:-rotate-45"
          />
        </span>
      </Link>
    </div>
  );
}
