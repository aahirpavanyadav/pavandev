"use client";

import { motion, useReducedMotion } from "motion/react";
import { MOTION_EASE, MOTION_TIMING } from "@/lib/motion";

export interface TextRevealProps {
  text: string;
  delay?: number;
  stagger?: number;
  className?: string;
}

/**
 * Word-by-word masked reveal for display typography.
 */
export function TextReveal({
  text,
  delay = 0.08,
  stagger = 0.05,
  className,
}: TextRevealProps) {
  const prefersReducedMotion = useReducedMotion();
  const words = text.trim().split(/\s+/);

  if (prefersReducedMotion) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span className={className} aria-label={text}>
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          className="inline-block overflow-hidden align-bottom"
        >
          <motion.span
            aria-hidden="true"
            className="inline-block"
            initial={{ y: "105%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{
              duration: MOTION_TIMING.slow,
              delay: delay + index * stagger,
              ease: MOTION_EASE,
            }}
          >
            {word}
            {index < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
