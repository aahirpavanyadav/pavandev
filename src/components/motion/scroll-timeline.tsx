"use client";

import { useRef, type ReactNode } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";

export interface ScrollTimelineProps {
  children: ReactNode;
}

/**
 * Scroll-driven vertical timeline with animated progress indicator.
 */
export function ScrollTimeline({ children }: ScrollTimelineProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 85%", "end 60%"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div ref={containerRef} className="relative pl-6 sm:pl-8">
      <div
        aria-hidden="true"
        className="absolute bottom-2 left-2 top-2 w-px bg-border sm:left-3"
      />
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          style={{ scaleY }}
          className="absolute bottom-2 left-2 top-2 w-px origin-top bg-accent sm:left-3"
        />
      )}
      <div className="space-y-4">{children}</div>
    </div>
  );
}

export interface ScrollTimelineItemProps {
  children: ReactNode;
}

/**
 * Individual timeline node paired with ScrollTimeline.
 */
export function ScrollTimelineItem({ children }: ScrollTimelineItemProps) {
  return (
    <div className="relative">
      <span
        aria-hidden="true"
        className="absolute -left-[20px] top-6 h-2.5 w-2.5 rounded-full border-2 border-accent bg-background sm:-left-[24px]"
      />
      {children}
    </div>
  );
}
