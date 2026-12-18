"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { StaggerContainer, StaggerItem } from "@/components/motion";
import { ProjectCard } from "@/components/project-card";
import { Button, Input, Text } from "@/components/ui";
import { cn } from "@/lib/utils";
import type { ProjectItem } from "@/types/portfolio";

export interface ProjectsDirectoryProps {
  projects: ProjectItem[];
}

type SortOption = "default" | "az" | "za";

/**
 * Interactive project directory with category filtering, sorting, and search.
 */
export function ProjectsDirectory({ projects }: ProjectsDirectoryProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sortBy, setSortBy] = useState<SortOption>("default");

  const categories = useMemo(() => {
    const unique = new Set<string>();
    for (const project of projects) {
      if (project.category) {
        unique.add(project.category);
      }
    }
    return ["All", ...Array.from(unique)];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = projects.filter((project) => {
      const matchesCategory =
        selectedCategory === "All" || project.category === selectedCategory;

      if (!matchesCategory) return false;
      if (!query) return true;

      const haystack = [
        project.title,
        project.summary,
        project.category ?? "",
        project.status ?? "",
        ...(project.techStack ?? []),
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(query);
    });

    if (sortBy === "az") {
      return [...filtered].sort((a, b) => a.title.localeCompare(b.title));
    }
    if (sortBy === "za") {
      return [...filtered].sort((a, b) => b.title.localeCompare(a.title));
    }
    return filtered;
  }, [projects, selectedCategory, searchQuery, sortBy]);

  const hasActiveFilters =
    selectedCategory !== "All" ||
    searchQuery.trim().length > 0 ||
    sortBy !== "default";

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="group"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-2"
        >
          {categories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                aria-pressed={active}
                className={cn(
                  "inline-flex h-9 items-center rounded-md border px-3 text-sm font-medium transition-colors",
                  active
                    ? "border-accent bg-accent text-accent-foreground"
                    : "border-border bg-surface text-foreground-muted hover:border-border-strong hover:text-foreground",
                )}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
          <div className="relative w-full sm:w-64">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground-subtle"
              aria-hidden="true"
            />
            <Input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search projects or tech..."
              aria-label="Search projects"
              className="pl-9 pr-9"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-sm p-1 text-foreground-subtle transition-colors hover:text-foreground"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          <select
            aria-label="Sort projects"
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value as SortOption)}
            className="h-10 rounded-md border border-border bg-surface px-3 text-sm text-foreground transition-colors hover:border-border-strong"
          >
            <option value="default">Sort: Featured</option>
            <option value="az">Sort: A–Z</option>
            <option value="za">Sort: Z–A</option>
          </select>
        </div>
      </div>

      {filteredProjects.length === 0 ? (
        <div className="flex flex-col items-start gap-3 rounded-md border border-border bg-surface p-6">
          <Text variant="muted">
            {projects.length === 0
              ? "No projects published yet."
              : "No projects match your current filter or search query."}
          </Text>
          {hasActiveFilters && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setSelectedCategory("All");
                setSearchQuery("");
                setSortBy("default");
              }}
            >
              Reset filters
            </Button>
          )}
        </div>
      ) : (
        <StaggerContainer
          key={`${selectedCategory}-${sortBy}-${searchQuery}`}
          inView={false}
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {filteredProjects.map((project) => (
            <StaggerItem key={project._id}>
              <ProjectCard project={project} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      )}
    </div>
  );
}
