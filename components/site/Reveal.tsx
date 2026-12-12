"use client";
import { LazyMotion, domAnimation, m, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

/**
 * Lightweight scroll reveal: opacity + translate only (GPU-composited),
 * runs once per element, ~5kb via LazyMotion.
 */
export default function Reveal({
  children,
  delay = 0,
  y = 18,
  className,
  as = "div",
  ...data
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "li" | "section" | "article";
  [key: `data-${string}`]: string | boolean | undefined;
}) {
  const reduce = useReducedMotion();
  const Comp = m[as];
  return (
    <LazyMotion features={domAnimation} strict>
      <Comp
        {...data}
        className={className}
        initial={reduce ? false : { opacity: 0, y }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
      >
        {children}
      </Comp>
    </LazyMotion>
  );
}
