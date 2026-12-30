"use client";

import { useId, useRef, useState } from "react";
import { ApiError, apiFetch } from "@/lib/api";
import { cn } from "@/lib/format";
import { Button } from "@/components/ui/Button";
import { Form } from "@/components/ui/Form";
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
      <div role="status" className="warm-panel rounded-control p-5.5">
        <p className="text-lg font-semibold">Дякуємо за відгук!</p>
        <p>Він з’явиться на сайті після перевірки.</p>
      </div>
    );
  }

  const label = "grid gap-[7px] text-[15px] font-medium";
  const shown = hover || rating;

  return (
    <Form onSubmit={onSubmit} className="flex w-full flex-col gap-4">
      <fieldset>
        <legend className="mb-1.5 text-[15px] font-medium">Оцінка</legend>
        <div className="flex items-center gap-3">
          <div className="flex" onMouseLeave={() => setHover(0)}>
            {ratingLabels.map((title, i) => {
              const value = i + 1;
              return (
                <label
                  key={value}
                  onMouseEnter={() => setHover(value)}
                  className="grid size-11 cursor-pointer place-items-center rounded-md has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent"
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
                    className={cn("transition-colors", value <= shown ? "text-glow" : "text-snow/25")}
                  />
                </label>
              );
            })}
          </div>
          <span aria-hidden="true" className="text-sm text-muted">
            {shown ? ratingLabels[shown - 1] : ""}
          </span>
        </div>
      </fieldset>

      <label className={label} htmlFor={`${id}-name`}>
        Ім’я
        <input
          id={`${id}-name`}
          className="field"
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
          className="field h-auto min-h-30 resize-y py-3"
          placeholder="Що купували або замовляли, як усе пройшло"
          value={text}
          onChange={(e) => setText(e.target.value)}
          required
          minLength={10}
          maxLength={1000}
        />
        <span className="justify-self-end text-sm font-normal text-muted tabular-nums">{text.length} / 1000</span>
      </label>

      {errors.length > 0 && (
        <ul role="alert" className="text-sm text-error">
          {errors.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
      )}

      <Button type="submit" loading={status === "sending"}>
        {status === "sending" ? "Надсилаємо..." : "Надіслати відгук"}
      </Button>
      <p className="text-sm leading-[1.45] text-muted">Відгук з’явиться на сайті після перевірки модератором.</p>
    </Form>
  );
}
