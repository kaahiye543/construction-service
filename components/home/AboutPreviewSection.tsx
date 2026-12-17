import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { company, images } from "@/lib/site";

export function AboutPreviewSection() {
  return (
    <section className="bg-paper py-16 sm:py-20">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <SectionHeading
              eyebrow="About us"
              title={company.about.title}
              description={company.about.body}
            />
            <ButtonLink href="/about" className="mt-8" variant="ghost">
              Learn More
            </ButtonLink>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-lg shadow-brand-dark/10">
            <Image
              src={images.about}
              alt="Modern commercial architecture and building exterior"
              fill
              className="object-cover transition-transform duration-500 motion-safe:hover:scale-[1.02]"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}