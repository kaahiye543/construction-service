import { Container } from "@/components/layout/Container";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/lib/site";

export function ServicesSection() {
  return (
    <section id="services" className="scroll-mt-24 py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="What we offer"
          title="Our Services"
          description="Construction, renovation, design, and property services delivered with professional staff and quality tools."
          align="center"
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </Container>
    </section>
  );
}