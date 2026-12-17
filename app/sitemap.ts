import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/metadata";
import { services } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  const staticRoutes = ["", "/about", "/services", "/projects", "/contact"];

  return [
    ...staticRoutes.map((path) => ({
      url: `${base}${path || "/"}`,
    })),
    ...services.map((service) => ({
      url: `${base}/services/${service.slug}`,
    })),
  ];
}