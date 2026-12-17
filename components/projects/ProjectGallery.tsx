"use client";

import { useMemo, useState } from "react";
import { ProjectCard } from "@/components/projects/ProjectCard";
import {
  ProjectFilters,
  type FilterValue,
} from "@/components/projects/ProjectFilters";
import {
  filterProjectsByCategory,
  getUsedCategories,
  portfolioProjects,
  type PortfolioProject,
} from "@/lib/projects";

type ProjectGalleryProps = {
  projects?: PortfolioProject[];
};

export function ProjectGallery({ projects = portfolioProjects }: ProjectGalleryProps) {
  const categories = useMemo(() => getUsedCategories(projects), [projects]);
  const [filter, setFilter] = useState<FilterValue>("all");

  const visible = useMemo(
    () => filterProjectsByCategory(filter, projects),
    [filter, projects],
  );

  if (projects.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-line bg-paper px-6 py-12 text-center">
        <p className="text-lg font-semibold text-brand-dark">
          Portfolio content coming soon
        </p>
        <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-muted">
          Verified REDO projects will appear here when you add entries to{" "}
          <code className="text-foreground">lib/projects.ts</code> with real
          imagery. No sample or fabricated projects are shown.
        </p>
      </div>
    );
  }

  return (
    <div>
      {categories.length > 0 ? (
        <ProjectFilters
          categories={categories}
          value={filter}
          onChange={setFilter}
        />
      ) : null}
      <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((project) => (
          <li key={project.id}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
      {visible.length === 0 ? (
        <p className="mt-8 text-center text-sm text-muted">
          No projects in this category yet.
        </p>
      ) : null}
    </div>
  );
}