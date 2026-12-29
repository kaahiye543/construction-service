export type ProjectCategory =
  | "construction"
  | "renovation"
  | "interior-design"
  | "exterior-design"
  | "landscaping"
  | "real-estate";

export type PortfolioProject = {
  id: string;
  title: string;
  summary: string;
  category: ProjectCategory;
  /** Only include when the company has supplied location text. */
  location?: string;
  coverImage: string;
  images: string[];
  featured?: boolean;
};

export const projectCategoryLabels: Record<ProjectCategory, string> = {
  construction: "Construction",
  renovation: "Renovation",
  "interior-design": "Interior Design",
  "exterior-design": "Exterior Design",
  landscaping: "Landscaping",
  "real-estate": "Real Estate",
};

/** REDO project gallery — imagery supplied by the company (renders and site photography). */
export const portfolioProjects: PortfolioProject[] = [
  {
    id: "redo-apartment-g8",
    title: "G+8 Residential Apartment Building",
    summary:
      "Nine-floor apartment building design (14.00 m × 19.50 m footprint, 3.80 m floor height) prepared by REDO for modern residential living.",
    category: "construction",
    location: "Mogadishu, Somalia",
    coverImage: "/images/projects/redo-apartment-g8.jpg",
    images: ["/images/projects/redo-apartment-g8.jpg"],
    featured: true,
  },
  {
    id: "redo-residence-duplex",
    title: "Modern Duplex Residence",
    summary:
      "Contemporary twin-unit residence with shared entry porch, patterned hardscape, and rooftop terrace — REDO design and building visualization.",
    category: "exterior-design",
    location: "Mogadishu, Somalia",
    coverImage: "/images/projects/redo-residence-duplex-front.jpg",
    images: ["/images/projects/redo-residence-duplex-front.jpg"],
    featured: true,
  },
  {
    id: "redo-residence-modern-entry",
    title: "Residential Villa — Front Elevation",
    summary:
      "Single-story villa layout with decorative facade panels, arched entry doors, and integrated landscape — REDO architectural visualization.",
    category: "exterior-design",
    coverImage: "/images/projects/redo-residence-modern-entry.jpg",
    images: ["/images/projects/redo-residence-modern-entry.jpg"],
    featured: true,
  },
  {
    id: "redo-residence-orange-roof",
    title: "Villa with Tiled Roof & Terrace",
    summary:
      "Residential design combining tiled roof forms, terrace railing, and checkerboard paving — developed by REDO Construction & Real Estate.",
    category: "construction",
    coverImage: "/images/projects/redo-residence-orange-roof.jpg",
    images: ["/images/projects/redo-residence-orange-roof.jpg"],
    featured: true,
  },
  {
    id: "redo-residence-aerial",
    title: "Villa — Aerial View",
    summary:
      "Alternate angle of REDO’s villa design showing roof terraces, entry steps, and site landscaping in context.",
    category: "exterior-design",
    coverImage: "/images/projects/redo-residence-aerial.jpg",
    images: ["/images/projects/redo-residence-aerial.jpg"],
    featured: false,
  },
  {
    id: "redo-team-onsite",
    title: "Professional Team on Site",
    summary:
      "REDO staff coordinating construction and real estate delivery with clients on an active project site.",
    category: "construction",
    location: "Mogadishu, Somalia",
    coverImage: "/images/projects/redo-team-onsite.jpg",
    images: ["/images/projects/redo-team-onsite.jpg"],
    featured: true,
  },
  {
    id: "redo-marketing-overview",
    title: "Building the Future — REDO Services",
    summary:
      "Residential and commercial building, architectural design, real estate development, and construction services with quality work and on-time delivery.",
    category: "real-estate",
    location: "Mogadishu, Somalia",
    coverImage: "/images/projects/redo-marketing-flyer.jpg",
    images: ["/images/projects/redo-marketing-flyer.jpg"],
    featured: false,
  },
];

export function getFeaturedProjects(limit = 3): PortfolioProject[] {
  return portfolioProjects
    .filter((p) => p.featured !== false)
    .slice(0, limit);
}

export function getUsedCategories(
  projects: PortfolioProject[] = portfolioProjects,
): ProjectCategory[] {
  const set = new Set(projects.map((p) => p.category));
  return (Object.keys(projectCategoryLabels) as ProjectCategory[]).filter(
    (c) => set.has(c),
  );
}

export function filterProjectsByCategory(
  category: ProjectCategory | "all",
  projects: PortfolioProject[] = portfolioProjects,
): PortfolioProject[] {
  if (category === "all") return projects;
  return projects.filter((p) => p.category === category);
}