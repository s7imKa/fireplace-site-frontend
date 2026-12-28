"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { ArrowLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { InViewGroup, RevealCard } from "@/components/ui/ScrollReveal";
import { cn } from "@/lib/format";

export interface GalleryPhoto {
  title: string;
  text?: string;
  image: string;
  /** Посилання «До каталогу» у вікні перегляду */
  href?: string;
}

/**
 * Сітка фото, кожне відкривається у вікні перегляду.
 * grid — однакові плитки (інтер’єри), mosaic — перше фото велике (галерея монтажу).
 */
export function PhotoGallery({ photos, layout = "grid" }: { photos: GalleryPhoto[]; layout?: "grid" | "mosaic" }) {
  const [open, setOpen] = useState<number | null>(null);
  const mosaic = layout === "mosaic";

  return (
    <>
      <InViewGroup
        as="ul"
        step={0.08}
        amount={0.1}
        className={cn("grid grid-cols-2 gap-grid lg:grid-cols-4", mosaic && "auto-rows-[clamp(190px,21vw,310px)]")}
      >
        {photos.map((p, i) => (
          <RevealCard key={p.title} className={cn(mosaic && i === 0 && "col-span-2 sm:row-span-2")}>
            <button
              type="button"
              data-theme="dark"
              onClick={() => setOpen(i)}
              aria-haspopup="dialog"
              className={cn(
                "group relative block w-full cursor-zoom-in overflow-hidden rounded-card border border-line bg-panel text-left text-white transition-colors duration-300 hover:border-line-strong",
                mosaic ? "h-full" : "aspect-4/5 sm:aspect-[1/0.9] lg:aspect-[1/1.1]",
              )}
            >
              <Image
                src={p.image}
                alt=""
                fill
                sizes={mosaic && i === 0 ? "(min-width:1024px) 50vw, 100vw" : "(min-width:1024px) 25vw, 50vw"}
                className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-[1.06]"
              />
              <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-coal/95 from-25% to-transparent p-3.5 pt-12.5 sm:px-5.5 sm:pt-15 sm:pb-5">
                {p.text ? (
                  <>
                    <span className="block text-lg leading-[1.14] font-light tracking-[-0.02em] sm:text-[19px]">{p.title}</span>
                    <span className="mt-1 block text-sm leading-[1.4] text-sand sm:text-[14.5px]">{p.text}</span>
                  </>
                ) : (
                  <span className="block text-sm leading-[1.4] sm:text-[15.5px]">{p.title}</span>
                )}
              </span>
            </button>
          </RevealCard>
        ))}
      </InViewGroup>
      <Viewer photos={photos} index={open} onIndex={setOpen} />
    </>
  );
}

function Viewer({
  photos,
  index,
  onIndex,
}: {
  photos: GalleryPhoto[];
  index: number | null;
  onIndex: (i: number | null) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const swipeX = useRef<number | null>(null);

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (index !== null && !el.open) {
      el.showModal();
      document.documentElement.style.overflow = "hidden";
    }
    if (index === null && el.open) el.close();
  }, [index]);

  // Перехід на іншу сторінку з відкритого вікна не має лишати сторінку без прокрутки
  useEffect(
    () => () => {
      document.documentElement.style.overflow = "";
    },
    [],
  );

  const step = (d: 1 | -1) => index !== null && onIndex((index + d + photos.length) % photos.length);

  const onPointerUp = (e: PointerEvent) => {
    if (swipeX.current === null) return;
    const dx = e.clientX - swipeX.current;
    swipeX.current = null;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
  };

  const photo = index !== null ? photos[index] : null;
  const round = "grid size-11 shrink-0 place-items-center rounded-full transition-colors";

  return (
    <dialog
      ref={dialog}
      aria-label="Перегляд фото"
      onClose={() => {
        document.documentElement.style.overflow = "";
        onIndex(null);
      }}
      onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}
      className="m-auto w-[calc(100%-24px)] max-w-225 overflow-hidden rounded-card border border-line bg-panel p-0 text-snow backdrop:bg-scrim"
    >
      {photo && (
        <>
          <div
            className="relative h-[min(68dvh,640px)] touch-pan-y"
            onPointerDown={(e) => (swipeX.current = e.clientX)}
            onPointerUp={onPointerUp}
            onPointerCancel={() => (swipeX.current = null)}
          >
            <Image
              key={photo.image}
              src={photo.image}
              alt={photo.title}
              fill
              draggable={false}
              sizes="(min-width:924px) 900px, 100vw"
              className="animate-fade-up object-cover"
            />
            <button
              type="button"
              aria-label="Закрити перегляд"
              onClick={() => onIndex(null)}
              className={cn(round, "absolute top-3 right-3 bg-white text-ink hover:bg-cream")}
            >
              <Icon name="close" size={20} />
            </button>
          </div>
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-2 px-6 py-4.5">
            <div className="min-w-0 flex-1" aria-live="polite">
              <h3 className="text-[19px]">{photo.title}</h3>
              {photo.text && <p className="mt-1 text-[14.5px] text-muted">{photo.text}</p>}
              {photo.href && <ArrowLink href={photo.href}>До каталогу</ArrowLink>}
            </div>
            <button type="button" aria-label="Попереднє фото" onClick={() => step(-1)} className={cn(round, "bg-bright text-on-bright hover:bg-bright-hover")}>
              <Icon name="arrowLeft" size={20} />
            </button>
            <button type="button" aria-label="Наступне фото" onClick={() => step(1)} className={cn(round, "bg-bright text-on-bright hover:bg-bright-hover")}>
              <Icon name="arrowRight" size={20} />
            </button>
          </div>
        </>
      )}
    </dialog>
  );
}
