import type { LessonSection } from "./types";

export const legalSlugs = [
  "privacy-policy",
  "terms",
  "educational-disclaimer",
  "risk-disclosure",
  "cookie-policy",
] as const;

export type LegalSlug = (typeof legalSlugs)[number];

export type LegalDocument = {
  /** Also the URL: /privacy-policy, /terms and so on. */
  slug: LegalSlug;
  title: string;
  /** Meta description, 40 to 160 characters. */
  description: string;
  /** Plain text, no markup. */
  intro: string;
  sections: LessonSection[];
  /** ISO date, YYYY-MM-DD. Shown as "Last updated". */
  updatedAt: string;
  /**
   * Fill in only after qualified Indian securities and data-protection
   * counsel has reviewed the page. While empty, the page shows a public
   * "Draft pending legal review" banner and is hidden from search engines.
   */
  internallyReviewedBy?: string;
  reviewedBy?: string;
};