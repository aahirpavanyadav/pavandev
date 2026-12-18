"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface SpotlightEffectProps {
  children: ReactNode;
  className?: string;
}

/**
 * Static container wrapper (cursor-tracking spotlight removed).
 */
export function SpotlightEffect({ children, className }: SpotlightEffectProps) {
  return <div className={cn("relative", className)}>{children}</div>;
}
