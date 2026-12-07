import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionSpacing = "sm" | "md" | "lg";

const SPACING_CLASSES: Record<SectionSpacing, string> = {
  sm: "py-10 sm:py-14",
  md: "py-14 sm:py-20",
  lg: "py-20 sm:py-28",
};

export interface SectionProps extends HTMLAttributes<HTMLElement> {
  spacing?: SectionSpacing;
  bordered?: boolean;
  children: ReactNode;
}

/**
 * Semantic page section enforcing consistent vertical rhythm and optional hairline divider.
 */
export function Section({
  spacing = "md",
  bordered = false,
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      className={cn(
        SPACING_CLASSES[spacing],
        bordered && "border-t border-border",
        className,
      )}
      {...props}
    >
      {children}
    </section>
  );
}
