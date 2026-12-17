import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { company, images } from "@/lib/site";

export function HeroSection() {
  return (
    <section className="relative isolate min-h-[min(88vh,760px)] overflow-hidden bg-brand-dark text-white sm:min-h-[min(92vh,780px)]">
      <Image
        src={images.hero}
        alt="Construction site with steel framework and professional building work"
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/94 via-brand-dark/78 to-brand-dark/50" />
      <Container className="relative flex min-h-[min(88vh,760px)] flex-col justify-center py-16 sm:min-h-[min(92vh,780px)] sm:py-20">
        <p className="motion-safe:animate-fade-up text-xs font-semibold uppercase tracking-[0.22em] text-white/75">
          {company.shortName} Construction & Real Estate
        </p>
        <h1 className="motion-safe:animate-fade-up mt-4 max-w-3xl font-display text-[clamp(2rem,5vw,3.75rem)] font-bold leading-[1.06] tracking-tight">
          {company.hero.headline}
        </h1>
        <p className="motion-safe:animate-fade-up mt-5 max-w-2xl text-base leading-8 text-white/88 sm:mt-6 sm:text-lg">
          {company.hero.description}
        </p>
        <div className="motion-safe:animate-fade-up mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap">
          <ButtonLink href="/services">Explore Our Services</ButtonLink>
          <ButtonLink href="/contact" variant="secondary">
            Contact Us
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}