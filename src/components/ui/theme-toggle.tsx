"use client";

import { useSyncExternalStore } from "react";
import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme, type Theme } from "@/components/theme-provider";
import { cn } from "@/lib/utils";

const THEME_CYCLE: readonly Theme[] = ["system", "light", "dark"];

const THEME_LABELS: Record<Theme, string> = {
  system: "Theme: System (switch to Light)",
  light: "Theme: Light (switch to Dark)",
  dark: "Theme: Dark (switch to System)",
};

const emptySubscribe = () => () => {};

/**
 * Accessible button that cycles between system, light, and dark themes.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const { theme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  const activeTheme: Theme = mounted ? theme : "system";
  const nextTheme =
    THEME_CYCLE[(THEME_CYCLE.indexOf(activeTheme) + 1) % THEME_CYCLE.length];

  return (
    <button
      type="button"
      onClick={() => setTheme(nextTheme)}
      aria-label={THEME_LABELS[activeTheme]}
      title={THEME_LABELS[activeTheme]}
      className={cn(
        "inline-flex h-10 w-10 items-center justify-center rounded-md border border-border bg-surface text-foreground-muted transition-colors hover:border-border-strong hover:text-foreground",
        className,
      )}
    >
      {activeTheme === "light" && <Sun className="h-4 w-4" aria-hidden="true" />}
      {activeTheme === "dark" && <Moon className="h-4 w-4" aria-hidden="true" />}
      {activeTheme === "system" && (
        <Monitor className="h-4 w-4" aria-hidden="true" />
      )}
    </button>
  );
}
