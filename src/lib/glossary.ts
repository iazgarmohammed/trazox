import { glossaryEntries } from "@/content/glossary";
import type { GlossaryEntry, GlossaryListItem } from "@/content/glossary-types";
import type { Lesson } from "@/content/types";
import { getLessonHref, getLessonId, publishedLessons } from "./lessons";
import { slugify } from "./slugify";

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

const STATIC_PATHS = [
  "/",
  "/learn",
  "/learn/beginner",
  "/learn/intermediate",
  "/learn/advanced",
  "/learn/expert",
  "/learn/specialisations",
  "/resources/glossary",
];

type Banned = { pattern: RegExp; reason: string; allowAfter?: RegExp };

// Duplicated from content-rules.ts. Merge in Module 15.
const BANNED: Banned[] = [
  { pattern: /\brisk[- ]free\b/i, reason: "implies there is no risk" },
  { pattern: /\bsure[- ]?shot\b/i, reason: "promises a certain outcome" },
  { pattern: /\b(?:cannot|can't|can not) lose\b/i, reason: "promises a certain outcome" },
  { pattern: /\beasy money\b/i, reason: "promotional language" },
  { pattern: /\bget rich\b/i, reason: "promotional language" },
  { pattern: /\b100% (?:accurate|safe|profit)\b/i, reason: "absolute claim" },
  {
    pattern: /\bguaranteed (?:profits?|returns?|income|gains?)\b/i,
    reason: "implies guaranteed results",
    allowAfter: /\b(?:no|not|never|without)\s$/i,
  },
  { pattern: /\byou (?:should|must) (?:buy|sell)\b/i, reason: "reads as a recommendation" },
  { pattern: /\bwe recommend (?:buying|selling)\b/i, reason: "reads as a recommendation" },
  { pattern: /\b(?:TODO|TBD|FIXME|lorem ipsum)\b/i, reason: "placeholder text" },
];

export function getGlossaryLetter(term: string): string {
  const first = term.trim().charAt(0).toUpperCase();
  return /^[A-Z]$/.test(first) ? first : "#";
}

function buildAllowedPaths(published: GlossaryEntry[]): Set<string> {
  const paths = new Set<string>(STATIC_PATHS);
  for (const lesson of publishedLessons) {
    paths.add(`/learn/${lesson.level}/${lesson.module}`);
    paths.add(getLessonHref(lesson));
  }
  for (const entry of published) {
    paths.add(`/resources/glossary/${entry.slug}`);
  }
  return paths;
}

function validateGlossary(list: GlossaryEntry[]): string[] {
  const problems: string[] = [];
  const slugs = new Set<string>();
  const terms = new Set<string>();
  const publishedEntries = list.filter((entry) => entry.published);
  const publishedSlugs = new Set(publishedEntries.map((entry) => entry.slug));
  const publishedLessonIds = new Set(publishedLessons.map((lesson) => getLessonId(lesson)));
  const allowedPaths = buildAllowedPaths(publishedEntries);

  for (const entry of list) {
    const where = `glossary/${entry.slug || "(no slug)"}`;
    const fail = (message: string) => {
      problems.push(`${where}: ${message}`);
    };

    if (!entry.slug || slugify(entry.slug) !== entry.slug) {
      fail("slug must be lowercase letters, numbers and hyphens only");
    }
    if (slugs.has(entry.slug)) fail("duplicate slug");
    slugs.add(entry.slug);

    const termKey = entry.term.trim().toLowerCase();
    if (terms.has(termKey)) fail("duplicate term");
    terms.add(termKey);

    // Drafts may be incomplete. Everything below applies to published entries.
    if (!entry.published) continue;

    if (getGlossaryLetter(entry.term) === "#") {
      fail("term must start with a letter A to Z");
    }
    if (entry.shortDefinition.length < 40 || entry.shortDefinition.length > 160) {
      fail(`shortDefinition must be 40 to 160 characters (found ${entry.shortDefinition.length})`);
    }
    if (entry.explanation.length < 2 || entry.explanation.length > 5) {
      fail(`explanation needs 2 to 5 paragraphs (found ${entry.explanation.length})`);
    }
    if (entry.explanation.some((paragraph) => !paragraph.trim())) {
      fail("explanation contains an empty paragraph");
    }
    const words = entry.explanation.join(" ").split(/\s+/).filter(Boolean).length;
    if (words < 60) fail(`explanation has only ${words} words (minimum 60)`);
    if (entry.example.trim().length < 40) fail("example is missing or too short");
    if (!DATE_PATTERN.test(entry.updatedAt)) fail("updatedAt must look like 2026-12-07");

    for (const slug of entry.related) {
      if (slug === entry.slug) fail("an entry cannot be related to itself");
      else if (!publishedSlugs.has(slug)) {
        fail(`related term "${slug}" does not exist or is not published`);
      }
    }
    for (const id of entry.lessons) {
      if (!publishedLessonIds.has(id)) {
        fail(`related lesson "${id}" does not exist or is not published`);
      }
    }

    const text = [
      entry.term,
      ...entry.aliases,
      entry.shortDefinition,
      ...entry.explanation,
      entry.example,
    ];
    for (const piece of text) {
      for (const rule of BANNED) {
        const match = rule.pattern.exec(piece);
        if (!match) continue;
        if (
          rule.allowAfter &&
          rule.allowAfter.test(piece.slice(Math.max(0, match.index - 8), match.index))
        ) {
          continue;
        }
        fail(`"${match[0]}" ${rule.reason}`);
      }
      for (const link of piece.matchAll(/\]\(([^)]*)\)/g)) {
        const target = link[1];
        if (!target.startsWith("/")) {
          fail(`link "${target}" is not internal and will not render as a link`);
          continue;
        }
        const path = target.split("#")[0].split("?")[0].replace(/\/+$/, "") || "/";
        if (!allowedPaths.has(path)) {
          fail(`link "${target}" points to a page that is not published`);
        }
      }
    }

    if (process.env.NODE_ENV === "production" && !entry.reviewedBy?.trim()) {
      fail("published entries must have reviewedBy set before a production build");
    }
  }

  return problems;
}

const problems = validateGlossary(glossaryEntries);
if (problems.length > 0) {
  throw new Error(`Invalid glossary content:\n- ${problems.join("\n- ")}`);
}

export const publishedGlossary: GlossaryEntry[] = glossaryEntries
  .filter((entry) => entry.published)
  .sort((a, b) => a.term.localeCompare(b.term, "en", { sensitivity: "base" }));

export function getGlossaryEntry(slug: string): GlossaryEntry | undefined {
  return publishedGlossary.find((entry) => entry.slug === slug);
}

export function getGlossaryListItems(): GlossaryListItem[] {
  return publishedGlossary.map((entry) => ({
    slug: entry.slug,
    term: entry.term,
    aliases: entry.aliases,
    shortDefinition: entry.shortDefinition,
    letter: getGlossaryLetter(entry.term),
  }));
}

export function getRelatedTerms(entry: GlossaryEntry): GlossaryEntry[] {
  return entry.related
    .map((slug) => publishedGlossary.find((candidate) => candidate.slug === slug))
    .filter((candidate): candidate is GlossaryEntry => candidate !== undefined);
}

export function getEntryLessons(entry: GlossaryEntry): Lesson[] {
  return entry.lessons
    .map((id) => publishedLessons.find((lesson) => getLessonId(lesson) === id))
    .filter((lesson): lesson is Lesson => lesson !== undefined);
}
