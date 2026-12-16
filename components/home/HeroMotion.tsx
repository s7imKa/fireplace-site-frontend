"use client";

import { useRef, useSyncExternalStore, type ReactNode } from "react";
import {
  MotionConfig,
  motion,
  stagger,
  useScroll,
  useTransform,
  type Variants,
} from "motion/react";

const ease = [0.22, 0.61, 0.36, 1] as const;

/** Ті самі умови, що й у класі sticky секції Hero: lg і висота від 44rem. */
const CURTAIN_QUERY = "(min-width: 1024px) and (min-height: 44rem)";
const subscribeCurtain = (cb: () => void) => {
  const mq = window.matchMedia(CURTAIN_QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const useCurtain = () =>
  useSyncExternalStore(subscribeCurtain, () => window.matchMedia(CURTAIN_QUERY).matches, () => false);

/**
 * Сцена «займання»: фон повільно наближається з темряви.
 * При скролі — ефект «шторки»: на desktop Hero закріплений (sticky), наступна світла секція
 * наїжджає на нього, а сам Hero трохи зменшується, заокруглюється й темнішає.
 * Reduced motion: трансформації вимкнені, лишається лише затемнення.
 */
export function HeroScene({ media, children }: { media: ReactNode; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  // Hero закріплений (sticky), тож його власна позиція не змінюється — рахуємо прогрес від скролу сторінки.
  // Hero стоїть на самому верху, тому 0 → верх сторінки, 1 → прокручено на висоту Hero.
  const { scrollY } = useScroll();
  const scrollYProgress = useTransform(scrollY, (y) => {
    const h = ref.current?.offsetHeight || 1;
    return Math.min(Math.max(y / h, 0), 1);
  });
  // Зменшення й заокруглення — лише коли Hero справді закріплений під шторкою (desktop)
  const curtain = useCurtain();
  const stageScale = useTransform(scrollYProgress, (p) => (curtain ? 1 - 0.08 * p : 1));
  const stageRadius = useTransform(scrollYProgress, (p) => (curtain ? Math.min(p / 0.4, 1) * 24 : 0));
  const dim = useTransform(scrollYProgress, [0, 1], [0, 0.65]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={ref}
        aria-labelledby="hero-title"
        data-header-solid-after
        className="relative isolate min-h-svh overflow-hidden bg-black text-white lg:top-0 lg:[@media(min-height:44rem)]:sticky"
      >
        <motion.div
          style={{ scale: stageScale, borderRadius: stageRadius }}
          className="relative isolate origin-top overflow-hidden bg-graphite"
        >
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

          <motion.div style={{ y: contentY, opacity: contentOpacity }}>{children}</motion.div>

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
