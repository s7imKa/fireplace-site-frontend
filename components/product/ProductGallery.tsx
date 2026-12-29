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

  const arrow =
    "absolute top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-ink transition-colors hover:bg-cream";

  // Фото обмеженої висоти, мініатюри під ним; на desktop галерея тримається на екрані, доки читають панель праворуч
  return (
    <div className="min-w-0 lg:sticky lg:top-24 lg:self-start">
      <div className="relative aspect-4/3 overflow-hidden rounded-block border border-line lg:aspect-auto lg:h-[clamp(340px,60svh,540px)]">
        <div ref={trackRef} onScroll={onScroll} className="no-scrollbar absolute inset-0 flex snap-x snap-mandatory overflow-x-auto">
          {images.map((src, i) => (
            <div key={src + i} className="relative h-full w-full shrink-0 snap-center">
              <Image
                src={src}
                alt={i === 0 ? name : `${name} — фото ${i + 1}`}
                fill
                loading={i === 0 ? "eager" : "lazy"}
                sizes="(min-width:1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>

        {images.length > 1 && (
          <>
            {(["arrowLeft", "arrowRight"] as const).map((n, k) => (
              <button
                key={n}
                type="button"
                onClick={() => goTo(active + (k ? 1 : -1))}
                aria-label={k ? "Наступне фото" : "Попереднє фото"}
                className={cn(arrow, k ? "right-3" : "left-3")}
              >
                <Icon name={n} size={20} />
              </button>
            ))}
            <span aria-hidden="true" className="absolute right-3 bottom-3 rounded-full bg-black/55 px-3 py-1 text-sm text-white tabular-nums">
              {active + 1} / {images.length}
            </span>
          </>
        )}
      </div>

      {images.length > 1 && (
        <ul className="no-scrollbar mt-2 flex gap-2 overflow-x-auto p-1" aria-label="Мініатюри">
          {images.map((src, i) => (
            <li key={src + i} className="shrink-0">
              <button
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Фото ${i + 1}`}
                aria-current={i === active}
                className={cn(
                  "relative block size-16 overflow-hidden rounded-control border-2 transition-[border-color,opacity] sm:size-20",
                  i === active ? "border-accent" : "border-transparent opacity-60 hover:opacity-100",
                )}
              >
                <Image src={src} alt="" fill sizes="80px" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
