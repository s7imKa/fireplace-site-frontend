"use client";

import { createContext, useContext, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import {
  MotionConfig,
  motion,
  stagger,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionStyle,
  type MotionValue,
  type Variants,
} from "motion/react";
import Link from "next/link";
import { RevealCard } from "@/components/ui/ScrollReveal";
import { buttonClass } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

const ease = [0.22, 0.61, 0.36, 1] as const;

/** Умови ефекту «шторки» (паралакс Hero, дуга й підйом карток): lg і висота від 44rem. */
const CURTAIN_QUERY = "(min-width: 1024px) and (min-height: 44rem)";
const subscribeCurtain = (cb: () => void) => {
  const mq = window.matchMedia(CURTAIN_QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
export const useCurtain = () =>
  useSyncExternalStore(subscribeCurtain, () => window.matchMedia(CURTAIN_QUERY).matches, () => false);


/** Частка швидкості скролу, з якою Hero «відстає» від сторінки: рухається на 40% швидкості. */
const HERO_LAG = 0.6;

/** Прогрес шторки (0 → верх секції біля низу екрана, 1 → низ секції біля низу екрана) для карток. */
const SheetProgress = createContext<MotionValue<number> | null>(null);

/**
 * Секція-«шторка», що наїжджає на Hero. Передає картками (SheetCard) прогрес наїзду:
 * 0 → верх секції біля низу екрана, 1 → низ секції біля низу екрана ("end end").
 * Заокруглення верхніх кутів задає className.
 */
export function CurtainSheet({
  className,
  children,
  "aria-labelledby": labelledBy,
}: {
  className?: string;
  children: ReactNode;
  "aria-labelledby"?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });

  return (
    <section ref={ref} aria-labelledby={labelledBy} className={className}>
      <SheetProgress.Provider value={scrollYProgress}>{children}</SheetProgress.Provider>
    </section>
  );
}

/**
 * Картка всередині CurtainSheet, прив'язана до скролу: піднімається слідом за шторкою,
 * кожна наступна стартує нижче й доїжджає трохи пізніше — секція «збирається» на очах.
 * Без шторки або з reduced motion — звичайна поява при вході в кадр (RevealCard).
 */
export function SheetCard({
  index,
  className,
  children,
}: {
  index: number;
  className?: string;
  children: ReactNode;
}) {
  const progress = useContext(SheetProgress);
  const curtain = useCurtain();
  const reduce = useReducedMotion();
  const fallbackProgress = useTransform(() => 0);
  // Картки з'являються на екрані приблизно з середини ходу шторки, тож рух — на другій половині
  const y = useTransform(progress ?? fallbackProgress, [0.3, 0.65 + index * 0.05], [70 + index * 35, 0]);
  const animated = curtain && !reduce && !!progress;
  // Чи була картка вже в режимі шторки. Після переходу на вужчий екран (поворот планшета, зміна вікна)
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
 * Сцена «займання»: фон повільно наближається з темряви.
 * При скролі — ефект «шторки»: на desktop Hero прокручується повільніше за сторінку (паралакс),
 * наступна світла секція наїжджає на нього, а сам Hero на всю ширину темнішає.
 * Обгортка Hero + шторки має обрізати вміст (overflow-clip), щоб зсунутий Hero не виходив за її межі.
 * Reduced motion: паралакс вимкнений, лишається лише затемнення.
 */
export function HeroScene({ media, children }: { media: ReactNode; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  // Чи активна шторка (desktop)
  const curtain = useCurtain();
  const reduce = useReducedMotion();
  // Hero стоїть на самому верху, тому 0 → верх сторінки.
  // Зі шторкою 1 → низ секції-шторки дійшов до низу екрана (прокручено на її висоту),
  // разом із дугою. Без шторки 1 → прокручено на висоту Hero.
  const { scrollY } = useScroll();
  // Паралакс: сцена зсувається вниз на 60% скролу, тож на екрані рухається на 40% швидкості
  const parallaxY = useTransform(scrollY, (y) =>
    curtain && !reduce ? Math.min(y, ref.current?.offsetHeight ?? y) * HERO_LAG : 0,
  );
  const scrollYProgress = useTransform(scrollY, (y) => {
    const el = ref.current;
    const h = el?.offsetHeight || 1;
    const stickyRange = el?.parentElement ? el.parentElement.offsetHeight - h : 0;
    const range = curtain && stickyRange > 0 ? stickyRange : h;
    return Math.min(Math.max(y / range, 0), 1);
  });
  const dim = useTransform(scrollYProgress, [0, 1], [0, 0.65]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const contentFade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={ref}
        aria-labelledby="hero-title"
        data-header-solid-after
        className="relative isolate min-h-svh bg-graphite text-white"
      >
        <motion.div style={{ y: parallaxY }} className="relative isolate overflow-hidden bg-graphite">
          <div className="absolute inset-0 -z-10">
            <motion.div
              initial={{ scale: 1.14, filter: "brightness(0.35)" }}
              animate={{ scale: 1, filter: "brightness(1)" }}
              transition={{ duration: 2.4, ease }}
              className="absolute inset-0"
            >
              {media}
            </motion.div>
          </div>

          {/*
            Згасання вмісту передаємо змінною --hero-fade, а не opacity обгортки:
            напівпрозорий предок вимикає backdrop-blur скляної кнопки. Блоки Hero беруть
            opacity-(--hero-fade), кнопки — filter: opacity(), що не заважає їхньому розмиттю.
          */}
          <motion.div style={{ y: contentY, "--hero-fade": contentFade } as MotionStyle}>{children}</motion.div>

          {/* Затемнення, поки наступна секція наїжджає */}
          <motion.div aria-hidden="true" style={{ opacity: dim }} className="pointer-events-none absolute inset-0 bg-black" />
        </motion.div>
        {/*
          Чорна смуга під Hero, позаду сцени (-z-10): на старті скролу, поки паралакс ще не опустив фото,
          у заокруглених кутах шторки видно її, а не фон сторінки.
        */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-full -z-10 h-8 bg-black" />
      </section>
    </MotionConfig>
  );
}

/** Чіткий напрямок руху: знизу вгору або зліва направо, без розмиття. */
const items: Record<"up" | "left", Variants> = {
  up: {
    hidden: { opacity: 0, y: 36 },
    show: { opacity: 1, y: 0, transition: { duration: 0.75, ease } },
  },
  left: {
    hidden: { opacity: 0, x: -24 },
    show: { opacity: 1, x: 0, transition: { duration: 0.75, ease } },
  },
};

const tags = { div: motion.div, ul: motion.ul, li: motion.li, p: motion.p };

/** Контейнер, що по черзі проявляє дочірні RevealItem. */
export function Reveal({
  as = "div",
  delay = 0.15,
  step = 0.12,
  className,
  children,
}: {
  as?: "div" | "ul";
  delay?: number;
  step?: number;
  className?: string;
  children: ReactNode;
}) {
  const Tag = tags[as];
  return (
    <Tag
      initial="hidden"
      animate="show"
      variants={{ hidden: {}, show: { transition: { delayChildren: stagger(step, { startDelay: delay }) } } }}
      className={className}
    >
      {children}
    </Tag>
  );
}

export function RevealItem({
  as = "div",
  from = "up",
  className,
  children,
}: {
  as?: "div" | "li" | "p";
  from?: "up" | "left";
  className?: string;
  children: ReactNode;
}) {
  const Tag = tags[as];
  return (
    <Tag variants={items[from]} className={className}>
      {children}
    </Tag>
  );
}

const MotionLink = motion.create(Link);

/**
 * Ряд кнопок у Reveal: займає один крок черги, але сам не анімує opacity —
 * кожна кнопка проявляється сама (RevealButton). Інакше напівпрозорий предок
 * вимикає backdrop-blur скляної кнопки, і розмиття «вмикається» лише наприкінці появи.
 */
export function RevealButtons({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <motion.div variants={{ hidden: {}, show: {} }} className={className}>
      {children}
    </motion.div>
  );
}

/** Кнопка-посилання з власною появою (opacity на самому елементі не заважає його backdrop-blur). */
export function RevealButton({
  href,
  variant,
  arrow,
  className,
  children,
}: {
  href: string;
  variant?: "primary" | "outlineLight";
  arrow?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <MotionLink
      href={href}
      variants={items.up}
      className={`${buttonClass({ variant, size: "lg", className })} group [filter:opacity(var(--hero-fade,1))]`}
    >
      {children}
      {arrow && <Icon name="arrowRight" size={20} className="transition-transform duration-200 group-hover:translate-x-0.5" />}
    </MotionLink>
  );
}

/** Тонка лінія, що «прокреслюється» зліва направо. Анімується незалежно від батьківського Reveal. */
export function DrawLine({ className, delay = 0 }: { className?: string; delay?: number }) {
  return (
    <motion.span
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      animate={{ scaleX: 1 }}
      transition={{ duration: 0.9, ease, delay }}
      className={`block origin-left ${className ?? ""}`}
    />
  );
}

/** М'яка поява слова: з прозорості й трохи знизу, без маски, тож нічого не обрізається */
const word: Variants = {
  hidden: { opacity: 0, y: "0.35em" },
  show: { opacity: 1, y: "0em", transition: { duration: 1, ease } },
};

/** Заголовок, що проявляється слово за словом. Акцентне слово — помаранчеве. */
export function HeroTitle({
  id,
  className,
  words,
}: {
  id: string;
  className?: string;
  words: { text: string; accent?: boolean }[];
}) {
  return (
    <motion.h1
      id={id}
      variants={{ hidden: {}, show: { transition: { delayChildren: stagger(0.08) } } }}
      className={className}
    >
      {words.map((w, i) => (
        <span key={i}>
          <motion.span variants={word} className={`inline-block ${w.accent ? "text-accent" : ""}`}>
            {w.text}
          </motion.span>
          {i < words.length - 1 && " "}
        </span>
      ))}
    </motion.h1>
  );
}
