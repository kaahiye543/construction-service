import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { processSteps } from "@/lib/site";

export function ProcessSection() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="Our approach"
          title="How We Work"
          description="A clear service process you can expect when working with REDO. This describes how we organize delivery—not a certification or award."
          align="center"
        />
        <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {processSteps.map((step) => (
            <li
              key={step.step}
              className="relative rounded-2xl border border-line bg-paper p-6"
            >
              <span className="font-display text-3xl font-bold text-brand/30">
                {step.step}
              </span>
              <h3 className="mt-3 font-semibold text-brand-dark">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-7 text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}