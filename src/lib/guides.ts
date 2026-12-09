import fs from "node:fs";
import path from "node:path";
import type { Guide, GuideListItem } from "@/content/guide-types";
import { guideEntries } from "@/content/library/guides";
import type { Lesson } from "@/content/types";
import {
  baseAllowedPaths,
  blockStrings,
  checkText,
  collectStrings,
  countWords,
  DATE_PATTERN,
  validateBlock,
} from "./content-checks";
import type { TocItem } from "./lesson-nav";
import { getLessonId, publishedLessons } from "./lessons";
import { publishedMarkets } from "./markets";
import { slugify } from "./slugify";

/** Floor against stub guides. Real guides should be 1,800 to 3,000 words. */
const MIN_SECTION_WORDS = 900;

/** Section headings that would collide with ids the guide page creates itself. */
const RESERVED_SECTION_IDS = new Set([
  "key-takeaways",
  "faqs",
  "reading-path",
  "related-guides",
  "guide-body",
]);

function sectionStrings(guide: Guide): string[] {
  return guide.sections.flatMap((section) => [
    section.heading,
    ...section.blocks.flatMap(blockStrings),
  ]);
}

/** 200 words per minute. Deliberately slow, because this is technical text. */
export function getGuideReadingMinutes(guide: Guide): number {
  const words = countWords([
    guide.intro,
    ...sectionStrings(guide),
    ...guide.keyTakeaways,
    ...guide.readingPath.map((step) => step.why),
    ...guide.faqs.flatMap((f) => [f.question, f.answer]),
  ]);
  return Math.max(1, Math.ceil(words / 200));
}

function validateGuides(list: Guide[]): string[] {
  const problems: string[] = [];
  const slugs = new Set<string>();
  const published = list.filter((guide) => guide.published);
  const publishedSlugs = new Set(published.map((guide) => guide.slug));
  const publishedLessonIds = new Set(publishedLessons.map((lesson) => getLessonId(lesson)));

  const allowedPaths = baseAllowedPaths();
  for (const market of publishedMarkets) allowedPaths.add(`/markets/${market.slug}`);
  for (const guide of published) allowedPaths.add(`/resources/guides/${guide.slug}`);

  for (const guide of list) {
    const where = `guide/${guide.slug || "(no slug)"}`;
    const fail = (message: string) => {
      problems.push(`${where}: ${message}`);
    };

    if (!guide.slug || slugify(guide.slug) !== guide.slug) {
      fail("slug must be lowercase letters, numbers and hyphens only");
    }
    if (slugs.has(guide.slug)) fail("duplicate slug");
    slugs.add(guide.slug);

    // Drafts may be incomplete. Everything below applies to published guides.
    if (!guide.published) continue;

    if (!guide.title.trim()) fail("title is empty");
    if (guide.description.length < 40 || guide.description.length > 160) {
      fail(`description must be 40 to 160 characters (found ${guide.description.length})`);
    }
    if (guide.audience.length < 20 || guide.audience.length > 200) {
      fail(`audience must be 20 to 200 characters (found ${guide.audience.length})`);
    }
    if (!guide.intro.trim()) fail("intro is empty");
    if (/\*\*|\]\(/.test(guide.intro)) fail("intro must be plain text (no bold or links)");
    if (!DATE_PATTERN.test(guide.publishedAt) || !DATE_PATTERN.test(guide.updatedAt)) {
      fail("publishedAt and updatedAt must look like 2026-12-09");
    } else if (guide.updatedAt < guide.publishedAt) {
      fail("updatedAt cannot be earlier than publishedAt");
    }

    if (guide.sections.length < 4) fail(`sections: expected at least 4, found ${guide.sections.length}`);
    if (guide.keyTakeaways.length < 4) fail("keyTakeaways: expected at least 4");
    if (guide.faqs.length < 2) fail("faqs: expected at least 2");
    if (guide.readingPath.length < 4 || guide.readingPath.length > 12) {
      fail(`readingPath: expected 4 to 12 lessons, found ${guide.readingPath.length}`);
    }

    const sectionIds = new Set<string>();
    for (const section of guide.sections) {
      const id = slugify(section.heading);
      if (!id) fail("a section has an empty heading");
      if (sectionIds.has(id)) fail(`duplicate section heading "${section.heading}"`);
      sectionIds.add(id);
      if (RESERVED_SECTION_IDS.has(id)) {
        fail(`section heading "${section.heading}" is reserved by the guide page`);
      }
      if (section.blocks.length === 0) fail(`section "${section.heading}" has no content`);
      for (const block of section.blocks) {
        validateBlock(block, `section "${section.heading}"`, fail);
      }
    }

    const words = countWords(sectionStrings(guide));
    if (words < MIN_SECTION_WORDS) {
      fail(`sections contain only ${words} words (minimum ${MIN_SECTION_WORDS}). Write a real guide, not a stub`);
    }

    const pathIds = new Set<string>();
    for (const step of guide.readingPath) {
      if (!publishedLessonIds.has(step.lesson)) {
        fail(`reading path lesson "${step.lesson}" does not exist or is not published`);
      }
      if (pathIds.has(step.lesson)) fail(`reading path lists "${step.lesson}" twice`);
      pathIds.add(step.lesson);
      if (step.why.trim().length < 10) fail(`reading path entry "${step.lesson}" needs a reason`);
    }

    for (const slug of guide.related) {
      if (slug === guide.slug) fail("a guide cannot be related to itself");
      else if (!publishedSlugs.has(slug)) {
        fail(`related guide "${slug}" does not exist or is not published`);
      }
    }

    if (guide.pdf !== undefined) {
      if (!/^\/guides\/[a-z0-9-]+\.pdf$/.test(guide.pdf)) {
        fail('pdf must look like "/guides/name.pdf"');
      } else if (!fs.existsSync(path.join(process.cwd(), "public", guide.pdf))) {
        fail(`pdf file "public${guide.pdf}" does not exist`);
      }
    }

    checkText(
      collectStrings([
        guide.title,
        guide.description,
        guide.intro,
        guide.audience,
        guide.sections,
        guide.keyTakeaways,
        guide.readingPath.map((step) => step.why),
        guide.faqs,
      ]),
      allowedPaths,
      fail,
    );

    if (process.env.NODE_ENV === "production" && !guide.reviewedBy?.trim()) {
      fail("published guides must have reviewedBy set before a production build");
    }
  }

  return problems;
}

const problems = validateGuides(guideEntries);
if (problems.length > 0) {
  throw new Error(`Invalid guide content:\n- ${problems.join("\n- ")}`);
}

export const publishedGuides: Guide[] = guideEntries
  .filter((guide) => guide.published)
  .sort((a, b) => a.title.localeCompare(b.title, "en", { sensitivity: "base" }));

export function getGuide(slug: string): Guide | undefined {
  return publishedGuides.find((guide) => guide.slug === slug);
}

export function toGuideListItem(guide: Guide): GuideListItem {
  return {
    slug: guide.slug,
    title: guide.title,
    description: guide.description,
    audience: guide.audience,
    readingMinutes: getGuideReadingMinutes(guide),
    hasPdf: Boolean(guide.pdf),
    updatedAt: guide.updatedAt,
  };
}

export function getRelatedGuides(guide: Guide): Guide[] {
  return guide.related
    .map((slug) => publishedGuides.find((candidate) => candidate.slug === slug))
    .filter((candidate): candidate is Guide => candidate !== undefined);
}

export function getGuideReadingPath(guide: Guide): { lesson: Lesson; why: string }[] {
  return guide.readingPath
    .map((step) => ({
      lesson: publishedLessons.find((lesson) => getLessonId(lesson) === step.lesson),
      why: step.why,
    }))
    .filter((entry): entry is { lesson: Lesson; why: string } => entry.lesson !== undefined);
}

/** Entries for the "On this page" navigation. Order must match the page. */
export function getGuideTocItems(guide: Guide): TocItem[] {
  return [
    ...guide.sections.map((section) => ({ id: slugify(section.heading), label: section.heading })),
    { id: "key-takeaways", label: "Key takeaways" },
    { id: "reading-path", label: "Lessons to read, in order" },
    { id: "faqs", label: "Frequently asked questions" },
    ...(getRelatedGuides(guide).length > 0
      ? [{ id: "related-guides", label: "Related guides" }]
      : []),
  ];
}