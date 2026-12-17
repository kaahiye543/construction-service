import { Container } from "@/components/layout/Container";
import { BeforeAfterSlider } from "@/components/home/BeforeAfterSlider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  beforeAfterPairs,
  beforeAfterSection,
} from "@/lib/beforeAfter";

export function BeforeAfterSection() {
  if (beforeAfterPairs.length === 0) return null;

  return (
    <section className="bg-paper py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow={beforeAfterSection.eyebrow}
          title={beforeAfterSection.title}
          description={beforeAfterSection.description}
          align="center"
        />
        <p className="mx-auto mt-4 max-w-2xl text-center text-xs leading-6 text-muted">
          {beforeAfterSection.disclaimer}
        </p>
        <div className="mx-auto mt-12 flex max-w-4xl flex-col gap-12">
          {beforeAfterPairs.map((pair) => (
            <BeforeAfterSlider key={pair.id} pair={pair} />
          ))}
        </div>
      </Container>
    </section>
  );
}