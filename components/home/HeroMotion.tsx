"use client";

import { useEffect, useRef, type ReactNode } from "react";
import {
  MotionConfig,
  motion,
  stagger,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionStyle,
  type Variants,
} from "motion/react";
import Link from "next/link";
import { DURATION, RISE, ease, useCurtain } from "@/components/ui/ScrollReveal";
import { buttonClass } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

/** Частка швидкості скролу, з якою Hero «відстає» від сторінки: рухається на 40% швидкості. */
const HERO_LAG = 0.6;

/**
 * Сцена «займання»: фон повільно наближається з темряви.
 * При скролі — ефект «шторки»: на desktop Hero прокручується повільніше за сторінку (паралакс),
 * наступна секція наїжджає на нього, а сам Hero на всю ширину темнішає.
 * На телефоні й планшеті замість паралакса Hero прилипає (sticky), і секція накриває його: це робить сам браузер,
 * тож рух не смикається при прокрутці пальцем.
 * Обгортка Hero + шторки має обрізати вміст (overflow-clip), щоб зсунутий Hero не виходив за її межі.
 * Reduced motion: паралакс і прилипання вимкнені, лишається лише затемнення.
 */
export function HeroScene({ media, children }: { media: ReactNode; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  // Чи активна шторка (desktop)
  const curtain = useCurtain();
  const reduce = useReducedMotion();
  // Reduced motion вимикає прилипання через CSS (motion-reduce:static): на сервері ця настройка невідома
  const pinned = !curtain;
  // Hero, вищий за екран, спершу докручується до свого низу і лише тоді прилипає — інакше низ сховався б під шторкою
  useEffect(() => {
    const el = ref.current;
    if (!el || !pinned) return;
    const observer = new ResizeObserver(() => {
      el.style.top = `min(0px, calc(100svh - ${el.offsetHeight}px))`;
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      el.style.top = "";
    };
  }, [pinned]);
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
        className={`${pinned ? "sticky motion-reduce:static" : "relative"} isolate bg-night text-white`}
      >
        <motion.div data-theme="dark" style={{ y: parallaxY }} className="relative isolate overflow-hidden bg-coal">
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
      </section>
    </MotionConfig>
  );
}

/** Чіткий напрямок руху: знизу вгору або зліва направо, без розмиття. */
const items: Record<"up" | "left", Variants> = {
  up: {
    hidden: { opacity: 0, y: RISE },
    show: { opacity: 1, y: 0, transition: { duration: DURATION, ease } },
  },
  left: {
    hidden: { opacity: 0, x: -24 },
    show: { opacity: 1, x: 0, transition: { duration: DURATION, ease } },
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

/** Скляний блок-посилання в Reveal: поява і згасання при скролі — на самому елементі, тож backdrop-blur працює. */
export function RevealLink({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  return (
    <MotionLink href={href} variants={items.up} className={`${className ?? ""} [filter:opacity(var(--hero-fade,1))]`}>
      {children}
    </MotionLink>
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
  variant?: "light" | "outline";
  arrow?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <MotionLink
      href={href}
      variants={items.up}
      className={`${buttonClass({ variant, className })} group [filter:opacity(var(--hero-fade,1))]`}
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

/** Заголовок у два рівні: велике перше слово, під ним рядок, що проявляється слово за словом. */
export function HeroTitle({
  id,
  lead,
  words,
}: {
  id: string;
  lead: string;
  words: string[];
}) {
  return (
    <motion.h1
      id={id}
      variants={{ hidden: {}, show: { transition: { delayChildren: stagger(0.08) } } }}
      className="font-extralight tracking-[-0.01em]"
    >
      <motion.span
        variants={word}
        className="-ml-[0.05em] block text-[length:clamp(3.5rem,min(7.2vw,13vh),7.25rem)] leading-none tracking-[-0.045em]"
      >
        {lead}
      </motion.span>{" "}
      {/* before: м’яка тінь під рядком — приглушує світлу смугу подіуму на фото */}
      <span className="relative mt-3 block w-fit text-[length:clamp(1.625rem,min(2.5vw,4.6vh),2.5rem)] leading-tight before:absolute before:-inset-x-[12%] before:-inset-y-[90%] before:-z-10 before:bg-[radial-gradient(closest-side,rgb(12_8_6/0.8),rgb(12_8_6/0.55)_50%,transparent)] max-sm:before:hidden">
        {words.map((w, i) => (
          <span key={i}>
            <motion.span variants={word} className="inline-block">
              {w}
            </motion.span>
            {i < words.length - 1 && " "}
          </span>
        ))}
      </span>
    </motion.h1>
  );
}
