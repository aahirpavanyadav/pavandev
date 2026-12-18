"use client";

import { useRef, type ReactNode } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { MOTION_SPRING } from "@/lib/motion";

export interface MagneticButtonProps {
  children: ReactNode;
  strength?: number;
  className?: string;
}

/**
 * Subtle cursor-following magnetic pull on fine-pointer desktop devices.
 * Disabled automatically on touch devices and when prefers-reduced-motion is set.
 */
export function MagneticButton({
  children,
  strength = 0.18,
  className,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, MOTION_SPRING);
  const springY = useSpring(y, MOTION_SPRING);

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (prefersReducedMotion || event.pointerType !== "mouse") return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const offsetX = (event.clientX - (rect.left + rect.width / 2)) * strength;
    const offsetY = (event.clientY - (rect.top + rect.height / 2)) * strength;
    x.set(Math.max(-8, Math.min(8, offsetX)));
    y.set(Math.max(-6, Math.min(6, offsetY)));
  }

  function handlePointerLeave() {
    x.set(0);
    y.set(0);
  }

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      whileTap={{ scale: 0.98 }}
      className={className ? `inline-block ${className}` : "inline-block"}
    >
      {children}
    </motion.div>
  );
}
