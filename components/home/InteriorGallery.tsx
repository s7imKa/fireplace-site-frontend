"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type MouseEvent, type PointerEvent, type RefObject } from "react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/Primitives";
import { useScrollStrip } from "@/components/ui/useScrollStrip";
import { cn } from "@/lib/format";

export interface InteriorSolution {
  title: string;
  text: string;
  /** Без фото показується заглушка (тимчасово, доки немає реальних фото робіт) */
  image?: string;
  alt?: string;
  /** Розмір файлу (або пропорції заглушки): плитка зберігає пропорції, перегляд не збільшує фото понад міру */
  width: number;
  height: number;
  href: string;
}

/** Тимчасова заглушка замість фото: теплий нейтральний фон і підпис, без вигаданих зображень. */
function PhotoPlaceholder({ compact = false, className }: { compact?: boolean; className?: string }) {
  return (
    <span
      className={cn(
        "flex size-full flex-col items-center justify-center gap-3 bg-warm-beige text-text-secondary",
        className,
      )}
    >
      <Icon name="flame" size={compact ? 18 : 32} strokeWidth={1.25} className="text-accent/70" />
      {!compact && <span className="font-display text-sm font-medium">Фото незабаром</span>}
    </span>
  );
}

/** Повільне наближення фото при наведенні */
const tileZoom =
  "transition-transform duration-[1200ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-[1.06] motion-reduce:transition-none motion-reduce:group-hover:scale-100";

/** Зсув фото всередині плитки під час прокрутки (паралакс), частка ширини фото. */
const PARALLAX = 0.06;

/**
 * Галерея інтер’єрів: стрічка на всю ширину екрана, від краю до краю.
 * Перша плитка вирівняна з контентом, далі плитки прокручуються під самі краї екрана.
 * Мишею стрічку можна тягнути (з інерцією й доводкою до найближчої плитки), фото всередині
 * плиток трохи зсуваються назустріч прокрутці. Фото відкривається на весь екран.
 */
export function InteriorGallery({ items }: { items: InteriorSolution[] }) {
  const { ref: track, onScroll, go, start, end, scrollable } = useScrollStrip<HTMLUListElement>(20);
  const [open, setOpen] = useState<number | null>(null);
  const thumbShare = 100 / items.length;
  const drag = useDragScroll(track);
  useStripParallax(track);
  useProgressThumb(track, scrollable);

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
      </div>

      {/*
        Стрічка поза контейнером — на всю ширину секції. Внутрішній відступ і scroll-padding
        дорівнюють лівому краю контенту (як у container-x), тож перша й остання плитки стають
        у лінію з текстом, а між ними фото доходять до самих країв екрана.
      */}
      <ul
        ref={track}
        onScroll={onScroll}
        {...drag.handlers}
        aria-label="Інтер’єри з камінами"
        className={cn(
          // relative: offsetLeft плиток рахується від стрічки (потрібно для доводки після перетягування)
          "no-scrollbar relative flex gap-5 overflow-x-auto overscroll-x-contain",
          // overflow-x обрізає й по вертикалі: py-2/-my-2 лишає місце для focus-контуру (2px + відступ 2px), розмітка не зсувається
          "-my-2 py-2",
          "px-4 scroll-px-4 sm:px-6 sm:scroll-px-6 lg:px-[max(2.5rem,calc((100%-1280px)/2))] lg:scroll-px-[max(2.5rem,calc((100%-1280px)/2))]",
          // Під час перетягування мишею вимикаємо snap і плавну прокрутку, щоб стрічка йшла за курсором
          drag.dragging ? "cursor-grabbing select-none" : "snap-x snap-mandatory scroll-smooth pointer-fine:cursor-grab motion-reduce:scroll-auto",
        )}
      >
        {items.map((s, i) => (
          <li key={s.title} className="group/tile shrink-0 snap-start">
            <button
              type="button"
              onClick={() => setOpen(i)}
              aria-label={`Відкрити фото: ${s.title}`}
              aria-haspopup="dialog"
              draggable={false}
              style={{ aspectRatio: `${s.width} / ${s.height}` }}
              className={cn(
                "group relative block h-[300px] max-w-[84vw] overflow-hidden rounded-lg bg-graphite sm:h-[360px] lg:h-[460px]",
                drag.dragging ? "cursor-grabbing" : "cursor-zoom-in",
              )}
            >
              {/* Шар паралаксу ширший за плитку, щоб зсув не відкривав країв */}
              <span
                data-parallax
                className="absolute inset-y-0 -inset-x-[6%] block will-change-transform"
              >
                {s.image ? (
                  <Image
                    src={s.image}
                    alt={s.alt ?? s.title}
                    fill
                    draggable={false}
                    sizes="(min-width:1024px) 640px, 90vw"
                    className={tileZoom}
                  />
                ) : (
                  <PhotoPlaceholder className={tileZoom} />
                )}
              </span>
              {/*
                Hover: фото повільно наближається, знизу проступає тепле затемнення,
                і з нього виринає підпис «Переглянути» з помаранчевою кнопкою.
              */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/60 via-black/15 to-transparent opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100 group-focus-visible:opacity-100"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-5 left-5 flex translate-y-3 items-center gap-3 font-display text-[15px] font-semibold text-white opacity-0 transition-[opacity,translate] delay-75 duration-500 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 motion-reduce:translate-y-0 pointer-coarse:hidden"
              >
                <span className="grid size-10 place-items-center rounded-full bg-accent shadow-[0_8px_24px_-8px] shadow-accent/70">
                  <Icon name="expand" size={18} />
                </span>
                Переглянути
              </span>
              {/* На дотикових екранах hover немає — значок перегляду видно завжди */}
              <span className="absolute top-3 right-3 hidden size-10 place-items-center rounded-full bg-white/90 text-text-primary shadow-card pointer-coarse:grid">
                <Icon name="expand" size={18} />
              </span>
            </button>
            <div className="mt-4 max-w-[min(84vw,22rem)]">
              <h3 className="font-display text-lg font-semibold transition-colors duration-300 group-hover/tile:text-accent">
                {s.title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-text-secondary">{s.text}</p>
            </div>
          </li>
        ))}
      </ul>

      {/* Позиція стрічки: смуга показує, яку частину вже переглянуто */}
      {scrollable && (
        <div className="container-x">
          <div aria-hidden className="relative mt-8 h-0.5 overflow-hidden rounded-full bg-border lg:mt-10">
            {/* Позицію задає useProgressThumb напряму, у кадрі прокрутки — без затримки на рендер React */}
            <span
              data-strip-thumb
              className="absolute inset-y-0 left-0 rounded-full bg-accent will-change-transform"
              style={{ width: `${thumbShare}%` }}
            />
          </div>
        </div>
      )}

      <InteriorViewer items={items} index={open} onIndex={setOpen} />
    </section>
  );
}

/**
 * Перетягування стрічки мишею (на дотикових екранах працює нативна прокрутка).
 * Після відпускання стрічка з урахуванням швидкості доїжджає до найближчої плитки.
 * Клік після перетягування не відкриває фото.
 */
function useDragScroll(ref: RefObject<HTMLElement | null>) {
  const [dragging, setDragging] = useState(false);
  const state = useRef({ x: 0, left: 0, lastX: 0, lastT: 0, v: 0, moved: false, id: -1 });

  const onPointerDown = (e: PointerEvent) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse" || e.button !== 0) return;
    state.current = { x: e.clientX, left: el.scrollLeft, lastX: e.clientX, lastT: e.timeStamp, v: 0, moved: false, id: e.pointerId };
  };

  const onPointerMove = (e: PointerEvent) => {
    const el = ref.current;
    const st = state.current;
    if (!el || st.id !== e.pointerId) return;
    const dx = e.clientX - st.x;
    if (!st.moved) {
      if (Math.abs(dx) < 6) return;
      st.moved = true;
      setDragging(true);
      el.setPointerCapture(e.pointerId);
    }
    el.scrollLeft = st.left - dx;
    const dt = e.timeStamp - st.lastT;
    if (dt > 0) st.v = (e.clientX - st.lastX) / dt;
    st.lastX = e.clientX;
    st.lastT = e.timeStamp;
  };

  const finish = (e: PointerEvent) => {
    const el = ref.current;
    const st = state.current;
    if (!el || st.id !== e.pointerId) return;
    st.id = -1;
    if (!st.moved) return;
    if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
    // Інерція: проєктуємо, куди стрічка доїхала б за ~250 мс, і зупиняємо на найближчій плитці
    const target = el.scrollLeft - st.v * 250;
    const pad = parseFloat(getComputedStyle(el).scrollPaddingLeft) || 0;
    const items = Array.from(el.children) as HTMLElement[];
    const snap = items.reduce(
      (best, item) => {
        const left = item.offsetLeft - pad;
        return Math.abs(left - target) < Math.abs(best - target) ? left : best;
      },
      0,
    );
    const max = el.scrollWidth - el.clientWidth;
    el.scrollTo({ left: Math.min(Math.max(snap, 0), max), behavior: "smooth" });
    // Snap вмикаємо після доводки, інакше браузер перериває плавну прокрутку
    window.setTimeout(() => setDragging(false), 450);
  };

  // Клік, що завершує перетягування, не має відкривати фото
  const onClickCapture = (e: MouseEvent) => {
    if (state.current.moved) {
      e.preventDefault();
      e.stopPropagation();
      state.current.moved = false;
    }
  };

  return {
    dragging,
    handlers: { onPointerDown, onPointerMove, onPointerUp: finish, onPointerCancel: finish, onClickCapture },
  };
}

/**
 * Індикатор прокрутки: повзунок рухається синхронно зі стрічкою (transform у тому ж кадрі, що й scroll),
 * без стану React і без CSS-переходу, які давали відставання.
 */
function useProgressThumb(ref: RefObject<HTMLElement | null>, enabled: boolean) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const bar = el.closest("section")?.querySelector<HTMLElement>("[data-strip-thumb]");
      if (!bar?.parentElement) return;
      const max = el.scrollWidth - el.clientWidth;
      const p = max > 0 ? Math.min(Math.max(el.scrollLeft / max, 0), 1) : 0;
      const travel = bar.parentElement.clientWidth - bar.offsetWidth;
      bar.style.transform = `translate3d(${(p * travel).toFixed(1)}px,0,0)`;
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    el.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [ref, enabled]);
}

/** Паралакс фото в плитках: що далі плитка від центру екрана, то сильніше фото зсунуте назустріч прокрутці. */
function useStripParallax(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const vw = window.innerWidth;
      el.querySelectorAll<HTMLElement>("[data-parallax]").forEach((layer) => {
        const tile = layer.parentElement!.getBoundingClientRect();
        // -1 … 1: положення центру плитки відносно центру екрана
        const pos = Math.max(-1, Math.min(1, (tile.left + tile.width / 2 - vw / 2) / vw));
        layer.style.transform = `translate3d(${(-pos * PARALLAX * tile.width).toFixed(1)}px,0,0)`;
      });
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    el.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [ref]);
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
              key={item.title}
              className="relative h-full max-h-full w-full animate-fade-up"
              style={{ maxWidth: Math.round(item.width * 1.4) }}
            >
              {item.image ? (
                <Image src={item.image} alt={item.alt ?? item.title} fill sizes="(min-width:640px) 75vw, 92vw" className="rounded-lg object-contain" />
              ) : (
                <PhotoPlaceholder className="rounded-lg" />
              )}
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
                {item.text}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <ul className="flex gap-2" aria-label="Усі фото">
                {items.map((s, i) => (
                  <li key={s.title}>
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
                      {s.image ? (
                        <Image src={s.image} alt="" fill sizes="44px" className="object-cover" />
                      ) : (
                        <PhotoPlaceholder compact />
                      )}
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
