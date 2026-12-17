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

/** Add verified REDO projects here. Do not invent projects or imagery. */
// export const portfolioProjects: PortfolioProject[] = [];

export const portfolioProjects: PortfolioProject[] = [
  {
    id: "project-1",
    title: "Modern Residential Villa",
    summary:
      "A contemporary residential villa concept featuring modern architecture, functional spaces, and elegant exterior finishes.",
    category: "construction",
    coverImage: "/images/projects/modern-villa.jpg",
    images: ["/images/projects/modern-villa.jpg"],
    featured: true,
  },
  {
    id: "project-2",
    title: "Luxury Home Renovation",
    summary:
      "A residential renovation concept focused on improving interior layouts, finishes, lighting, and overall comfort.",
    category: "renovation",
    coverImage: "/images/projects/luxury-renovation.jpg",
    images: ["/images/projects/luxury-renovation.jpg"],
    featured: true,
  },
  {
    id: "project-3",
    title: "Commercial Office Building",
    summary:
      "A modern commercial building concept designed to provide functional office spaces and a professional working environment.",
    category: "construction",
    coverImage: "/images/projects/office-building.jpg",
    images: ["/images/projects/office-building.jpg"],
    featured: true,
  },
  {
    id: "project-4",
    title: "Contemporary Interior Design",
    summary:
      "An elegant interior design concept combining balanced colors, modern furniture, and practical space planning.",
    category: "interior-design",
    coverImage: "/images/projects/interior-design.jpg",
    images: ["/images/projects/interior-design.jpg"],
    featured: true,
  },
  {
    id: "project-5",
    title: "Kitchen Remodeling",
    summary:
      "A kitchen renovation concept featuring modern cabinetry, improved storage, quality finishes, and functional design.",
    category: "renovation",
    coverImage: "/images/projects/kitchen-remodel.jpg",
    images: ["/images/projects/kitchen-remodel.jpg"],
    featured: false,
  },
  {
    id: "project-6",
    title: "Residential Apartment Complex",
    summary:
      "A multi-unit residential development concept designed around comfortable living spaces and practical layouts.",
    category: "construction",
    coverImage: "/images/projects/apartment-complex.jpg",
    images: ["/images/projects/apartment-complex.jpg"],
    featured: true,
  },
  {
    id: "project-7",
    title: "Modern Bathroom Renovation",
    summary:
      "A bathroom transformation concept incorporating modern fixtures, elegant tiles, and efficient space utilization.",
    category: "renovation",
    coverImage: "/images/projects/bathroom-renovation.jpg",
    images: ["/images/projects/bathroom-renovation.jpg"],
    featured: false,
  },
  {
    id: "project-8",
    title: "Landscape & Garden Design",
    summary:
      "A landscape design concept combining greenery, outdoor pathways, and attractive recreational spaces.",
    category: "landscaping",
    coverImage: "/images/projects/landscape-garden.jpg",
    images: ["/images/projects/landscape-garden.jpg"],
    featured: false,
  },
  {
    id: "project-9",
    title: "Residential Building Exterior",
    summary:
      "A modern exterior design concept emphasizing architectural details, attractive facades, and durable finishes.",
    category: "exterior-design",
    coverImage: "/images/projects/building-exterior.jpg",
    images: ["/images/projects/building-exterior.jpg"],
    featured: false,
  },
  {
    id: "project-10",
    title: "Retail Shop Development",
    summary:
      "A commercial retail space concept designed for customer accessibility, product presentation, and efficient operations.",
    category: "construction",
    coverImage: "/images/projects/retail-shop.jpg",
    images: ["/images/projects/retail-shop.jpg"],
    featured: false,
  },
  {
    id: "project-11",
    title: "Office Interior Renovation",
    summary:
      "An office renovation concept focused on productive workspaces, modern interiors, and improved functionality.",
    category: "renovation",
    coverImage: "/images/projects/office-renovation.jpg",
    images: ["/images/projects/office-renovation.jpg"],
    featured: false,
  },
  {
    id: "project-12",
    title: "Real Estate Development Concept",
    summary:
      "A real estate development concept showcasing property planning, architectural coordination, and investment potential.",
    category: "real-estate",
    coverImage: "/images/projects/real-estate.jpg",
    images: ["/images/projects/real-estate.jpg"],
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