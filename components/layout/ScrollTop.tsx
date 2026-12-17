"use client";

import { useSyncExternalStore } from "react";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/format";

/** Кнопка з’являється після прокрутки на цю відстань, px */
const SHOW_AFTER = 600;

/** Мінімальний зсув, px, щоб змінився напрямок (без тремтіння від інерційного скролу) */
const DIRECTION_DELTA = 8;

let lastY = 0;
let scrollingUp = false;

const subscribe = (cb: () => void) => {
  const onScroll = () => {
    const y = window.scrollY;
    if (Math.abs(y - lastY) >= DIRECTION_DELTA) {
      scrollingUp = y < lastY;
      lastY = y;
    }
    cb();
  };
  lastY = window.scrollY;
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", cb);
  return () => {
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", cb);
  };
};

/**
 * Прогрес прокрутки 0–100; -1, поки кнопку не треба показувати.
 * Кнопка з’являється, коли користувач гортає вгору або дійшов до кінця сторінки —
 * під час читання вниз вона не перекриває картки та тексти.
 */
const getProgress = () => {
  if (window.scrollY < SHOW_AFTER) return -1;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const progress = Math.min(100, Math.round((window.scrollY / max) * 100));
  return scrollingUp || progress >= 98 ? progress : -1;
};

/** Швидке повернення вгору з кільцем прогресу сторінки. */
export function ScrollTop() {
  const progress = useSyncExternalStore(subscribe, getProgress, () => -1);
  const visible = progress >= 0;

  return (
    <button
      type="button"
      aria-label="Прокрутити вгору"
      // Плавність задає scroll-behavior у globals.css (вимикається при reduced motion)
      onClick={() => window.scrollTo({ top: 0 })}
      className={cn(
        "group fixed right-4 bottom-4 z-30 grid size-12 place-items-center rounded-full bg-graphite text-white shadow-lift transition-[opacity,visibility,translate] duration-300 sm:right-6 sm:bottom-6",
        "[--focus-color:var(--color-accent)]",
        visible ? "visible translate-y-0 opacity-100" : "invisible translate-y-3 opacity-0",
      )}
    >
      <svg aria-hidden="true" viewBox="0 0 48 48" className="absolute inset-0 size-full -rotate-90" fill="none" strokeWidth="2">
        <circle cx="24" cy="24" r="22" className="stroke-white/15" />
        <circle
          cx="24"
          cy="24"
          r="22"
          pathLength="100"
          strokeDasharray="100"
          strokeDashoffset={100 - Math.max(progress, 0)}
          strokeLinecap="round"
          className="stroke-accent"
        />
      </svg>
      {/* Вогник на кінці лінії: їде по кільцю, але завжди горить «вгору» */}
      <span aria-hidden="true" className="absolute inset-0" style={{ rotate: `${Math.max(progress, 0) * 3.6}deg` }}>
        <span
          className="absolute top-0.5 left-1/2 size-3.5 -translate-1/2"
          style={{ rotate: `${Math.max(progress, 0) * -3.6}deg` }}
        >
          {/* Жар навколо полум’я */}
          <span className="absolute -inset-0.5 animate-pulse rounded-full bg-accent/50 blur-[6px]" />
          <svg viewBox="0 0 24 24" className="relative size-full origin-bottom animate-flicker overflow-visible drop-shadow-[0_0_6px_var(--color-accent)]">
            <path className="fill-accent" d="M12 1c1 5 8 8 8 14a8 8 0 0 1-16 0c0-3 1.4-5.4 3.2-7.2.2 2 1.2 3.2 2.6 3.6C9 8 10 4 12 1Z" />
            {/* Світла серцевина */}
            <path className="origin-bottom animate-flicker fill-warm-beige [animation-duration:0.5s] [transform-box:fill-box]" d="M12.5 11c.5 3 3.5 4.5 3.5 7.5a4 4 0 0 1-8 0c0-2 1-3.5 2.2-4.5.1 1 .6 1.7 1.3 2 0-2 .3-3.5 1-5Z" />
          </svg>
        </span>
      </span>
      <Icon name="arrowUp" size={20} className="transition-[translate,color] duration-200 group-hover:-translate-y-0.5 group-hover:text-accent" />
    </button>
  );
}
