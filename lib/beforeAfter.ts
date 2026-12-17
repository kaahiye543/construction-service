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
    id: "renovation-01",
    title: "Interior refresh (demonstration layout)",
    description:
      "Replace these images with matching REDO before and after photos for a real project.",
    beforeSrc: "/images/before-after/renovation-before-01.jpg",
    afterSrc: "/images/before-after/renovation-after-01.jpg",
    beforeAlt: "Demonstration image representing a space before renovation",
    afterAlt: "Demonstration image representing a space after renovation",
    isDemonstration: true,
  },
];