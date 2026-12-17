import Image from "next/image";
import Link from "next/link";
import type { Service } from "@/lib/site";

type ServiceCardProps = {
  service: Service;
  headingLevel?: "h2" | "h3";
};

export function ServiceCard({
  service,
  headingLevel = "h3",
}: ServiceCardProps) {
  const TitleTag = headingLevel;

  return (
    <article className="group overflow-hidden rounded-2xl border border-line bg-white shadow-sm transition-shadow hover:shadow-md">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={service.image}
          alt={service.title}
          fill
          className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>
      <div className="p-5 sm:p-6">
        <TitleTag className="text-lg font-semibold text-brand-dark">
          {service.title}
        </TitleTag>
        <p className="mt-2 text-sm leading-7 text-muted">{service.summary}</p>
        <Link
          href={`/services/${service.slug}`}
          className="mt-4 inline-flex text-sm font-semibold text-brand transition-colors hover:text-brand-dark"
        >
          Learn More →
        </Link>
      </div>
    </article>
  );
}