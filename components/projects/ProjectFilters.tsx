"use client";

import {
  projectCategoryLabels,
  type ProjectCategory,
} from "@/lib/projects";

export type FilterValue = "all" | ProjectCategory;

type ProjectFiltersProps = {
  categories: ProjectCategory[];
  value: FilterValue;
  onChange: (value: FilterValue) => void;
};

export function ProjectFilters({
  categories,
  value,
  onChange,
}: ProjectFiltersProps) {
  const items: { id: FilterValue; label: string }[] = [
    { id: "all", label: "All Projects" },
    ...categories.map((category) => ({
      id: category,
      label: projectCategoryLabels[category],
    })),
  ];

  return (
    <div
      role="tablist"
      aria-label="Filter projects by category"
      className="flex flex-wrap justify-center gap-2"
    >
      {items.map((item) => {
        const active = value === item.id;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(item.id)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 ${
              active
                ? "bg-brand text-white"
                : "border border-line bg-white text-foreground hover:border-brand hover:text-brand"
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}