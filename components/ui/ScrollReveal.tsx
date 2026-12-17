"use client";

import type { ReactNode } from "react";
import { MotionConfig, motion, stagger } from "motion/react";

const ease = [0.22, 0.61, 0.36, 1] as const;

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
    <div className={`overflow-hidden ${className ?? ""}`}>
      <motion.div
        variants={{
          hidden: { y: "105%", opacity: 0 },
          show: { y: "0%", opacity: 1, transition: { duration: 0.8, ease } },
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/** Картка у групі: піднімається цілою з легким наближенням. Reduced motion: лише плавна поява. */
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
        hidden: { opacity: 0, y: 40, scale: 0.96 },
        show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.8, ease } },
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
        show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
