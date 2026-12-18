import type { Transition } from "motion/react";

/**
 * Centralized Apple/Linear/Vercel-inspired motion tokens.
 * Prefer GPU-composited properties (transform, opacity) and natural springs.
 */
export const MOTION_EASE = [0.22, 1, 0.36, 1] as const;

export const MOTION_SPRING: Transition = {
  type: "spring",
  stiffness: 380,
  damping: 32,
  mass: 0.9,
};

export const MOTION_SPRING_GENTLE: Transition = {
  type: "spring",
  stiffness: 260,
  damping: 28,
  mass: 1,
};

export const MOTION_TIMING = {
  fast: 0.18,
  base: 0.38,
  slow: 0.55,
  stagger: 0.06,
} as const;

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.16,
} as const;
