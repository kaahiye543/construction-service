import type { Metadata } from "next";
import { company } from "@/lib/site";

const defaultDescription = company.hero.description;

export function getSiteUrl(): string {
  return process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "http://localhost:3000";
}

type PageMetadataInput = {
  title?: string;
  description?: string;
  path?: string;
};

export function createPageMetadata({
  title,
  description = defaultDescription,
  path = "",
}: PageMetadataInput = {}): Metadata {
  const siteUrl = getSiteUrl();
  const url = `${siteUrl}${path}`;
  const pageTitle = title ? `${title} | ${company.shortName}` : company.legalName;

  return {
    title: pageTitle,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_US",
      url,
      siteName: company.name,
      title: pageTitle,
      description,
      images: [
        {
          url: `${siteUrl}${company.logo.src}`,
          width: company.logo.width,
          height: company.logo.height,
          alt: company.logo.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description,
      images: [`${siteUrl}${company.logo.src}`],
    },
  };
}