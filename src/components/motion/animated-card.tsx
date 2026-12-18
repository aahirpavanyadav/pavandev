"use client";

import { useRef, type ReactNode } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { MOTION_SPRING_GENTLE } from "@/lib/motion";
import { cn } from "@/lib/utils";

export interface AnimatedCardProps {
  children: ReactNode;
  tilt?: boolean;
  spotlight?: boolean;
  className?: string;
}

/**
 * Interactive card surface with optional subtle perspective 3D tilt and cursor spotlight
 * on fine-pointer desktop devices. Respects prefers-reduced-motion.
 */
export function AnimatedCard({
  children,
  tilt = true,
  spotlight = true,
  className,
}: AnimatedCardProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springRotateX = useSpring(rotateX, MOTION_SPRING_GENTLE);
  const springRotateY = useSpring(rotateY, MOTION_SPRING_GENTLE);

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (prefersReducedMotion || event.pointerType !== "mouse") return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    if (spotlight) {
      el.style.setProperty("--card-spot-x", `${event.clientX - rect.left}px`);
      el.style.setProperty("--card-spot-y", `${event.clientY - rect.top}px`);
      el.style.setProperty("--card-spot-opacity", "1");
    }

    if (tilt) {
      rotateX.set((0.5 - py) * 4);
      rotateY.set((px - 0.5) * 4);
    }
  }

  function handlePointerLeave() {
    const el = ref.current;
    if (el) {
      el.style.setProperty("--card-spot-opacity", "0");
    }
    rotateX.set(0);
    rotateY.set(0);
  }

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div style={{ perspective: 900 }} className="h-full">
      <motion.div
        ref={ref}
        style={
          tilt
            ? {
                rotateX: springRotateX,
                rotateY: springRotateY,
                transformStyle: "preserve-3d",
              }
            : undefined
        }
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        whileHover={{ y: -2 }}
        transition={MOTION_SPRING_GENTLE}
        className={cn("relative h-full overflow-hidden", className)}
      >
        {spotlight && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
            style={{
              opacity: "var(--card-spot-opacity, 0)",
              background:
                "radial-gradient(280px circle at var(--card-spot-x, 50%) var(--card-spot-y, 50%), color-mix(in srgb, var(--accent) 8%, transparent), transparent 72%)",
            }}
          />
        )}
        <div className="relative z-20 h-full">{children}</div>
      </motion.div>
    </div>
  );
}
