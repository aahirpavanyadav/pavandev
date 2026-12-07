import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type HeadingTag = "h1" | "h2" | "h3" | "h4";
type HeadingSize = "display" | "h1" | "h2" | "h3" | "h4";

const HEADING_CLASSES: Record<HeadingSize, string> = {
  display: "text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.1] text-balance",
  h1: "text-2xl sm:text-4xl font-semibold tracking-tight leading-[1.15] text-balance",
  h2: "text-xl sm:text-2xl font-semibold tracking-tight leading-[1.2] text-balance",
  h3: "text-lg sm:text-xl font-medium tracking-tight leading-[1.3]",
  h4: "text-base sm:text-lg font-medium leading-[1.35]",
};

export interface HeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  as?: HeadingTag;
  size?: HeadingSize;
  children: ReactNode;
}

/**
 * Editorial heading primitive decoupling semantic level from visual scale.
 */
export function Heading({
  as: Component = "h2",
  size,
  className,
  children,
  ...props
}: HeadingProps) {
  const resolvedSize = size ?? Component;
  return (
    <Component
      className={cn("text-foreground", HEADING_CLASSES[resolvedSize], className)}
      {...props}
    >
      {children}
    </Component>
  );
}

type TextVariant = "default" | "muted" | "subtle";
type TextSize = "sm" | "base" | "lg";

const TEXT_VARIANT_CLASSES: Record<TextVariant, string> = {
  default: "text-foreground",
  muted: "text-foreground-muted",
  subtle: "text-foreground-subtle",
};

const TEXT_SIZE_CLASSES: Record<TextSize, string> = {
  sm: "text-sm leading-relaxed",
  base: "text-base leading-relaxed",
  lg: "text-lg leading-relaxed",
};

export interface TextProps extends HTMLAttributes<HTMLParagraphElement> {
  variant?: TextVariant;
  size?: TextSize;
  children: ReactNode;
}

/**
 * Body copy primitive with restrained color hierarchy and comfortable line height.
 */
export function Text({
  variant = "default",
  size = "base",
  className,
  children,
  ...props
}: TextProps) {
  return (
    <p
      className={cn(TEXT_VARIANT_CLASSES[variant], TEXT_SIZE_CLASSES[size], className)}
      {...props}
    >
      {children}
    </p>
  );
}

export interface EyebrowProps extends HTMLAttributes<HTMLParagraphElement> {
  children: ReactNode;
}

/**
 * Monospace uppercase kicker for section headers and metadata labels.
 */
export function Eyebrow({ className, children, ...props }: EyebrowProps) {
  return (
    <p
      className={cn(
        "font-mono text-xs font-medium uppercase tracking-[0.14em] text-foreground-subtle",
        className,
      )}
      {...props}
    >
      {children}
    </p>
  );
}

export interface InlineCodeProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
}

/**
 * Inline monospaced code token.
 */
export function InlineCode({ className, children, ...props }: InlineCodeProps) {
  return (
    <code
      className={cn(
        "rounded-sm border border-border bg-surface-subtle px-1.5 py-0.5 font-mono text-[0.85em] text-foreground",
        className,
      )}
      {...props}
    >
      {children}
    </code>
  );
}
