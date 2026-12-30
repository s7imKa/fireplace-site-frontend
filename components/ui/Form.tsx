"use client";

import { useState, type ComponentProps } from "react";
import { cn } from "@/lib/format";

type Field = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;

function message(el: Field) {
  const v = el.validity;
  if (v.badInput) return "Введіть число.";
  if (v.valueMissing) return "Заповніть це поле.";
  if (v.tooShort) return `Щонайменше ${el.getAttribute("minlength")} символів.`;
  if (v.rangeUnderflow) return `Значення не менше ${el.getAttribute("min")}.`;
  if (v.stepMismatch) return "Забагато знаків після коми.";
  return el.dataset.error ?? "Перевірте значення.";
}

/**
 * <form> з перевіркою полів у стилі сайту замість спливаючих підказок браузера.
 * Правила задаються звичними атрибутами (required, min, pattern…); текст для pattern — data-error.
 */
export function Form({ className, onSubmit, onInput, children, ...rest }: ComponentProps<"form">) {
  const [error, setError] = useState<{ text: string; top: number; left: number }>();

  return (
    <form
      {...rest}
      noValidate
      className={cn("relative", className)}
      onInput={(e) => {
        setError(undefined);
        (e.target as Element).removeAttribute("aria-invalid");
        onInput?.(e);
      }}
      onSubmit={(e) => {
        const form = e.currentTarget;
        const field = Array.from(form.elements).find((el): el is Field => "validity" in el && !(el as Field).validity.valid);
        if (!field) {
          setError(undefined);
          onSubmit?.(e);
          return;
        }
        e.preventDefault();
        field.focus({ preventScroll: true });
        field.scrollIntoView({ block: "center", behavior: "smooth" });
        field.setAttribute("aria-invalid", "true");
        const box = form.getBoundingClientRect();
        const at = field.getBoundingClientRect();
        setError({ text: message(field), top: at.bottom - box.top + 8, left: at.left - box.left });
      }}
    >
      {children}
      {error && (
        <p
          role="alert"
          style={{ top: error.top, left: error.left }}
          className="pointer-events-none absolute z-20 max-w-full rounded-control border border-error/45 bg-panel px-3.5 py-2 text-sm font-normal text-error shadow-lg before:absolute before:-top-[5px] before:left-5 before:size-2 before:rotate-45 before:border-t before:border-l before:border-error/45 before:bg-panel"
        >
          {error.text}
        </p>
      )}
    </form>
  );
}
