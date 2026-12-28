"use client";

import { useLayoutEffect } from "react";
import { Icon } from "@/components/ui/Icon";
import { applyTheme, readTheme, saveTheme } from "@/lib/theme";

/**
 * Перемикач світлої й темної теми. Стану React немає: джерело правди — data-theme на <html>,
 * а потрібну іконку й підпис показує CSS (варіант light:), тому гідратація не розходиться.
 */
export function ThemeToggle({ className, withLabel }: { className?: string; withLabel?: boolean }) {
  // У розробці Strict Mode скидає атрибути <html> — повертаємо тему до малювання
  useLayoutEffect(() => applyTheme(readTheme()), []);

  const toggle = () => {
    const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    applyTheme(next);
    saveTheme(next);
  };

  const text = withLabel ? undefined : "sr-only";
  return (
    <button type="button" onClick={toggle} className={className}>
      <span className="contents light:hidden">
        <Icon name="sun" size={20} />
        <span className={text}>Світла тема</span>
      </span>
      <span className="hidden light:contents">
        <Icon name="moon" size={20} />
        <span className={text}>Темна тема</span>
      </span>
    </button>
  );
}
