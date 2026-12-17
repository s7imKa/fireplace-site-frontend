"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Горизонтальна стрічка зі scroll-snap: стан країв, прогрес прокрутки
 * та перехід на один елемент уперед або назад.
 */
export function useScrollStrip<T extends HTMLElement>(gap = 16) {
  const ref = useRef<T>(null);
  const [state, setState] = useState({ start: true, end: true, progress: 0, visible: 1 });

  const update = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setState({
      start: el.scrollLeft <= 1,
      end: el.scrollLeft >= max - 1,
      progress: max > 0 ? el.scrollLeft / max : 0,
      /** Частка стрічки, видима в кадрі (0–1) — ширина повзунка смуги прогресу */
      visible: el.scrollWidth > 0 ? el.clientWidth / el.scrollWidth : 1,
    });
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, [update]);

  /** Прокрутка на ширину першого видимого елемента */
  const go = (direction: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    const items = Array.from(el.children) as HTMLElement[];
    const current = items.find((item) => item.offsetLeft + item.offsetWidth > el.scrollLeft + 1) ?? items[0];
    if (current) el.scrollBy({ left: direction * (current.offsetWidth + gap) });
  };

  return { ref, onScroll: update, go, ...state, scrollable: !(state.start && state.end) };
}
