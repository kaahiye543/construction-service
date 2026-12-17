import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { whyChoose } from "@/lib/site";

export function WhyChooseSection() {
  return (
    <section className="bg-brand-dark py-16 text-white sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="Why choose us"
          title="Why Choose REDO"
          description="Strengths grounded in how we deliver construction and real estate services."
          light
          align="center"
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {whyChoose.map((item) => (
            <article
              key={item.title}
              className="rounded-2xl border border-white/12 bg-white/5 p-6 backdrop-blur-sm"
            >
              <div
                className="mb-4 h-1 w-10 rounded-full bg-brand"
                aria-hidden
              />
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-7 text-white/80">{item.text}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}