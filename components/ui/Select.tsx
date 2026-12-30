"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { cn } from "@/lib/format";
import { Icon } from "@/components/ui/Icon";

export interface SelectOption<T extends string = string> {
  value: T;
  label: string;
}

interface Props<T extends string> {
  options: readonly SelectOption<T>[];
  /** Підпис для скрінрідерів */
  label: string;
  value?: T;
  defaultValue?: T;
  onChange?: (value: T) => void;
  /** Ім'я поля у FormData */
  name?: string;
  className?: string;
  buttonClassName?: string;
}

/** Випадаючий список у стилі сайту замість нативного <select> */
export function Select<T extends string>({ options, label, value, defaultValue, onChange, name, className, buttonClassName }: Props<T>) {
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const [inner, setInner] = useState(defaultValue ?? options[0]?.value);
  const [open, setOpen] = useState(false);
  const [up, setUp] = useState(false);
  const [active, setActive] = useState(0);
  const current = value ?? inner;
  const selected = Math.max(0, options.findIndex((o) => o.value === current));

  function show() {
    const box = root.current!.getBoundingClientRect();
    const below = window.innerHeight - box.bottom;
    // Вгору, лише якщо знизу тісно, а зверху місця більше
    setUp(below < Math.min(options.length * 44 + 20, 300) && box.top > below);
    setActive(selected);
    setOpen(true);
  }

  function pick(index: number) {
    const next = options[index].value;
    setOpen(false);
    if (next === current) return;
    setInner(next);
    onChange?.(next);
  }

  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);

  useEffect(() => {
    if (open) list.current?.children[active]?.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  function onKeyDown(e: KeyboardEvent) {
    const last = options.length - 1;
    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
        e.preventDefault();
        show();
      }
      return;
    }
    if (e.key === "Tab") return setOpen(false);
    if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      return setOpen(false);
    }
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      return pick(active);
    }
    const moves: Record<string, number> = { ArrowDown: Math.min(active + 1, last), ArrowUp: Math.max(active - 1, 0), Home: 0, End: last };
    let next: number | undefined = moves[e.key];
    if (next === undefined && e.key.length === 1) {
      const found = options.findIndex((o) => o.label.toLowerCase().startsWith(e.key.toLowerCase()));
      if (found >= 0) next = found;
    }
    if (next === undefined) return;
    e.preventDefault();
    setActive(next);
  }

  return (
    <div ref={root} className={cn("relative min-w-0", className)}>
      {name && <input type="hidden" name={name} value={current} />}
      <button
        type="button"
        role="combobox"
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={id}
        aria-activedescendant={open ? `${id}-${active}` : undefined}
        onClick={(e) => {
          // Safari не фокусує кнопку при кліку
          e.currentTarget.focus();
          if (open) setOpen(false);
          else show();
        }}
        onKeyDown={onKeyDown}
        onBlur={() => setOpen(false)}
        className={cn("field flex items-center justify-between gap-3 text-left", buttonClassName)}
      >
        <span className="truncate">{options[selected]?.label}</span>
        <Icon name="chevronDown" size={16} className={cn("shrink-0 text-accent transition-transform duration-200", open && "rotate-180")} />
      </button>
      <ul
        ref={list}
        id={id}
        role="listbox"
        aria-label={label}
        // Фокус лишається на кнопці
        onMouseDown={(e) => e.preventDefault()}
        className={cn(
          "absolute right-0 z-40 max-h-75 w-max max-w-[calc(100vw-2rem)] min-w-full overflow-y-auto overscroll-contain rounded-control border border-line bg-panel p-1.5 text-base font-normal text-snow shadow-[0_18px_44px_rgb(0_0_0/0.28)] transition-[opacity,visibility,translate] duration-200",
          up ? "bottom-full mb-2" : "top-full mt-2",
          open ? "visible translate-y-0 opacity-100" : cn("invisible opacity-0", up ? "translate-y-1.5" : "-translate-y-1.5"),
        )}
      >
        {options.map((o, i) => (
          <li
            key={o.value}
            id={`${id}-${i}`}
            role="option"
            aria-selected={i === selected}
            onClick={() => pick(i)}
            onPointerMove={() => setActive(i)}
            className={cn(
              "flex min-h-11 cursor-pointer items-center justify-between gap-4 rounded-[9px] px-3 transition-colors",
              i === active && "bg-chip",
              i === selected && "text-accent",
            )}
          >
            {o.label}
            <Icon name="check" size={16} className={cn("shrink-0", i !== selected && "invisible")} />
          </li>
        ))}
      </ul>
    </div>
  );
}
