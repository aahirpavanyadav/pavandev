import type { InputHTMLAttributes, ReactNode } from "react";

export interface ConsentCheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  id: string;
  label: ReactNode;
  error?: string;
}

/**
 * Un-prechecked, non-bundled granular consent checkbox for forms.
 */
export function ConsentCheckbox({
  id,
  label,
  error,
  className,
  ...props
}: ConsentCheckboxProps) {
  const errorId = `${id}-error`;

  return (
    <div className="space-y-1">
      <label
        htmlFor={id}
        className={`flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-foreground-muted ${className ?? ""}`}
      >
        <input
          id={id}
          type="checkbox"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className="mt-0.5 h-4 w-4 shrink-0 rounded-sm border border-border accent-accent"
          {...props}
        />
        <span>{label}</span>
      </label>
      {error && (
        <p id={errorId} role="alert" className="text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
