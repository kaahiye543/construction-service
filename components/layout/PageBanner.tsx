import Image from "next/image";
import { Container } from "@/components/layout/Container";

type PageBannerProps = {
  title: string;
  description?: string;
  image?: string;
};

export function PageBanner({ title, description, image }: PageBannerProps) {
  return (
    <section className="relative overflow-hidden bg-brand-dark text-white">
      {image ? (
        <>
          <Image
            src={image}
            alt=""
            fill
            priority
            aria-hidden
            className="object-cover opacity-35"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/95 via-brand-dark/80 to-brand-dark/60" />
        </>
      ) : null}
      <Container className="relative py-14 sm:py-16">
        <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-4 max-w-2xl text-base leading-7 text-white/85 sm:text-lg">
            {description}
          </p>
        ) : null}
      </Container>
    </section>
  );
}