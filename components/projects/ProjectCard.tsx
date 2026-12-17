import Image from "next/image";
import Link from "next/link";
import {
  projectCategoryLabels,
  type PortfolioProject,
} from "@/lib/projects";

type ProjectCardProps = {
  project: PortfolioProject;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-line bg-white shadow-sm transition-shadow hover:shadow-md">
      <Link href="/projects" className="block">
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={project.coverImage}
            alt={project.title}
            fill
            className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        </div>
        <div className="p-5 sm:p-6">
          <p className="text-xs font-semibold uppercase tracking-wide text-brand">
            {projectCategoryLabels[project.category]}
          </p>
          <h3 className="mt-2 text-lg font-semibold text-brand-dark">
            {project.title}
          </h3>
          <p className="mt-2 text-sm leading-7 text-muted">{project.summary}</p>
          {project.location ? (
            <p className="mt-2 text-xs text-muted">{project.location}</p>
          ) : null}
        </div>
      </Link>
    </article>
  );
}