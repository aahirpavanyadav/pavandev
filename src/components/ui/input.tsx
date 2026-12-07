import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const FIELD_BASE_CLASSES =
  "w-full rounded-md border bg-surface px-3 py-2 text-sm text-foreground placeholder:text-foreground-subtle transition-colors disabled:cursor-not-allowed disabled:opacity-50";

export interface LabelProps extends ComponentProps<"label"> {
  required?: boolean;
}

/**
 * Accessible form label with optional required marker.
 */
export function Label({
  required = false,
  className,
  children,
  ...props
}: LabelProps) {
  return (
    <label
      className={cn("block text-sm font-medium text-foreground", className)}
      {...props}
    >
      {children}
      {required && (
        <span className="ml-1 text-destructive" aria-hidden="true">
          *
        </span>
      )}
    </label>
  );
}

export interface InputProps extends ComponentProps<"input"> {
  error?: boolean;
}

/**
 * Single-line text input primitive.
 */
export function Input({ error = false, className, ...props }: InputProps) {
  return (
    <input
      aria-invalid={error || undefined}
      className={cn(
        FIELD_BASE_CLASSES,
        "h-10",
        error
          ? "border-destructive focus-visible:outline-destructive"
          : "border-border hover:border-border-strong",
        className,
      )}
      {...props}
    />
  );
}

export interface TextareaProps extends ComponentProps<"textarea"> {
  error?: boolean;
}

/**
 * Multi-line textarea primitive.
 */
export function Textarea({ error = false, className, ...props }: TextareaProps) {
  return (
    <textarea
      aria-invalid={error || undefined}
      className={cn(
        FIELD_BASE_CLASSES,
        "min-h-28 resize-y",
        error
          ? "border-destructive focus-visible:outline-destructive"
          : "border-border hover:border-border-strong",
        className,
      )}
      {...props}
    />
  );
}
