"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { MOTION_EASE, MOTION_TIMING, VIEWPORT_ONCE } from "@/lib/motion";

const containerVariants: Variants = {
  hidden: {},
  visible: (stagger: number) => ({
    transition: {
      staggerChildren: stagger,
    },
  }),
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: MOTION_TIMING.base,
      ease: MOTION_EASE,
    },
  },
};

export interface StaggerContainerProps {
  children: ReactNode;
  stagger?: number;
  inView?: boolean;
  className?: string;
}

/**
 * Coordinates sequential child animations with minimal layout overhead.
 */
export function StaggerContainer({
  children,
  stagger = MOTION_TIMING.stagger,
  inView = true,
  className,
}: StaggerContainerProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  if (inView) {
    return (
      <motion.div
        variants={containerVariants}
        custom={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      variants={containerVariants}
      custom={stagger}
      initial="hidden"
      animate="visible"
      className={className}
    >
      {children}
    </motion.div>
  );
}

export interface StaggerItemProps {
  children: ReactNode;
  className?: string;
}

/**
 * Child item paired with StaggerContainer.
 */
export function StaggerItem({ children, className }: StaggerItemProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div variants={itemVariants} className={className}>
      {children}
    </motion.div>
  );
}
