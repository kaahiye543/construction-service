export const company = {
  name: "REDO Construction & Real Estate Company",
  legalName: "REDO CONSTRUCTION & REAL ESTATE COMPANY",
  shortName: "REDO",
  intro:
    "REDO Construction & Real Estate Company focuses on construction, renovation, design, and real estate services for residential and commercial projects.",
  tagline: "Construction, renovation and real estate expertise",
  hero: {
    headline: "Building Your Vision, Creating Your Future.",
    description:
      "REDO Construction & Real Estate Company delivers construction, renovation, design, and property solutions with professional staff and quality tools.",
  },
  about: {
    title: "About REDO",
    body: "REDO Construction & Real Estate Company brings together construction, building and renovation, interior and exterior design, painting and carpentry, landscaping, home maintenance, real estate services, and construction consulting. Our work is built around capable teams and the right tools for each job.",
  },
  cta: {
    title: "Ready to Start Your Next Project?",
    description:
      "Let's discuss your construction, renovation, or real estate requirements.",
    button: "Get in Touch",
  },
  logo: {
    src: "/redo-logo.jpg",
    width: 320,
    height: 92,
    alt: "REDO Construction and Real Estate Company logo",
  },
  copyrightYear: 2026,
} as const;

export type Service = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  image: string;
};

export const services: Service[] = [
  {
    slug: "painting-services",
    title: "Painting Services",
    summary: "Interior and exterior painting for homes and work sites.",
    description:
      "Our painting services cover interior and exterior surfaces with careful preparation and finishes suited to each space, from homes to active work sites.",
    image: "/images/painting.jpg",
  },
  {
    slug: "carpentry-services",
    title: "Carpentry Services",
    summary: "Woodwork, fittings, and repairs handled by carpentry staff.",
    description:
      "Carpentry covers woodwork, fittings, and repairs—custom elements, joinery, and structural wood details aligned with your project requirements.",
    image: "/images/carpentry.jpg",
  },
  {
    slug: "design-and-building",
    title: "Design and Building",
    summary: "Design paired with the building work that follows it.",
    description:
      "Design and building connects planning with execution so architectural intent carries through from concept to completed structure.",
    image: "/images/design.jpg",
  },
  {
    slug: "estimating-boq",
    title: "Estimating & BOQ",
    summary: "Quantities and cost estimates prepared as a bill of quantities.",
    description:
      "Estimating and bill of quantities (BOQ) work helps you understand scope, quantities, and cost structure before and during delivery.",
    image: "/images/estimating.jpg",
  },
  {
    slug: "landscape",
    title: "Landscape",
    summary: "Outdoor grounds shaped and finished around the property.",
    description:
      "Landscape services shape and finish outdoor areas around your property, integrating hardscape, planting, and practical use of the grounds.",
    image: "/images/landscape.jpg",
  },
  {
    slug: "home-renovation",
    title: "Home Renovation",
    summary: "Updates to an existing home, from one room to a full refresh.",
    description:
      "Home renovation refreshes existing spaces—from targeted room updates to broader improvements—while respecting the structure you already have.",
    image: "/images/renovation.jpg",
  },
  {
    slug: "home-maintenance",
    title: "Home Maintenance",
    summary: "Ongoing upkeep so a home stays in working order.",
    description:
      "Home maintenance keeps properties in working order with routine care and timely fixes that protect your investment over time.",
    image: "/images/maintenance.jpg",
  },
  {
    slug: "construction",
    title: "Construction",
    summary: "Building work carried out with professional staff and tools.",
    description:
      "Construction delivery draws on professional staff and quality tools to execute building work safely and to project requirements.",
    image: "/images/projects/redo-team-onsite.jpg",
  },
  {
    slug: "real-estate-construction-consulting",
    title: "Real Estate & Construction Consulting",
    summary:
      "Guidance for construction and real estate projects before and during delivery.",
    description:
      "Consulting support for construction and real estate decisions—scope, sequencing, and practical guidance before and during your project.",
    image: "/images/consulting.jpg",
  },
  {
    slug: "decoration",
    title: "Decoration",
    summary: "Finishing and decorative work once the structure is in place.",
    description:
      "Decoration and finishing work completes interiors and exteriors with attention to detail, materials, and the final character of each space.",
    image: "/images/decoration.jpg",
  },
];

/** Legacy two-column grouping for layouts that need balanced columns. */
export const serviceColumns: Service[][] = [
  services.slice(0, 5),
  services.slice(5, 10),
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export const whyChoose = [
  {
    title: "Professional staff",
    text: "Skilled teams across construction, renovation, design, and real estate services.",
  },
  {
    title: "High-quality tools",
    text: "Equipment and methods chosen to support accurate, dependable project delivery.",
  },
  {
    title: "Construction & renovation",
    text: "End-to-end building and renovation capability from planning support through execution.",
  },
  {
    title: "Quality focus",
    text: "Attention to project requirements, finishes, and the details that define a successful outcome.",
  },
] as const;

export const processSteps = [
  {
    step: "01",
    title: "Consultation",
    text: "We discuss your goals, scope, and constraints to understand what you need.",
  },
  {
    step: "02",
    title: "Planning & estimation",
    text: "We outline approach, timing, and estimates—including BOQ where applicable.",
  },
  {
    step: "03",
    title: "Design & preparation",
    text: "Design, specifications, and site preparation align the team before work begins.",
  },
  {
    step: "04",
    title: "Execution",
    text: "Construction, renovation, or specialty trades progress with professional staff on site.",
  },
  {
    step: "05",
    title: "Final inspection",
    text: "We review completed work with you to confirm requirements are met.",
  },
] as const;

export const strengths = whyChoose.slice(0, 2);

export const images = {
  hero: "/images/projects/redo-team-onsite.jpg",
  about: "/images/projects/redo-marketing-flyer.jpg",
  cta: "/images/projects/redo-apartment-g8.jpg",
} as const;

export const mainNav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact Us" },
] as const;

/** Contact details and social URLs — add only when provided by the company. */
export const contact = {
  email: "Redolcc@gmail.com",
  whatsapp: {
    /** Display number exactly as provided by REDO */
    display: "0615204045",
    /** International format for wa.me (252 + national number without leading 0) */
    international: "252615204045",
  },
  address: null as string | null,
  social: [] as { label: string; href: string }[],
};

export function getWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${contact.whatsapp.international}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export type InquiryMessageInput = {
  name: string;
  email: string;
  phone: string;
  serviceTitle: string;
  projectDescription: string;
};

/** Formats contact form fields into a WhatsApp message body. */
export function buildWhatsAppInquiryMessage(data: InquiryMessageInput): string {
  const lines = [
    "Hello REDO Construction & Real Estate,",
    "",
    "I would like to inquire about your services.",
    "",
    `Name: ${data.name.trim()}`,
    `Email: ${data.email.trim()}`,
  ];

  if (data.phone.trim()) {
    lines.push(`Phone: ${data.phone.trim()}`);
  }

  lines.push(
    `Service required: ${data.serviceTitle}`,
    "",
    "Project description:",
    data.projectDescription.trim(),
  );

  return lines.join("\n");
}