import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { PageBanner } from "@/components/layout/PageBanner";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { createPageMetadata } from "@/lib/metadata";
import { company } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "Projects",
  description: `Project portfolio for ${company.name}. Verified construction, renovation, and design work.`,
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <>
      <PageBanner
        title="Our Projects"
        description="Explore REDO construction, design, and real estate projects — company-supplied photography and architectural visualizations."
        image="/images/projects/redo-apartment-g8.jpg"
      />
      <section className="py-16 sm:py-20">
        <Container>
          <ProjectGallery />
        </Container>
      </section>
    </>
  );
}