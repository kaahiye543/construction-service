import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { PageBanner } from "@/components/layout/PageBanner";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { createPageMetadata } from "@/lib/metadata";
import { company, images, services } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "Services",
  description: company.hero.description,
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageBanner
        title="Our Services"
        description="Construction, renovation, design, estimating, landscaping, maintenance, consulting, and decoration."
        image={images.hero}
      />

      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            title="Complete construction & property services"
            description="Explore each service area below. Every listing links to a dedicated page with more detail."
            align="center"
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard
                key={service.slug}
                service={service}
                headingLevel="h2"
              />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}