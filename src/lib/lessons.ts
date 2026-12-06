import { lessons as allLessons } from "@/content/lessons";
import { modulesByLevel } from "@/content/modules";
import { specialisations } from "@/content/specialisations";
import type { ContentBlock, Lesson } from "@/content/types";
import { isModuleLevel, levelSlugs, type LevelSlug } from "./learning-levels";
import { slugify } from "./slugify";

/* ------------------------------------------------------------------ */
/* Identity and modules                                                */
/* ------------------------------------------------------------------ */

export function getLessonId(
  lesson: Pick<Lesson, "level" | "module" | "slug">,
): string {
  return `${lesson.level}/${lesson.module}/${lesson.slug}`;
}

export function getLessonHref(
  lesson: Pick<Lesson, "level" | "module" | "slug">,
): string {
  return `/learn/${lesson.level}/${lesson.module}/${lesson.slug}`;
}

export type ModuleInfo = {
  slug: string;
  title: string;
  level: LevelSlug;
  order: number;
  description?: string;
};

export function getModuleInfo(
  level: LevelSlug,
  slug: string,
): ModuleInfo | undefined {
  if (isModuleLevel(level)) {
    const found = modulesByLevel[level].find((entry) => entry.slug === slug);
    if (!found) return undefined;
    return { slug: found.slug, title: found.title, level, order: found.order };
  }
  const index = specialisations.findIndex((path) => path.slug === slug);
  if (index === -1) return undefined;
  const path = specialisations[index];
  return {
    slug: path.slug,
    title: path.title,
    level,
    order: index + 1,
    description: path.description,
  };
}

/* ------------------------------------------------------------------ */
/* Reading time                                                        */
/* ------------------------------------------------------------------ */

function blockText(block: ContentBlock): string[] {
  switch (block.type) {
    case "paragraph":
    case "subheading":
      return [block.text];
    case "list":
      return block.items;
    case "formula":
      return [
        block.name,
        block.expression,
        ...block.variables.flatMap((v) => [v.symbol, v.meaning]),
      ];
    case "example":
      return [
        block.title,
        block.scenario,
        ...block.steps.flatMap((s) => [s.label, s.detail]),
        block.interpretation,
      ];
    case "callout":
      return [block.title ?? "", block.text];
    case "table":
      return [block.caption, ...block.headers, ...block.rows.flat()];
  }
}

/** 200 words per minute. Deliberately slow, because this is technical text. */
export function getReadingMinutes(lesson: Lesson): number {
  const parts = [
    lesson.intro,
    ...lesson.objectives,
    ...lesson.sections.flatMap((section) => [
      section.heading,
      ...section.blocks.flatMap(blockText),
    ]),
    ...lesson.terminology.flatMap((t) => [t.term, t.definition]),
    ...lesson.commonMistakes,
    ...lesson.keyTakeaways,
    ...lesson.faqs.flatMap((f) => [f.question, f.answer]),
  ];
  const words = parts.join(" ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

export function getSectionId(heading: string): string {
  return slugify(heading);
}

/* ------------------------------------------------------------------ */
/* Validation (runs when the site builds or the dev server loads)      */
/* ------------------------------------------------------------------ */

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

function validateBlock(
  block: ContentBlock,
  where: string,
  fail: (message: string) => void,
) {
  switch (block.type) {
    case "paragraph":
    case "subheading":
      if (!block.text.trim()) fail(`${where}: empty ${block.type}`);
      break;
    case "list":
      if (block.items.length === 0) fail(`${where}: empty list`);
      break;
    case "formula":
      if (block.variables.length === 0) {
        fail(`${where}: formula "${block.name}" must explain its variables`);
      }
      break;
    case "example":
      if (block.steps.length < 2) {
        fail(`${where}: example "${block.title}" needs at least 2 steps`);
      }
      break;
    case "callout":
      if (!block.text.trim()) fail(`${where}: empty callout`);
      break;
    case "table": {
      const ragged = block.rows.some((row) => row.length !== block.headers.length);
      if (ragged) fail(`${where}: table "${block.caption}" has rows that do not match its headers`);
      break;
    }
  }
}

function validateLesson(lesson: Lesson, publishedIds: Set<string>): string[] {
  const id = getLessonId(lesson);
  const problems: string[] = [];
  const fail = (message: string) => {
    problems.push(`${id}: ${message}`);
  };

  if (!lesson.slug || slugify(lesson.slug) !== lesson.slug) {
    fail("slug must be lowercase letters, numbers and hyphens only");
  }
  if (!getModuleInfo(lesson.level, lesson.module)) {
    fail(`unknown module "${lesson.module}" in level "${lesson.level}"`);
  }

  // Drafts may be incomplete. Everything below applies to published lessons.
  if (!lesson.published) return problems;

  const count = (label: string, n: number, min: number, max = Infinity) => {
    if (n < min || n > max) {
      const expected = max === Infinity ? `at least ${min}` : `${min} to ${max}`;
      fail(`${label}: expected ${expected}, found ${n}`);
    }
  };

  if (!lesson.title.trim()) fail("title is empty");
  if (lesson.description.length < 40 || lesson.description.length > 160) {
    fail(`description must be 40 to 160 characters (found ${lesson.description.length})`);
  }
  if (!lesson.intro.trim()) fail("intro is empty");
  if (!DATE_PATTERN.test(lesson.updatedAt)) fail("updatedAt must look like 2026-12-03");

  count("objectives", lesson.objectives.length, 2);
  count("sections", lesson.sections.length, 2);
  count("terminology", lesson.terminology.length, 1);
  count("commonMistakes", lesson.commonMistakes.length, 1);
  count("keyTakeaways", lesson.keyTakeaways.length, 2);
  count("faqs", lesson.faqs.length, 2);
  count("quiz questions", lesson.quiz.length, 5, 10);

  const sectionIds = new Set<string>();
  for (const section of lesson.sections) {
    const sectionId = getSectionId(section.heading);
    if (!sectionId) fail("a section has an empty heading");
    if (sectionIds.has(sectionId)) fail(`duplicate section heading "${section.heading}"`);
    sectionIds.add(sectionId);
    if (section.blocks.length === 0) fail(`section "${section.heading}" has no content`);
    for (const block of section.blocks) {
      validateBlock(block, `section "${section.heading}"`, fail);
    }
  }

  lesson.quiz.forEach((q, index) => {
    const label = `quiz question ${index + 1}`;
    if (!q.question.trim()) fail(`${label}: empty question`);
    if (q.options.length < 3 || q.options.length > 5) {
      fail(`${label}: needs 3 to 5 options`);
    }
    if (new Set(q.options).size !== q.options.length) {
      fail(`${label}: duplicate options`);
    }
    if (
      !Number.isInteger(q.correctIndex) ||
      q.correctIndex < 0 ||
      q.correctIndex >= q.options.length
    ) {
      fail(`${label}: correctIndex is outside the options`);
    }
    if (!q.explanation.trim()) fail(`${label}: missing explanation`);
  });

  for (const relatedId of lesson.related) {
    if (relatedId === id) fail("a lesson cannot be related to itself");
    else if (!publishedIds.has(relatedId)) {
      fail(`related lesson "${relatedId}" does not exist or is not published`);
    }
  }

  if (process.env.NODE_ENV === "production" && !lesson.reviewedBy?.trim()) {
    fail("published lessons must have reviewedBy set before a production build");
  }

  return problems;
}

function validateRegistry(list: Lesson[]): string[] {
  const problems: string[] = [];
  const ids = new Set<string>();
  const orders = new Set<string>();
  const publishedIds = new Set(
    list.filter((lesson) => lesson.published).map((lesson) => getLessonId(lesson)),
  );

  for (const lesson of list) {
    const id = getLessonId(lesson);
    if (ids.has(id)) problems.push(`${id}: duplicate lesson`);
    ids.add(id);

    const orderKey = `${lesson.level}/${lesson.module}#${lesson.order}`;
    if (orders.has(orderKey)) {
      problems.push(`${id}: order ${lesson.order} is already used in this module`);
    }
    orders.add(orderKey);

    problems.push(...validateLesson(lesson, publishedIds));
  }
  return problems;
}

const problems = validateRegistry(allLessons);
if (problems.length > 0) {
  throw new Error(`Invalid lesson content:\n- ${problems.join("\n- ")}`);
}

/* ------------------------------------------------------------------ */
/* Queries (published lessons only)                                    */
/* ------------------------------------------------------------------ */

function sortLessons(list: Lesson[]): Lesson[] {
  return [...list].sort((a, b) => {
    const levelDiff = levelSlugs.indexOf(a.level) - levelSlugs.indexOf(b.level);
    if (levelDiff !== 0) return levelDiff;
    const moduleDiff =
      (getModuleInfo(a.level, a.module)?.order ?? 0) -
      (getModuleInfo(b.level, b.module)?.order ?? 0);
    if (moduleDiff !== 0) return moduleDiff;
    return a.order - b.order;
  });
}

export const publishedLessons: Lesson[] = sortLessons(
  allLessons.filter((lesson) => lesson.published),
);

export function getLesson(
  level: LevelSlug,
  moduleSlug: string,
  slug: string,
): Lesson | undefined {
  return publishedLessons.find(
    (lesson) =>
      lesson.level === level && lesson.module === moduleSlug && lesson.slug === slug,
  );
}

export function getLessonsForModule(
  level: LevelSlug,
  moduleSlug: string,
): Lesson[] {
  return publishedLessons.filter(
    (lesson) => lesson.level === level && lesson.module === moduleSlug,
  );
}

/** Previous and next published lesson within the same level. */
export function getAdjacentLessons(lesson: Lesson): {
  previous?: Lesson;
  next?: Lesson;
} {
  const sameLevel = publishedLessons.filter((entry) => entry.level === lesson.level);
  const index = sameLevel.findIndex(
    (entry) => getLessonId(entry) === getLessonId(lesson),
  );
  if (index === -1) return {};
  return { previous: sameLevel[index - 1], next: sameLevel[index + 1] };
}

export function getRelatedLessons(lesson: Lesson): Lesson[] {
  return lesson.related
    .map((id) => publishedLessons.find((entry) => getLessonId(entry) === id))
    .filter((entry): entry is Lesson => entry !== undefined);
}

export function getPublishedModuleParams(): {
  level: LevelSlug;
  module: string;
}[] {
  const seen = new Set<string>();
  const params: { level: LevelSlug; module: string }[] = [];
  for (const lesson of publishedLessons) {
    const key = `${lesson.level}/${lesson.module}`;
    if (!seen.has(key)) {
      seen.add(key);
      params.push({ level: lesson.level, module: lesson.module });
    }
  }
  return params;
}

export function getPublishedLessonParams(): {
  level: LevelSlug;
  module: string;
  lesson: string;
}[] {
  return publishedLessons.map((lesson) => ({
    level: lesson.level,
    module: lesson.module,
    lesson: lesson.slug,
  }));
}