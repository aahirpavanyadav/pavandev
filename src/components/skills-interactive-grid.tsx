"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Badge } from "@/components/ui";
import { MOTION_EASE, MOTION_SPRING, MOTION_TIMING } from "@/lib/motion";
import { cn } from "@/lib/utils";
import type { SkillItem } from "@/types/portfolio";

export interface SkillsInteractiveGridProps {
  categories: Array<[string, SkillItem[]]>;
}

/**
 * Interactive technology grid with animated category filter tabs,
 * staggered badge entrance, and subtle hover elevation.
 */
export function SkillsInteractiveGrid({
  categories,
}: SkillsInteractiveGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const prefersReducedMotion = useReducedMotion();

  const categoryNames = ["All", ...categories.map(([name]) => name)];
  const visibleCategories =
    selectedCategory === "All"
      ? categories
      : categories.filter(([name]) => name === selectedCategory);

  return (
    <div className="space-y-6">
      {categories.length > 1 && (
        <div
          role="group"
          aria-label="Filter skills by category"
          className="flex flex-wrap items-center gap-2"
        >
          {categoryNames.map((name) => {
            const active = selectedCategory === name;
            return (
              <button
                key={name}
                type="button"
                onClick={() => setSelectedCategory(name)}
                aria-pressed={active}
                className={cn(
                  "relative inline-flex h-8 items-center rounded-md border px-3 text-xs font-medium transition-colors",
                  active
                    ? "border-accent bg-accent text-accent-foreground"
                    : "border-border bg-surface text-foreground-muted hover:border-border-strong hover:text-foreground",
                )}
              >
                {name}
              </button>
            );
          })}
        </div>
      )}

      <AnimatePresence mode="wait">
        <motion.div
          key={selectedCategory}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
          transition={{ duration: MOTION_TIMING.fast, ease: MOTION_EASE }}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2"
        >
          {visibleCategories.map(([category, items], groupIndex) => (
            <motion.div
              key={category}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: MOTION_TIMING.base,
                delay: groupIndex * 0.05,
                ease: MOTION_EASE,
              }}
              className="space-y-3 rounded-md border border-border bg-surface p-5 transition-colors hover:border-border-strong"
            >
              <p className="font-mono text-xs font-medium uppercase tracking-wider text-foreground-subtle">
                {category}
              </p>
              <div className="flex flex-wrap gap-2">
                {items.map((skill, idx) => (
                  <motion.span
                    key={skill._id}
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, scale: 0.94 }
                    }
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={
                      prefersReducedMotion
                        ? undefined
                        : {
                            ...MOTION_SPRING,
                            delay: Math.min(idx * 0.025, 0.25),
                          }
                    }
                    whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                    className="inline-block"
                  >
                    <Badge variant="accent">{skill.name}</Badge>
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
