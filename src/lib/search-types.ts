export type SearchType = "lesson" | "glossary" | "article" | "market" | "guide";

export type SearchItem = {
  type: SearchType;
  title: string;
  description: string;
  href: string;
  /** Short context line, e.g. "Beginner · Bid, Ask and Spread". */
  meta: string;
  /** Extra words people may search for. */
  keywords: string[];
};