import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { company, images } from "@/lib/site";

export function CtaSection() {
  return (
    <section className="relative isolate min-h-[280px] overflow-hidden py-16 sm:min-h-[320px] sm:py-20">
      <Image
        src={images.cta}
        alt=""
        fill
        aria-hidden
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-brand-dark/85" aria-hidden />
      <Container className="relative text-center text-white">
        <h2 className="font-display text-3xl font-bold sm:text-4xl">
          {company.cta.title}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-white/85 sm:text-lg">
          {company.cta.description}
        </p>
        <ButtonLink href="/contact" className="mt-8">
          {company.cta.button}
        </ButtonLink>
      </Container>
    </section>
  );
}