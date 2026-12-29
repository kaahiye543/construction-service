export type BeforeAfterPair = {
  id: string;
  title: string;
  description?: string;
  beforeSrc: string;
  afterSrc: string;
  beforeAlt: string;
  afterAlt: string;
  /** When true, UI shows that imagery is illustrative until REDO supplies project photos. */
  isDemonstration: boolean;
};

export const beforeAfterSection = {
  eyebrow: "Renovation results",
  title: "Transformations That Make a Difference",
  description:
    "Explore the difference thoughtful design, skilled workmanship, and quality construction can make.",
  disclaimer:
    "Demonstration comparisons use site photography for layout preview only until paired REDO before/after project images are provided.",
} as const;

/**
 * Add pairs under public/images/before-after/ and list them here.
 * Set isDemonstration: false only for verified REDO project photography.
 */
export const beforeAfterPairs: BeforeAfterPair[] = [
  {
    id: "redo-site-to-design",
    title: "Site coordination and completed design",
    description:
      "REDO team on site paired with a finished building visualization from REDO design services.",
    beforeSrc: "/images/projects/redo-team-onsite.jpg",
    afterSrc: "/images/projects/redo-apartment-g8.jpg",
    beforeAlt: "REDO professional team coordinating work on a construction site",
    afterAlt: "REDO architectural visualization of a completed apartment building design",
    isDemonstration: true,
  },
];