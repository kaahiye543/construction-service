import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ServiceVideoSection } from "@/components/sections/ServiceVideoSection";
import { createPageMetadata } from "@/lib/metadata";
import { getServiceBySlug, services } from "@/lib/site";
import { getServiceVideo } from "@/lib/videos";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return createPageMetadata({
    title: service.title,
    description: service.description,
    path: `/services/${service.slug}`,
  });
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const related = services.filter((item) => item.slug !== service.slug).slice(0, 3);
  const serviceVideo = getServiceVideo(slug);

  return (
    <>
      <section className="relative overflow-hidden bg-brand-dark text-white">
        <Image
          src={service.image}
          alt={service.title}
          fill
          priority
          className="object-cover opacity-40"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/95 to-brand-dark/70" />
        <Container className="relative py-14 sm:py-16">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
            Service
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold sm:text-5xl">
            {service.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-white/85 sm:text-lg">
            {service.summary}
          </p>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <div>
            <h2 className="text-2xl font-semibold text-brand-dark">Overview</h2>
            <p className="mt-4 text-base leading-8 text-muted">
              {service.description}
            </p>
            <p className="mt-6 text-base leading-8 text-muted">
              Talk to REDO about scope, timing, and how this service fits your
              construction, renovation, or real estate plans.
            </p>
            <ButtonLink href="/contact" className="mt-8">
              Get a Quote
            </ButtonLink>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line shadow-sm">
            <Image
              src={service.image}
              alt={`${service.title} — project imagery`}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
          </div>
        </Container>
      </section>

      {serviceVideo ? <ServiceVideoSection entry={serviceVideo} /> : null}

      <section className="border-t border-line bg-paper py-14">
        <Container>
          <h2 className="text-xl font-semibold text-brand-dark">
            Other services
          </h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {related.map((item) => (
              <li key={item.slug} className="min-w-0">
                <ButtonLink
                  href={`/services/${item.slug}`}
                  variant="ghost"
                  className="h-full w-full text-center"
                >
                  {item.title}
                </ButtonLink>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}