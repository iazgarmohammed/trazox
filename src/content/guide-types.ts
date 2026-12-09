import type { Faq } from "./faqs";
import type { LessonSection } from "./types";

export type GuideReadingStep = {
  /** ID of a lesson, in the form "level/module/slug". */
  lesson: string;
  /** One sentence on why this lesson comes at this point. */
  why: string;
};

export type Guide = {
  /** Lowercase letters, numbers and hyphens. Becomes the URL. */
  slug: string;
  title: string;
  /** Meta description, 40 to 160 characters. */
  description: string;
  /** Opening summary. Plain text only: no markup or links. */
  intro: string;
  /** Who the guide is for, 20 to 200 characters. */
  audience: string;
  sections: LessonSection[];
  keyTakeaways: string[];
  /** The lessons to read, in order. 4 to 12 entries. */
  readingPath: GuideReadingStep[];
  faqs: Faq[];
  /** Slugs of related guides. */
  related: string[];
  /**
   * Optional. Path of a real PDF in /public, e.g. "/guides/risk-management.pdf".
   * The build fails if the file does not exist, and no button shows without it.
   */
  pdf?: string;
  /** Set true only after the guide has been written AND reviewed. */
  published: boolean;
  /** Required for published guides in production builds. */
  reviewedBy?: string;
  /** ISO dates, YYYY-MM-DD. */
  publishedAt: string;
  updatedAt: string;
};

export type GuideListItem = {
  slug: string;
  title: string;
  description: string;
  audience: string;
  readingMinutes: number;
  hasPdf: boolean;
  updatedAt: string;
};