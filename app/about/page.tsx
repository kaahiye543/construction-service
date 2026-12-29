import Image from "next/image";
import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { PageBanner } from "@/components/layout/PageBanner";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { createPageMetadata } from "@/lib/metadata";
import { company, images, processSteps, whyChoose } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "About Us",
  description: company.about.body,
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageBanner
        title="About Us"
        description={company.tagline}
        image={images.about}
      />

      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2 lg:items-start lg:gap-14">
            <SectionHeading
              title={company.name}
              description={company.about.body}
            />
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image
                src="/images/projects/redo-marketing-flyer.jpg"
                alt="Construction professionals at work on a building project"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
          <p className="mt-10 max-w-3xl text-sm leading-7 text-muted">
            Business activities include construction, building and renovation,
            interior and exterior design, painting and carpentry, landscaping,
            home maintenance, real estate services, and construction consulting.
          </p>
        </Container>
      </section>

      <section className="bg-paper py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Why choose us"
            title="What defines our work"
            description="Professional staff, reliable tools, and attention to project requirements."
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {whyChoose.map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-line bg-white p-6"
              >
                <h3 className="text-lg font-semibold text-brand-dark">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-7 text-muted">{item.text}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            title="How we organize delivery"
            description="Our proposed service process from first conversation through completion."
          />
          <ol className="mt-10 space-y-4">
            {processSteps.map((step) => (
              <li
                key={step.step}
                className="flex gap-4 rounded-xl border border-line bg-white p-5 sm:gap-6"
              >
                <span className="font-display text-2xl font-bold text-brand">
                  {step.step}
                </span>
                <div>
                  <h3 className="font-semibold">{step.title}</h3>
                  <p className="mt-1 text-sm leading-7 text-muted">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <ButtonLink href="/contact" className="mt-10">
            Get in Touch
          </ButtonLink>
        </Container>
      </section>
    </>
  );
}