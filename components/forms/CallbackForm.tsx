"use client";

import { useId, useRef, useState } from "react";
import { ApiError, apiFetch } from "@/lib/api";
import { Button } from "@/components/ui/Button";
import { Form } from "@/components/ui/Form";

type CallbackRequest = { id: string; name: string; phone: string; createdAt: string };

/**
 * Форма «Передзвоніть мені».
 * Надсилає лише ті поля, які підтримує API: POST /callback-requests { name, phone }.
 */
export function CallbackForm({
  submitLabel = "Передзвоніть мені",
  successText = "Дякуємо! Ми вам передзвонимо.",
  fixedName,
}: {
  submitLabel?: string;
  successText?: string;
  /** Якщо задано, поле «Ім’я» не показується, а це значення надсилається замість нього */
  fixedName?: string;
}) {
  const id = useId();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("+380");
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [errors, setErrors] = useState<string[]>([]);
  const sendingRef = useRef(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sendingRef.current) return;
    sendingRef.current = true;
    setStatus("sending");
    setErrors([]);
    try {
      await apiFetch<CallbackRequest>("/callback-requests", {
        method: "POST",
        body: JSON.stringify({ name: (fixedName ?? name).trim().slice(0, 100), phone: phone.trim() }),
      });
      setStatus("done");
    } catch (err) {
      const message = err instanceof ApiError ? (err.body as { message?: unknown })?.message : null;
      setErrors(Array.isArray(message) ? message : ["Не вдалося надіслати заявку. Спробуйте пізніше."]);
      setStatus("idle");
    } finally {
      sendingRef.current = false;
    }
  }

  if (status === "done") {
    return (
      <div role="status" className="warm-panel rounded-control p-5.5">
        <p className="text-lg font-semibold">{successText}</p>
        <p>Менеджер зв’яжеться з вами найближчим часом.</p>
      </div>
    );
  }

  const label = "grid gap-[7px] text-[15px] font-medium";

  return (
    <Form onSubmit={onSubmit} className="flex w-full flex-col gap-4">
      {fixedName === undefined && (
        <label className={label} htmlFor={`${id}-name`}>
          Ім’я
          <input
            id={`${id}-name`}
            className="field"
            placeholder="Іван"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            maxLength={100}
          />
        </label>
      )}
        <label className={label} htmlFor={`${id}-phone`}>
          Телефон
          <input
            id={`${id}-phone`}
            className="field"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+380XXXXXXXXX"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
            pattern="\+380\d{9}"
            data-error="Формат: +380XXXXXXXXX"
          />
        </label>
      {errors.length > 0 && (
        <ul role="alert" className="text-[15px] text-error">
          {errors.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
      )}
      <Button type="submit" loading={status === "sending"}>
        {status === "sending" ? "Надсилаємо..." : submitLabel}
      </Button>
    </Form>
  );
}
