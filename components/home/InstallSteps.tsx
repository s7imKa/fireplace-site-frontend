"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/format";

const steps = [
  { title: "Консультація", text: "Підбір моделі, 15 хв телефоном" },
  { title: "Виїзд і замір", text: "Безкоштовно, в зручний день" },
  { title: "Монтаж", text: "Від 1 дня, з прибиранням" },
  { title: "Перший розпал", text: "Разом із вами + інструктаж" },
];

/** Пауза між сусідніми кроками, с */
const STEP = 0.9;

/** Кроки монтажу: коли блок з’являється на екрані, лінія над кожним кроком один раз по черзі «загоряється». */
export function InstallSteps() {
  const list = useRef<HTMLOListElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = list.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setStarted(true);
        observer.disconnect();
      },
      { threshold: 0.6 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <ol ref={list} className="mt-7 grid gap-x-4.5 min-[380px]:grid-cols-2 sm:gap-x-7.5">
      {steps.map((s, i) => (
        <li key={s.title} className="relative border-t border-cream-line pt-4.5 pb-5">
          <span
            aria-hidden="true"
            className={cn("absolute inset-x-0 -top-px h-px origin-left scale-x-0 bg-accent-deep", started && "animate-step-line-x")}
            style={{ animationDelay: `${i * STEP}s` }}
          />
          <h3 className="text-lg">{s.title}</h3>
          <p className="mt-1 text-[15px] leading-normal text-ink-soft">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}
