"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { MOTION_SPRING_GENTLE } from "@/lib/motion";
import { cn } from "@/lib/utils";

export interface AnimatedCardProps {
  children: ReactNode;
  tilt?: boolean;
  spotlight?: boolean;
  className?: string;
}

/**
 * Interactive card surface with clean hover elevation.
 * Respects prefers-reduced-motion.
 */
export function AnimatedCard({ children, className }: AnimatedCardProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={MOTION_SPRING_GENTLE}
      className={cn("relative h-full", className)}
    >
      {children}
    </motion.div>
  );
}
