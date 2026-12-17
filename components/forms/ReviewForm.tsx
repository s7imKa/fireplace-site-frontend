"use client";

import { useId, useRef, useState } from "react";
import { ApiError, apiFetch } from "@/lib/api";
import { cn } from "@/lib/format";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

const ratingLabels = ["Погано", "Так собі", "Нормально", "Добре", "Чудово"];

/**
 * Форма відгуку: POST /reviews { name, rating, text }.
 * Відгук потрапляє на модерацію і з'являється на сайті лише після схвалення.
 * TODO: бекенд (окремий проєкт) ще не має /reviews — доки endpoint не з'явиться, надсилання показує помилку.
 */
export function ReviewForm() {
  const id = useId();
  const [name, setName] = useState("");
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [text, setText] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [errors, setErrors] = useState<string[]>([]);
  const sendingRef = useRef(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sendingRef.current) return;
    if (rating === 0) {
      setErrors(["Оберіть оцінку від 1 до 5."]);
      return;
    }
    sendingRef.current = true;
    setStatus("sending");
    setErrors([]);
    try {
      await apiFetch("/reviews", {
        method: "POST",
        body: JSON.stringify({ name: name.trim(), rating, text: text.trim() }),
      });
      setStatus("done");
    } catch (err) {
      const message = err instanceof ApiError ? (err.body as { message?: unknown })?.message : null;
      setErrors(
        err instanceof ApiError && err.status === 429
          ? ["Забагато спроб. Спробуйте за хвилину."]
          : Array.isArray(message)
            ? message
            : ["Не вдалося надіслати відгук. Спробуйте пізніше."],
      );
      setStatus("idle");
    } finally {
      sendingRef.current = false;
    }
  }

  if (status === "done") {
    return (
      <div role="status" className="flex items-start gap-4 rounded-lg bg-warm-bg p-5">
        <span className="grid size-11 shrink-0 place-items-center rounded-md bg-accent text-white">
          <Icon name="check" size={20} strokeWidth={2.2} />
        </span>
        <div>
          <p className="font-display text-lg font-semibold text-success">Дякуємо за відгук!</p>
          <p className="mt-1 text-sm text-text-secondary">Він з’явиться на сайті після перевірки.</p>
        </div>
      </div>
    );
  }

  const label = "flex flex-col gap-1.5 text-sm font-medium text-text-primary";
  const input =
    "w-full rounded-md border border-input-border bg-white px-4 text-base font-normal text-text-primary transition-colors outline-none placeholder:text-text-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-graphite";
  const shown = hover || rating;

  return (
    <form onSubmit={onSubmit} className="flex w-full flex-col gap-4">
      <fieldset>
        <legend className="mb-1.5 text-sm font-medium text-text-primary">Оцінка</legend>
        <div className="flex items-center gap-3">
          <div className="flex" onMouseLeave={() => setHover(0)}>
            {ratingLabels.map((title, i) => {
              const value = i + 1;
              return (
                <label
                  key={value}
                  onMouseEnter={() => setHover(value)}
                  className="grid size-11 cursor-pointer place-items-center rounded-md has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-graphite"
                >
                  <input
                    type="radio"
                    name={`${id}-rating`}
                    value={value}
                    checked={rating === value}
                    onChange={() => setRating(value)}
                    className="sr-only"
                    aria-label={`${value} з 5 — ${title}`}
                  />
                  <Icon
                    name="star"
                    size={28}
                    fill="currentColor"
                    className={cn("transition-colors", value <= shown ? "text-accent" : "text-warm-beige")}
                  />
                </label>
              );
            })}
          </div>
          <span aria-hidden="true" className="text-sm text-text-secondary">
            {shown ? ratingLabels[shown - 1] : ""}
          </span>
        </div>
      </fieldset>

      <label className={label} htmlFor={`${id}-name`}>
        Ім’я
        <input
          id={`${id}-name`}
          className={cn(input, "h-12")}
          placeholder="Як вас підписати"
          autoComplete="given-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          maxLength={100}
        />
      </label>

      <label className={label} htmlFor={`${id}-text`}>
        Відгук
        <textarea
          id={`${id}-text`}
          className={cn(input, "min-h-32 resize-y py-3 leading-relaxed")}
          placeholder="Що купували або замовляли, як усе пройшло"
          value={text}
          onChange={(e) => setText(e.target.value)}
          required
          minLength={10}
          maxLength={1000}
        />
        <span className="self-end text-xs font-normal text-text-secondary tabular-nums">{text.length} / 1000</span>
      </label>

      {errors.length > 0 && (
        <ul role="alert" className="text-sm text-error">
          {errors.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
      )}

      <Button type="submit" size="lg" loading={status === "sending"}>
        {status === "sending" ? "Надсилаємо..." : "Надіслати відгук"}
      </Button>
      <p className="text-xs leading-relaxed text-text-secondary">Відгук з’явиться на сайті після перевірки модератором.</p>
    </form>
  );
}
