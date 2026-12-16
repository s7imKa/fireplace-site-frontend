"use client";

import { reviews } from "@/lib/data/content";
import { site } from "@/lib/site";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/Primitives";
import { cn } from "@/lib/format";
import { useScrollStrip } from "@/components/ui/useScrollStrip";

// Бекенд поки не приймає відгуки, тому надсилаємо їх листом
const reviewHref = `mailto:${site.email}?subject=${encodeURIComponent("Відгук про FireHome")}&body=${encodeURIComponent(
  "Ваше ім’я:\nЩо замовляли:\nОцінка (1–5):\nВаш відгук:\n",
)}`;

/**
 * Відгуки з `reviews` у горизонтальній стрічці: свайп, стрілки, клавіатура.
 * Якщо відгуків ще немає — стан-запрошення.
 */
export function Reviews() {
  const { ref: track, onScroll, go, start, end, scrollable } = useScrollStrip<HTMLUListElement>();

  return (
    <section aria-labelledby="reviews-title" className="section-y bg-white">
      <div className="container-x">
        <div className="mb-9 flex flex-col items-start gap-6 sm:flex-row sm:items-end sm:justify-between lg:mb-12">
          <SectionHeading eyebrow="Відгуки клієнтів" title="Що кажуть про FireHome" id="reviews-title" />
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
            <ButtonLink href={reviewHref}>Залишити відгук</ButtonLink>
          </div>
        </div>

        {reviews.length > 0 ? (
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
                {r.rating && (
                  <div className="flex gap-0.5 text-accent" role="img" aria-label={`Оцінка ${r.rating} з 5`}>
                    {Array.from({ length: 5 }, (_, i) => (
                      <Icon key={i} name="star" size={18} fill="currentColor" className={cn(i >= r.rating! && "text-warm-beige")} />
                    ))}
                  </div>
                )}
                <p className="mt-4 mb-6 text-[15px] leading-relaxed">{r.text}</p>
                <div className="mt-auto flex items-center gap-3 border-t border-border pt-4">
                  <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-full bg-warm-beige font-display font-semibold">
                    {r.name.charAt(0)}
                  </span>
                  <span>
                    <span className="block font-display text-[15px] font-semibold">{r.name}</span>
                    {r.date && (
                      <time dateTime={r.date} className="block text-xs text-text-secondary">
                        {new Date(r.date).toLocaleDateString("uk-UA")}
                      </time>
                    )}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="card-pad-lg rounded-lg bg-warm-bg">
            <Icon name="quote" size={28} className="text-accent" />
            <p className="mt-4 max-w-md font-display text-lg leading-snug font-semibold sm:text-xl">
              Купували у нас або замовляли монтаж? Поділіться враженнями — ваш досвід допоможе іншим зробити вибір.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
