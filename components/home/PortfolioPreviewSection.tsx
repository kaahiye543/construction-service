import { Container } from "@/components/layout/Container";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getFeaturedProjects, portfolioProjects } from "@/lib/projects";

export function PortfolioPreviewSection() {
  const featured = getFeaturedProjects(3);

  if (portfolioProjects.length === 0) return null;

  return (
    <section className="border-y border-line bg-white py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="Portfolio"
          title="Selected projects"
          description="Project concepts across construction, renovation, design, landscaping, and real estate."
          align="center"
        />
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((project) => (
            <li key={project.id}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
        <div className="mt-10 flex justify-center">
          <ButtonLink href="/projects" variant="ghost">
            View all projects
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}