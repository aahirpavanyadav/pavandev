"use client";

import { Suspense, useEffect, type ReactNode } from "react";
import { MotionConfig } from "motion/react";
import { PageTransition } from "@/components/motion/page-transition";
import { ScrollProgress } from "@/components/motion/scroll-progress";

export interface MotionProviderProps {
  children: ReactNode;
}

/**
 * Global motion wrapper providing reduced-motion enforcement,
 * thin scroll progress indicator, Lenis smooth scrolling on desktop,
 * and smooth non-blocking route transitions.
 */
export function MotionProvider({ children }: MotionProviderProps) {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
    const lowCores =
      typeof navigator.hardwareConcurrency === "number" &&
      navigator.hardwareConcurrency <= 2;

    if (reduced || coarsePointer || lowCores) return;

    let rafId = 0;
    let lenisInstance: { raf: (t: number) => void; destroy: () => void } | null =
      null;
    let cancelled = false;

    import("lenis").then(({ default: Lenis }) => {
      if (cancelled) return;
      const lenis = new Lenis({
        duration: 1.05,
        smoothWheel: true,
        wheelMultiplier: 0.95,
      });
      lenisInstance = lenis;

      const raf = (time: number) => {
        lenis.raf(time);
        rafId = window.requestAnimationFrame(raf);
      };
      rafId = window.requestAnimationFrame(raf);
    });

    return () => {
      cancelled = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      lenisInstance?.destroy();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <ScrollProgress />
      <Suspense fallback={<div className="flex min-h-full flex-1 flex-col">{children}</div>}>
        <PageTransition>{children}</PageTransition>
      </Suspense>
    </MotionConfig>
  );
}
