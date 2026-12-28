"use client";

import { useSyncExternalStore } from "react";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/format";

/** Кнопка з’являється після прокрутки на цю відстань, px */
const SHOW_AFTER = 600;

const subscribe = (cb: () => void) => {
  window.addEventListener("scroll", cb, { passive: true });
  window.addEventListener("resize", cb);
  return () => {
    window.removeEventListener("scroll", cb);
    window.removeEventListener("resize", cb);
  };
};

/** Прогрес прокрутки 0–100; -1, коли кнопку не треба показувати: на початку сторінки та над футером (там є своє посилання «Вгору») */
const getProgress = () => {
  if (window.scrollY < SHOW_AFTER) return -1;
  const footer = document.querySelector("footer");
  if (footer && footer.getBoundingClientRect().top < window.innerHeight) return -1;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  return Math.min(100, Math.round((window.scrollY / max) * 100));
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
        "group fixed right-4 bottom-4 z-30 grid size-11 place-items-center rounded-full border border-line bg-panel text-snow transition-[opacity,visibility,translate] duration-300 sm:right-6 sm:bottom-6 sm:size-12",
        visible ? "visible translate-y-0 opacity-100" : "invisible translate-y-3 opacity-0",
      )}
    >
      <svg aria-hidden="true" viewBox="0 0 48 48" className="absolute inset-0 size-full -rotate-90" fill="none" strokeWidth="1.5">
        <circle cx="24" cy="24" r="22" className="stroke-bright/15" />
        <circle
          cx="24"
          cy="24"
          r="22"
          pathLength="100"
          strokeDasharray="100"
          strokeDashoffset={100 - Math.max(progress, 0)}
          strokeLinecap="round"
          className="stroke-glow"
        />
      </svg>
      <Icon name="arrowUp" size={20} className="transition-[translate,color] duration-200 group-hover:-translate-y-0.5 group-hover:text-accent" />
    </button>
  );
}
