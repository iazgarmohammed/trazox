import type { Faq } from "./faqs";
import type { LessonSection } from "./types";

export const articleCategories = [
  { slug: "basics", label: "Market Basics" },
  { slug: "indices", label: "Indices" },
  { slug: "derivatives", label: "Futures and Options" },
  { slug: "technical-analysis", label: "Technical Analysis" },
  { slug: "risk-and-psychology", label: "Risk and Psychology" },
  { slug: "trading-styles", label: "Trading Styles" },
] as const;

export type ArticleCategorySlug = (typeof articleCategories)[number]["slug"];

export type Article = {
  /** Lowercase letters, numbers and hyphens. Becomes the URL. */
  slug: string;
  title: string;
  /** Meta description, 40 to 160 characters. */
  description: string;
  category: ArticleCategorySlug;
  /** 2 to 8 search keywords. Used by the article search box. */
  tags: string[];
  /** Featured articles are highlighted on the listing page (max 3 are shown). */
  featured: boolean;
  /** Opening summary. Plain text only: no markup or links. */
  intro: string;
  sections: LessonSection[];
  keyTakeaways: string[];
  faqs: Faq[];
  /** Slugs of related articles. */
  related: string[];
  /** IDs of related lessons, in the form "level/module/slug". */
  lessons: string[];
  /** Set true only after the article has been written AND reviewed. */
  published: boolean;
  /** Required for published articles in production builds. */
  reviewedBy?: string;
  /** ISO dates, YYYY-MM-DD. */
  publishedAt: string;
  updatedAt: string;
};

export type ArticleListItem = {
  slug: string;
  title: string;
  description: string;
  category: ArticleCategorySlug;
  categoryLabel: string;
  tags: string[];
  featured: boolean;
  readingMinutes: number;
  publishedAt: string;
};

export type CategoryCount = {
  slug: ArticleCategorySlug;
  label: string;
  count: number;
};