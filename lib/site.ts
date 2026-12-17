export const company = {
  name: "REDO CONSTRUCTION & REAL ESTATE COMPANY",
  shortName: "REDO",
  intro:
    "REDO Construction & Real Estate Company provides construction, renovation, design and real estate services.",
  tagline: "Construction, renovation and real estate expertise",
};

export type Service = {
  title: string;
  summary: string;
};

/** Ten core services arranged in two balanced columns. */
export const serviceColumns: Service[][] = [
  [
    {
      title: "Painting Services",
      summary: "Interior and exterior painting for homes and work sites.",
    },
    {
      title: "Carpentry Services",
      summary: "Woodwork, fittings, and repairs handled by carpentry staff.",
    },
    {
      title: "Design and Building",
      summary: "Design paired with the building work that follows it.",
    },
    {
      title: "Estimating & BOQ",
      summary: "Quantities and cost estimates prepared as a bill of quantities.",
    },
    {
      title: "Landscape",
      summary: "Outdoor grounds shaped and finished around the property.",
    },
  ],
  [
    {
      title: "Home Renovation",
      summary: "Updates to an existing home, from one room to a full refresh.",
    },
    {
      title: "Home Maintenance",
      summary: "Ongoing upkeep so a home stays in working order.",
    },
    {
      title: "Construction",
      summary: "Building work carried out with professional staff and tools.",
    },
    {
      title: "Real Estate & Construction Consulting",
      summary: "Guidance for construction and real estate projects before and during delivery.",
    },
    {
      title: "Decoration",
      summary: "Finishing and decorative work once the structure is in place.",
    },
  ],
];

export const strengths = [
  {
    title: "Professional staff",
    text: "People who know the trade, from painting and carpentry through to construction and consulting.",
  },
  {
    title: "High quality tools",
    text: "The equipment behind the work, so each service can be carried out properly.",
  },
];
