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

/** Кроки монтажу: коли блок з’являється на екрані, один раз по черзі коротко підсвічуються помаранчевим. */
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
    <ol ref={list} className="container-x grid py-8 lg:grid-cols-4 lg:gap-x-4">
      {steps.map((s, i) => (
        <li key={s.title} className="group flex gap-4 lg:block">
          <div className="flex flex-col items-center gap-2 lg:flex-row lg:gap-4">
            <span
              className={cn(
                "grid size-9 shrink-0 place-items-center rounded-full border border-accent/50 font-display text-[13px] font-semibold text-accent tabular-nums",
                started && "animate-step-dot",
              )}
              style={{ animationDelay: `${i * STEP}s` }}
            >
              0{i + 1}
            </span>
            <span aria-hidden="true" className="relative w-px flex-1 bg-white/15 group-last:hidden lg:h-px lg:w-auto">
              <span
                className={cn(
                  "absolute inset-0 origin-top scale-y-0 bg-accent lg:origin-left lg:scale-x-0 lg:scale-y-100",
                  started && "animate-step-line-y lg:animate-step-line-x",
                )}
                style={{ animationDelay: `${i * STEP + 0.5}s` }}
              />
            </span>
          </div>
          <div className="pb-6 group-last:pb-0 lg:mt-4 lg:pr-4 lg:pb-0">
            <h3 className="font-display text-[15px] leading-5 font-semibold">{s.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-text-secondary-dark">{s.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
