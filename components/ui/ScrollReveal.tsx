"use client";

import { createContext, useContext, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { MotionConfig, motion, stagger, useScroll, useTransform, type MotionValue } from "motion/react";

/**
 * Єдина система руху сайту. Усе рухається знизу вгору, з однією кривою й тривалістю:
 *  - заголовок секції поза панеллю — RevealHeading (або InViewGroup + RevealMask): один раз виринає з-під маски;
 *  - окремі картки в сітці — RiseList + RiseCard: «збираються» разом зі скролом, кожна наступна трохи пізніше;
 *  - суцільна панель або стрічка — RiseBlock: піднімається цілою разом зі скролом, вміст окремо не анімується;
 *  - велике фото — ParallaxPhoto: постійно трохи зсувається у своїй рамці;
 *  - перший екран — HeroScene (components/home/HeroMotion).
 */
export const ease = [0.22, 0.61, 0.36, 1] as const;
export const DURATION = 0.8;
/** Висота підйому, px */
export const RISE = 40;

function useMedia(query: string) {
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia(query);
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

/** Умови ефекту «шторки» (паралакс Hero, підйом карток): lg і висота від 44rem. */
export const useCurtain = () => useMedia("(min-width: 1024px) and (min-height: 44rem)");
const useReduced = () => useMedia("(prefers-reduced-motion: reduce)");

/**
 * Група, що один раз проявляє дочірні елементи по черзі, коли входить у кадр.
 * Дочірні: RevealMask (заголовок з-під маски), RevealCard (картка), RevealText (короткий підйом).
 */
export function InViewGroup({
  as = "div",
  step = 0.1,
  delay = 0,
  amount = 0.3,
  className,
  children,
}: {
  as?: "div" | "ul";
  step?: number;
  delay?: number;
  amount?: number;
  className?: string;
  children: ReactNode;
}) {
  const Tag = as === "ul" ? motion.ul : motion.div;
  return (
    <MotionConfig reducedMotion="user">
      <Tag
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount }}
        variants={{ hidden: {}, show: { transition: { delayChildren: stagger(step, { startDelay: delay }) } } }}
        className={className}
      >
        {children}
      </Tag>
    </MotionConfig>
  );
}

/** Блок, що виринає знизу з-під маски (для заголовків секцій). */
export function RevealMask({ className, children }: { className?: string; children: ReactNode }) {
  return (
    // pb-1/-mb-1: місце для нижніх виносних елементів літер, які маска інакше обрізала б
    <div className={`-mb-1 overflow-hidden pb-1 ${className ?? ""}`}>
      <motion.div
        variants={{
          hidden: { y: "105%", opacity: 0 },
          show: { y: "0%", opacity: 1, transition: { duration: DURATION, ease } },
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/** Картка у групі: піднімається цілою. Reduced motion: лише плавна поява. */
export function RevealCard({
  className,
  initial,
  children,
}: {
  className?: string;
  /** false — без анімації появи: картка одразу в стані батьківської групи (потрібно після перемонтування) */
  initial?: false;
  children: ReactNode;
}) {
  return (
    <motion.li
      initial={initial}
      variants={{
        hidden: { opacity: 0, y: RISE },
        show: { opacity: 1, y: 0, transition: { duration: DURATION, ease } },
      }}
      className={className}
    >
      {children}
    </motion.li>
  );
}

/** Короткий підйом невеликого елемента (посилання, підпис). */
export function RevealText({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 14 },
        show: { opacity: 1, y: 0, transition: { duration: DURATION, ease } },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Заголовок секції без сусідів у рядку. Із дією чи поясненням праворуч — InViewGroup + RevealMask + RevealText. */
export function RevealHeading({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <InViewGroup className={className}>
      <RevealMask>{children}</RevealMask>
    </InViewGroup>
  );
}

/** Картка довгого списку: проявляється сама, коли доходить до екрана. delay — зсув у межах ряду. */
export function InViewCard({
  delay = 0,
  className,
  children,
}: {
  delay?: number;
  className?: string;
  children: ReactNode;
}) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.li
        initial={{ opacity: 0, y: RISE }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: DURATION, ease, delay }}
        className={className}
      >
        {children}
      </motion.li>
    </MotionConfig>
  );
}

/** Прогрес появи списку карток: 0 → верх біля низу екрана, 1 → низ біля низу екрана. */
const ListProgress = createContext<MotionValue<number> | null>(null);

/**
 * Список карток, що «збирається» під час прокрутки: кожна наступна картка (RiseCard) стартує нижче
 * й доїжджає трохи пізніше. На мобільних або з reduced motion — звичайна поява при вході в кадр.
 */
export function RiseList({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });

  return (
    <div ref={ref}>
      <ListProgress.Provider value={scrollYProgress}>
        <InViewGroup as="ul" amount={0.1} className={className}>
          {children}
        </InViewGroup>
      </ListProgress.Provider>
    </div>
  );
}

export function RiseCard({ index, className, children }: { index: number; className?: string; children: ReactNode }) {
  const progress = useContext(ListProgress);
  const curtain = useCurtain();
  const reduce = useReduced();
  const fallbackProgress = useTransform(() => 0);
  // Не більше 1: інакше остання картка довгого списку не доїхала б до свого місця
  const end = Math.min(0.7 + index * 0.08, 1);
  const y = useTransform(progress ?? fallbackProgress, [0, end], [70 + index * 35, 0]);
  const animated = curtain && !reduce && !!progress;
  // Чи була картка вже в режимі прокрутки. Після переходу на вужчий екран (поворот планшета, зміна вікна)
  // RevealCard монтується заново, а батьківська InViewGroup (once) вже відіграла появу —
  // без initial={false} картка лишилася б у стані hidden (opacity 0)
  const [wasAnimated, setWasAnimated] = useState(false);
  if (animated && !wasAnimated) setWasAnimated(true);
  if (!animated)
    return (
      <RevealCard className={className} initial={wasAnimated ? false : undefined}>
        {children}
      </RevealCard>
    );
  return (
    <motion.li style={{ y }} className={className}>
      {children}
    </motion.li>
  );
}

/**
 * Панель, що піднімається разом зі скролом, доки її верх не дійде до 60% висоти екрана.
 * Рахуємо від верху, а не від низу: висота панелі може змінюватися (FAQ, вкладки, форма), і вона не має стрибати.
 * id для якорів став на зовнішній секції, а не тут: зсув збив би позицію прокрутки.
 */
export function RiseBlock({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const curtain = useCurtain();
  const reduce = useReduced();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.6"] });
  const far = useTransform(scrollYProgress, [0, 1], [90, 0]);
  const near = useTransform(scrollYProgress, [0, 1], [RISE, 0]);
  return (
    <div ref={ref}>
      <motion.div style={{ y: reduce ? 0 : curtain ? far : near }} className={className}>
        {children}
      </motion.div>
    </div>
  );
}

/** Рамка для великого фото (Image fill): фото вище за рамку й зсувається в ній, поки блок проходить екран. */
export function ParallaxPhoto({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReduced();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  // Шар заввишки 116% рамки, запас 8% рамки з кожного боку — це 6,9% шару
  const y = useTransform(scrollYProgress, [0, 1], ["-6.5%", "6.5%"]);
  return (
    <div ref={ref} className={`absolute inset-0 overflow-hidden ${className ?? ""}`}>
      <motion.div style={{ y: reduce ? 0 : y }} className="absolute inset-x-0 -inset-y-[8%]">
        {children}
      </motion.div>
    </div>
  );
}
