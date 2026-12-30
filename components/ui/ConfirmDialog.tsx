"use client";

import { useEffect, useId, useRef } from "react";
import { Button } from "./Button";
import { Icon } from "./Icon";

/** Підтвердження незворотної дії у стилі сайту замість window.confirm */
export function ConfirmDialog({
  open,
  title,
  text,
  confirmLabel = "Видалити",
  onConfirm,
  onClose,
}: {
  open: boolean;
  title: string;
  text: string;
  confirmLabel?: string;
  onConfirm: () => void;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const id = useId();

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);

  return (
    <dialog
      ref={dialog}
      aria-labelledby={`${id}-title`}
      aria-describedby={`${id}-text`}
      onClose={onClose}
      // Клік по затемненню поза вікном закриває його
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="m-auto w-[calc(100%-32px)] max-w-105 rounded-card border border-line bg-panel p-0 text-snow backdrop:bg-scrim backdrop:backdrop-blur-sm"
    >
      <div className="p-7 text-center">
        <span className="mx-auto grid size-14 place-items-center rounded-full bg-error/12 text-error">
          <Icon name="trash" size={24} />
        </span>
        <h2 id={`${id}-title`} className="mt-5 text-2xl font-light">
          {title}
        </h2>
        <p id={`${id}-text`} className="mt-2 text-muted">
          {text}
        </p>
        <div className="mt-7 grid grid-cols-2 gap-3">
          {/* Першою у фокусі безпечна дія */}
          <Button type="button" variant="outline" onClick={onClose} className="px-3!">
            Скасувати
          </Button>
          <Button type="button" onClick={onConfirm} className="bg-error! px-3! text-night!">
            {confirmLabel}
          </Button>
        </div>
      </div>
    </dialog>
  );
}
