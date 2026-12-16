"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/Primitives";
import { useScrollStrip } from "@/components/ui/useScrollStrip";
import { cn, formatPrice } from "@/lib/format";

export interface InteriorSolution {
  title: string;
  text: string;
  image: string;
  alt: string;
  /** Розмір файлу: плитка зберігає пропорції фото, перегляд не збільшує його понад міру */
  width: number;
  height: number;
  href: string;
  price: number;
}

/**
 * Стрічка інтер’єрів: плитки однієї висоти в природних пропорціях фото,
 * що виходять за праву межу контейнера. Фото відкривається на весь екран.
 */
export function InteriorGallery({ items }: { items: InteriorSolution[] }) {
  const { ref: track, onScroll, go, start, end, progress, scrollable } = useScrollStrip<HTMLUListElement>(20);
  const [open, setOpen] = useState<number | null>(null);
  const thumbShare = 100 / items.length;

  return (
    <section aria-labelledby="interior-title" className="section-y overflow-hidden bg-warm-bg">
      <div className="container-x">
        <div className="mb-9 flex items-end justify-between gap-6 lg:mb-12">
          <SectionHeading eyebrow="Для вашого дому" title="Рішення для інтер’єру" id="interior-title" />
          {scrollable && (
            <div className="hidden shrink-0 gap-3 sm:flex">
              <Button variant="outline" size="icon" aria-label="Попередні інтер’єри" disabled={start} onClick={() => go(-1)}>
                <Icon name="arrowLeft" size={20} />
              </Button>
              <Button variant="outline" size="icon" aria-label="Наступні інтер’єри" disabled={end} onClick={() => go(1)}>
                <Icon name="arrowRight" size={20} />
              </Button>
            </div>
          )}
        </div>

        <ul
          ref={track}
          onScroll={onScroll}
          aria-label="Інтер’єри з камінами"
          className="no-scrollbar relative mr-[calc(50%-50vw)] flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pr-4 sm:pr-6 lg:pr-10 motion-reduce:scroll-auto"
        >
          {items.map((s, i) => (
            <li key={s.image} className="shrink-0 snap-start">
              <button
                type="button"
                onClick={() => setOpen(i)}
                aria-label={`Відкрити фото: ${s.title}`}
                aria-haspopup="dialog"
                style={{ aspectRatio: `${s.width} / ${s.height}` }}
                className="group relative block h-[300px] max-w-[84vw] cursor-zoom-in overflow-hidden rounded-lg bg-graphite sm:h-[360px] lg:h-[440px]"
              >
                <Image
                  src={s.image}
                  alt={s.alt}
                  fill
                  sizes="(min-width:1024px) 560px, 84vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <span className="absolute top-3 right-3 grid size-10 place-items-center rounded-full bg-white/90 text-text-primary shadow-card transition-colors group-hover:bg-accent group-hover:text-white">
                  <Icon name="expand" size={18} />
                </span>
              </button>
              <div className="mt-4 max-w-[min(84vw,22rem)]">
                <h3 className="font-display text-lg font-semibold">{s.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-text-secondary">{s.text}</p>
                <Link
                  href={s.href}
                  className="group mt-3 inline-flex items-center gap-2 font-display text-[15px] font-semibold transition-colors hover:text-accent"
                >
                  від {formatPrice(s.price)}
                  <Icon name="arrowRight" size={18} className="text-accent transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>
            </li>
          ))}
        </ul>

        {/* Позиція стрічки: смуга показує, яку частину вже переглянуто */}
        {scrollable && (
          <div aria-hidden className="relative mt-8 h-0.5 overflow-hidden rounded-full bg-border lg:mt-10">
            <span
              className="absolute inset-y-0 rounded-full bg-accent transition-[left] duration-150"
              style={{ width: `${thumbShare}%`, left: `${progress * (100 - thumbShare)}%` }}
            />
          </div>
        )}
      </div>

      <InteriorViewer items={items} index={open} onIndex={setOpen} />
    </section>
  );
}

function InteriorViewer({
  items,
  index,
  onIndex,
}: {
  items: InteriorSolution[];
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

  const step = (d: 1 | -1) => index !== null && onIndex((index + d + items.length) % items.length);

  const onPointerUp = (e: PointerEvent) => {
    if (swipeX.current === null) return;
    const dx = e.clientX - swipeX.current;
    swipeX.current = null;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
  };

  const item = index !== null ? items[index] : null;

  return (
    <dialog
      ref={dialog}
      aria-labelledby="interior-viewer-title"
      onClose={() => {
        document.documentElement.style.overflow = "";
        onIndex(null);
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}
      className="m-0 h-dvh max-h-none w-full max-w-none bg-transparent p-0 backdrop:bg-graphite/90"
    >
      {item && (
        <div className="flex h-full flex-col bg-graphite text-white">
          <div className="container-x flex h-16 shrink-0 items-center justify-between">
            <p className="font-display text-sm text-text-secondary-dark tabular-nums">
              {index! + 1} / {items.length}
            </p>
            <Button variant="outlineLight" size="icon" aria-label="Закрити перегляд" onClick={() => onIndex(null)} autoFocus>
              <Icon name="close" size={20} />
            </Button>
          </div>

          <div
            className="relative flex min-h-0 flex-1 touch-pan-y items-center justify-center px-4 sm:px-20"
            onPointerDown={(e) => (swipeX.current = e.clientX)}
            onPointerUp={onPointerUp}
            onPointerCancel={() => (swipeX.current = null)}
          >
            {/* Не розтягуємо фото більш як у 1,4 раза від розміру файлу */}
            <div
              key={item.image}
              className="relative h-full max-h-full w-full animate-fade-up"
              style={{ maxWidth: Math.round(item.width * 1.4) }}
            >
              <Image src={item.image} alt={item.alt} fill sizes="(min-width:640px) 75vw, 92vw" className="rounded-lg object-contain" />
            </div>
            <Button
              variant="outlineLight"
              size="icon"
              aria-label="Попереднє фото"
              onClick={() => step(-1)}
              className="absolute left-6 bg-graphite/60 sm:left-4 lg:left-8"
            >
              <Icon name="arrowLeft" size={20} />
            </Button>
            <Button
              variant="outlineLight"
              size="icon"
              aria-label="Наступне фото"
              onClick={() => step(1)}
              className="absolute right-6 bg-graphite/60 sm:right-4 lg:right-8"
            >
              <Icon name="arrowRight" size={20} />
            </Button>
          </div>

          <div className="container-x flex shrink-0 flex-col gap-5 py-5 sm:flex-row sm:items-end sm:justify-between lg:py-7">
            <div className="max-w-xl">
              <h3 id="interior-viewer-title" className="font-display text-xl font-semibold sm:text-2xl">
                {item.title}
              </h3>
              <p className="mt-1 text-[15px] text-white/70">
                {item.text} Від {formatPrice(item.price)}.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <ul className="flex gap-2" aria-label="Усі фото">
                {items.map((s, i) => (
                  <li key={s.image}>
                    <button
                      type="button"
                      onClick={() => onIndex(i)}
                      aria-label={s.title}
                      aria-current={i === index}
                      className={cn(
                        "relative block size-11 overflow-hidden rounded-md ring-2 ring-offset-2 ring-offset-graphite transition-[opacity,box-shadow]",
                        i === index ? "ring-accent" : "opacity-55 ring-transparent hover:opacity-100",
                      )}
                    >
                      <Image src={s.image} alt="" fill sizes="44px" className="object-cover" />
                    </button>
                  </li>
                ))}
              </ul>
              <ButtonLink href={item.href} className="shrink-0">
                До каталогу
              </ButtonLink>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
