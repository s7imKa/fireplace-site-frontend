import Image from "next/image";
import type { ReactNode } from "react";
import { RevealLink } from "@/components/home/HeroMotion";
import { Icon } from "./Icon";

/**
 * Картка-посилання у правому нижньому куті першого екрана: напівпрозоре матове скло поверх фото.
 * Має стояти в Reveal: з'являється через RevealLink, щоб не вимикався backdrop-blur.
 */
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
    <RevealLink
      href={href}
      className="group flex w-full shrink-0 items-center gap-3.5 rounded-[18px] border border-white/12 bg-[#3a2a20]/30 p-2 pr-5 text-white backdrop-blur-lg transition-colors duration-300 hover:border-white/30 sm:w-auto"
    >
      {/* Заокруглення концентричне: 18px картки мінус 8px відступу */}
      <span className="relative size-15 shrink-0 overflow-hidden rounded-[10px]">
        {/* Кадр наближено до вогню: у малому розмірі ціле фото зливається в темну пляму */}
        <Image
          src={image}
          alt=""
          fill
          loading="eager"
          sizes="160px"
          className="origin-[54%_52%] scale-220 object-cover"
        />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-base leading-snug font-medium">{title}</span>
        <span className="mt-0.5 flex flex-wrap gap-x-2 text-sm leading-snug text-sand">
          {eyebrow}
          {note && (
            <>
              <span aria-hidden="true">·</span>
              <span className="whitespace-nowrap">{note}</span>
            </>
          )}
        </span>
      </span>
      <Icon
        name="arrowRight"
        size={18}
        className="ml-3 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
      />
    </RevealLink>
  );
}
