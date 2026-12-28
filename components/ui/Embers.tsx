import type { CSSProperties } from "react";

/** [left %, bottom %, розмір px, тривалість s, затримка s, знесення px, підйом px] */
const sparks = [
  [8, 2, 2, 11, -2, 40, 360],
  [17, 5, 3, 14, -9, -30, 440],
  [29, 1, 2, 12, -5, 50, 330],
  [38, 3, 2, 16, -13, -45, 530],
  [46, 1, 3, 13, -1, 35, 420],
  [52, 6, 2, 10, -7, -25, 300],
  [58, 2, 4, 15, -11, -60, 560],
  [66, 4, 2, 12, -3, 30, 390],
  [73, 7, 3, 11, -8, -40, 470],
  [80, 6, 2, 9, -4, -55, 360],
  [86, 9, 3, 10, -6, -70, 500],
  [91, 6, 2, 13, -10, -50, 420],
  [94, 10, 2, 8, -2, -35, 330],
  [97, 5, 3, 12, -12, -80, 580],
];

/** Тихі іскри над вогнем: на фото й над футером. Висоту польоту змінює --ember-rise, розмір — --ember-size. Лише декор: при reduced motion приховані. */
export function Embers() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 inset-y-0 overflow-hidden will-change-transform motion-reduce:hidden">
      {sparks.map(([left, bottom, size, duration, delay, drift, rise]) => (
        <span
          key={left}
          className="absolute animate-ember rounded-full bg-accent opacity-0 shadow-[0_0_8px_1px_var(--accent)]"
          style={
            {
              left: `${left}%`,
              bottom: `${bottom}%`,
              width: `calc(${size}px * var(--ember-size, 1))`,
              height: `calc(${size}px * var(--ember-size, 1))`,
              animationDuration: `${duration}s`,
              animationDelay: `${delay}s`,
              "--drift": `${drift}px`,
              "--rise": `calc(-${rise}px * var(--ember-rise, 1))`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
