"use client";

import React, { useState } from "react";

import { cn } from "@/lib/utils";

import type { Project, ProjectCategory } from "../../types/projects";
import { ProjectGalleryCard } from "./project-gallery-card";

const CATEGORIES: Array<"All" | ProjectCategory> = [
  "All",
  "AI & Agents",
  "Full-Stack & Cloud",
  "Systems & Data",
];

export function ProjectsGallery({ projects }: { projects: Project[] }) {
  const [selected, setSelected] = useState<"All" | ProjectCategory>("All");

  const filtered =
    selected === "All"
      ? projects
      : projects.filter((project) => project.category === selected);

  return (
    <div className="space-y-8">
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="flex flex-wrap gap-2"
      >
        {CATEGORIES.map((category) => {
          const count =
            category === "All"
              ? projects.length
              : projects.filter((p) => p.category === category).length;
          const isActive = selected === category;

          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelected(category)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-mono text-xs font-medium transition-colors",
                isActive
                  ? "border-foreground bg-foreground text-background"
                  : "border-border bg-card/50 text-muted-foreground hover:border-foreground/40 hover:text-foreground"
              )}
            >
              <span>{category}</span>
              <span
                className={cn(
                  "text-[11px]",
                  isActive ? "text-background/70" : "text-muted-foreground/70"
                )}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => (
          <ProjectGalleryCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}
