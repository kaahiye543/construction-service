import type { Metadata } from "next";
import { company } from "@/lib/site";

const defaultDescription = company.hero.description;

/** Production URL for SEO. Uses your env override, then Vercel system URLs, then localhost. */
export function getSiteUrl(): string {
  const custom = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/$/, "");
  if (custom) return custom;

  const vercelProduction = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim().replace(
    /\/$/,
    "",
  );
  if (vercelProduction) {
    return vercelProduction.startsWith("http")
      ? vercelProduction
      : `https://${vercelProduction}`;
  }

  const vercelDeploy = process.env.VERCEL_URL?.trim().replace(/\/$/, "");
  if (vercelDeploy) {
    return vercelDeploy.startsWith("http")
      ? vercelDeploy
      : `https://${vercelDeploy}`;
  }

  const netlify = process.env.URL?.trim().replace(/\/$/, "");
  if (netlify) {
    return netlify.startsWith("http") ? netlify : `https://${netlify}`;
  }

  return "http://localhost:3000";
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