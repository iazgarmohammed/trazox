import type { Faq } from "./faqs";
import type { ContentBlock, GlossaryTerm } from "./types";

export type MarketGroupSlug = "exchanges" | "indices" | "segments";

export type MarketGroup = {
  slug: MarketGroupSlug;
  label: string;
  description: string;
};

/** The planned market pages. Titles live here, so a page and its card cannot disagree. */
export type MarketPlanEntry = {
  slug: string;
  title: string;
  group: MarketGroupSlug;
  /** True for markets built on futures, options or other leveraged contracts. Shows a risk warning. */
  derivatives: boolean;
  /** One line shown on the /markets card. */
  summary: string;
};

export type MarketConcept = { title: string; text: string };

export type Market = {
  /** Must match a slug in markets-plan.ts. */
  slug: string;
  /** Meta description, 40 to 160 characters. */
  description: string;
  /** Introduction. Plain text only: no markup or links. */
  intro: string;
  /** 1 to 3 sentences. Inline markup: **bold** and internal links only. */
  definition: string;
  howItWorks: ContentBlock[];
  concepts: MarketConcept[];
  terminology: GlossaryTerm[];
  faqs: Faq[];
  /** IDs of related lessons, in the form "level/module/slug". */
  lessons: string[];
  /** Slugs of related market pages. */
  related: string[];
  /** Set true only after the page has been written AND reviewed. */
  published: boolean;
  /** Required for published pages in production builds. */
  reviewedBy?: string;
  /** ISO date, YYYY-MM-DD. */
  updatedAt: string;
};