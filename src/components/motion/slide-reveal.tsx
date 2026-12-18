"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { MOTION_EASE, MOTION_TIMING, VIEWPORT_ONCE } from "@/lib/motion";

export interface SlideRevealProps {
  children: ReactNode;
  direction?: "up" | "down" | "left" | "right";
  distance?: number;
  delay?: number;
  duration?: number;
  inView?: boolean;
  className?: string;
}

/**
 * Directional slide-and-fade reveal for headings, panels, and section headers.
 */
export function SlideReveal({
  children,
  direction = "up",
  distance = 18,
  delay = 0,
  duration = MOTION_TIMING.base,
  inView = true,
  className,
}: SlideRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const axis =
    direction === "up"
      ? { y: distance, x: 0 }
      : direction === "down"
        ? { y: -distance, x: 0 }
        : direction === "left"
          ? { x: distance, y: 0 }
          : { x: -distance, y: 0 };

  if (inView) {
    return (
      <motion.div
        initial={{ opacity: 0, ...axis }}
        whileInView={{ opacity: 1, x: 0, y: 0 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration, delay, ease: MOTION_EASE }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, ...axis }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{ duration, delay, ease: MOTION_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
