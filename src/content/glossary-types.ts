export type GlossaryEntry = {
  /** Lowercase letters, numbers and hyphens. Becomes the URL. */
  slug: string;
  /** Display name. Put the abbreviation last, e.g. "Open Interest (OI)". Sorted by this. */
  term: string;
  /** Other names people search for, e.g. ["OI"]. */
  aliases: string[];
  /** One sentence, 40 to 160 characters. Also used as the meta description. */
  shortDefinition: string;
  /** 2 to 5 paragraphs. Inline markup: **bold** and internal [label](/path) links only. */
  explanation: string[];
  /** A hypothetical example with the arithmetic shown. */
  example: string;
  /** Slugs of related glossary entries. */
  related: string[];
  /** IDs of related lessons, in the form "level/module/slug". */
  lessons: string[];
  /** Set true only after the entry has been written AND reviewed. */
  published: boolean;
  /** Required for published entries in production builds. */
  reviewedBy?: string;
  /** ISO date, YYYY-MM-DD. */
  updatedAt: string;
};

export type GlossaryListItem = {
  slug: string;
  term: string;
  aliases: string[];
  shortDefinition: string;
  letter: string;
};