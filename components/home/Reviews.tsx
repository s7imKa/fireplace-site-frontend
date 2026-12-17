"use client";

import { useEffect, useRef, useState } from "react";
import type { Review } from "@/lib/data/content";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/Primitives";
import { ReviewForm } from "@/components/forms/ReviewForm";
import { cn, plural } from "@/lib/format";
import { useScrollStrip } from "@/components/ui/useScrollStrip";

/**
 * Відгуки в горизонтальній стрічці: свайп, стрілки, клавіатура, смуга прогресу.
 * «Залишити відгук» відкриває форму у вікні. Якщо відгуків ще немає — стан-запрошення.
 */
export function Reviews({ reviews }: { reviews: Review[] }) {
  const { ref: track, onScroll, go, start, end, scrollable, progress, visible } = useScrollStrip<HTMLUListElement>();
  const [formOpen, setFormOpen] = useState(false);
  // Підсумок рахуємо з тих самих відгуків, що показані на сторінці, — без цифр, вписаних вручну
  const rated = reviews.filter((r) => r.rating);
  const average = rated.length > 0 ? rated.reduce((sum, r) => sum + r.rating!, 0) / rated.length : null;

  return (
    <section aria-labelledby="reviews-title" className="section-y bg-white">
      <div className="container-x">
        <div className="mb-9 flex flex-col items-start gap-6 sm:flex-row sm:items-end sm:justify-between lg:mb-12">
          <div>
            <SectionHeading eyebrow="Відгуки клієнтів" title="Що кажуть про FireHome" id="reviews-title" />
            {average !== null && (
              <div className="mt-5 flex items-center gap-4">
                {/* Для зчитувачів оцінку озвучують зірки поруч */}
                <p aria-hidden="true" className="font-display text-4xl leading-none font-bold tabular-nums">
                  {average.toLocaleString("uk-UA", { minimumFractionDigits: 1, maximumFractionDigits: 1 })}
                </p>
                <div>
                  <AverageStars average={average} />
                  <p className="mt-1 text-sm text-text-secondary">
                    {reviews.length} {plural(reviews.length, ["відгук", "відгуки", "відгуків"])}
                  </p>
                </div>
              </div>
            )}
          </div>
          <div className="flex shrink-0 items-center gap-3">
            {scrollable && (
              <>
                <Button variant="outline" size="icon" aria-label="Попередні відгуки" disabled={start} onClick={() => go(-1)}>
                  <Icon name="arrowLeft" size={20} />
                </Button>
                <Button variant="outline" size="icon" aria-label="Наступні відгуки" disabled={end} onClick={() => go(1)}>
                  <Icon name="arrowRight" size={20} />
                </Button>
              </>
            )}
            {/* Другорядна дія: помаранчевий лишаємо для кроків до замовлення */}
            <Button variant="outline" aria-haspopup="dialog" onClick={() => setFormOpen(true)}>
              Залишити відгук
            </Button>
          </div>
        </div>

        {reviews.length > 0 ? (
          <>
            <ul
              ref={track}
              onScroll={onScroll}
              tabIndex={0}
              aria-label="Відгуки клієнтів"
              className="no-scrollbar relative flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth motion-reduce:scroll-auto"
            >
              {reviews.map((r, idx) => (
                <li
                  key={idx}
                  className="card-pad-md flex shrink-0 basis-[85%] snap-start flex-col rounded-lg border border-border bg-warm-bg sm:basis-[calc((100%-1rem)/2)] lg:basis-[calc((100%-2rem)/3)]"
                >
                  <Stars rating={r.rating} />
                  <ClampedText text={r.text} className="mt-4 mb-6 text-[15px] leading-relaxed" clamp="line-clamp-5" />
                  <Author review={r} />
                </li>
              ))}
            </ul>

            {/* Позиція стрічки: показує, скільки відгуків ще попереду */}
            {scrollable && (
              <div aria-hidden className="relative mt-8 h-0.5 overflow-hidden rounded-full bg-border lg:mt-10">
                <span
                  className="absolute inset-y-0 rounded-full bg-accent"
                  style={{ width: `${visible * 100}%`, left: `${progress * (1 - visible) * 100}%` }}
                />
              </div>
            )}
          </>
        ) : (
          <div className="card-pad-lg rounded-lg bg-warm-bg">
            <Icon name="quote" size={28} className="text-accent" />
            <p className="mt-4 max-w-md font-display text-lg leading-snug font-semibold sm:text-xl">
              Купували у нас або замовляли монтаж? Поділіться враженнями — ваш досвід допоможе іншим зробити вибір.
            </p>
          </div>
        )}
      </div>

      <ReviewDialog open={formOpen} onClose={() => setFormOpen(false)} />
    </section>
  );
}

/** Вікно з формою відгуку. Форма монтується лише у відкритому вікні, тож кожне відкриття — чиста форма. */
function ReviewDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (open && !el.open) {
      el.showModal();
      document.documentElement.style.overflow = "hidden";
    }
    if (!open && el.open) el.close();
  }, [open]);

  return (
    <dialog
      ref={dialog}
      aria-labelledby="review-dialog-title"
      onClose={() => {
        document.documentElement.style.overflow = "";
        onClose();
      }}
      // Клік по затемненню поза вікном закриває його
      onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
      className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-lg bg-white p-0 text-text-primary shadow-lift backdrop:bg-graphite/70"
    >
      <div className="card-pad-md">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <h2 id="review-dialog-title" className="font-display text-xl font-semibold">
              Залишити відгук
            </h2>
            <p className="mt-1 text-sm text-text-secondary">Розкажіть, що купували або замовляли і як усе пройшло.</p>
          </div>
          <Button variant="outline" size="icon" aria-label="Закрити" onClick={() => dialog.current?.close()}>
            <Icon name="close" size={20} />
          </Button>
        </div>
        {open && <ReviewForm />}
      </div>
    </dialog>
  );
}

function Stars({ rating, className }: { rating?: number; className?: string }) {
  if (!rating) return null;
  return (
    <div className={cn("flex gap-0.5 text-accent", className)} role="img" aria-label={`Оцінка ${rating} з 5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Icon key={i} name="star" size={18} fill="currentColor" className={cn(i >= rating && "text-warm-beige")} />
      ))}
    </div>
  );
}

/** Зірки середньої оцінки: заповнення точне (4,7 — остання зірка заповнена на 70%), без округлення вгору. */
function AverageStars({ average }: { average: number }) {
  const row = (className: string) => (
    <span className={cn("flex gap-0.5", className)}>
      {Array.from({ length: 5 }, (_, i) => (
        <Icon key={i} name="star" size={18} fill="currentColor" className="shrink-0" />
      ))}
    </span>
  );
  return (
    <div
      className="relative w-fit"
      role="img"
      aria-label={`Середня оцінка ${average.toLocaleString("uk-UA", { maximumFractionDigits: 1 })} з 5`}
    >
      {row("text-warm-beige")}
      <span className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${(average / 5) * 100}%` }}>
        {row("text-accent")}
      </span>
    </div>
  );
}

function Author({ review }: { review: Review }) {
  return (
    <div className="mt-auto flex items-center gap-3 border-t border-border pt-4">
      <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-full bg-warm-beige font-display font-semibold">
        {review.name.charAt(0)}
      </span>
      <span>
        <span className="block font-display text-[15px] font-semibold">{review.name}</span>
        {review.date && (
          <time dateTime={review.date} className="block text-xs text-text-secondary">
            {new Date(review.date).toLocaleDateString("uk-UA")}
          </time>
        )}
      </span>
    </div>
  );
}

/**
 * Текст, обрізаний до кількох рядків. Кнопка «Читати повністю» з’являється,
 * лише якщо текст справді не вмістився.
 */
function ClampedText({ text, className, clamp }: { text: string; className?: string; clamp: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [overflows, setOverflows] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || expanded) return;
    const check = () => setOverflows(el.scrollHeight > el.clientHeight + 1);
    const observer = new ResizeObserver(check);
    observer.observe(el);
    return () => observer.disconnect();
  }, [expanded]);

  return (
    <div className={className}>
      <p ref={ref} className={cn(!expanded && clamp)}>
        {text}
      </p>
      {(overflows || expanded) && (
        <button
          type="button"
          aria-expanded={expanded}
          onClick={() => setExpanded((v) => !v)}
          className="mt-2 text-sm font-semibold text-text-primary underline decoration-text-primary/30 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
        >
          {expanded ? "Згорнути" : "Читати повністю"}
        </button>
      )}
    </div>
  );
}
