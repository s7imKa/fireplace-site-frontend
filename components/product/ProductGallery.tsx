"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { cn } from "@/lib/format";
import { Icon } from "@/components/ui/Icon";

export function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const [active, setActive] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);

  const goTo = (i: number) => {
    const idx = (i + images.length) % images.length;
    setActive(idx);
    const el = trackRef.current;
    if (el) el.scrollTo({ left: idx * el.clientWidth, behavior: "smooth" });
  };

  const onScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const idx = Math.round(el.scrollLeft / el.clientWidth);
    if (idx !== active) setActive(idx);
  };

  return (
    <div className="relative aspect-[1.1] min-w-0 lg:aspect-auto lg:h-full lg:min-h-130">
      <div ref={trackRef} onScroll={onScroll} className="no-scrollbar absolute inset-0 flex snap-x snap-mandatory overflow-x-auto">
        {images.map((src, i) => (
          <div key={src + i} className="relative h-full w-full shrink-0 snap-center">
            <Image
              src={src}
              alt={i === 0 ? name : `${name} — фото ${i + 1}`}
              fill
              loading={i === 0 ? "eager" : "lazy"}
              sizes="(min-width:1024px) 54vw, 100vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>

      {images.length > 1 && (
        <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
          <ul className="no-scrollbar flex gap-2 overflow-x-auto p-1" aria-label="Мініатюри">
            {images.map((src, i) => (
              <li key={src + i} className="shrink-0">
                <button
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`Фото ${i + 1}`}
                  aria-current={i === active}
                  className={cn(
                    "relative block size-14 overflow-hidden rounded-control border transition-[border-color,opacity] sm:size-17",
                    i === active ? "border-white" : "border-transparent opacity-65 hover:opacity-100",
                  )}
                >
                  <Image src={src} alt="" fill sizes="68px" className="object-cover" />
                </button>
              </li>
            ))}
          </ul>
          <div className="hidden shrink-0 gap-2 sm:flex">
            {(["arrowLeft", "arrowRight"] as const).map((n, k) => (
              <button
                key={n}
                type="button"
                onClick={() => goTo(active + (k ? 1 : -1))}
                aria-label={k ? "Наступне фото" : "Попереднє фото"}
                className="grid size-11 place-items-center rounded-full bg-white text-ink transition-colors hover:bg-cream"
              >
                <Icon name={n} size={20} />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
