import type { Lesson } from "@/content/types";
import { slugify } from "@/lib/slugify";

/** Floor against stub lessons. Real lessons should be 900 to 1,500 words. */
const MIN_SECTION_WORDS = 500;

/** Section headings that would collide with ids the lesson page creates itself. */
const RESERVED_SECTION_IDS = new Set([
  "objectives",
  "terminology",
  "common-mistakes",
  "key-takeaways",
  "quiz",
  "faqs",
  "related-lessons",
  "lesson-article",
]);

const ALLOWED_STATIC_PATHS = [
  "/",
  "/learn",
  "/learn/beginner",
  "/learn/intermediate",
  "/learn/advanced",
  "/learn/expert",
  "/learn/specialisations",
];

type Banned = {
  pattern: RegExp;
  reason: string;
  /** Skip the match when the text just before it matches this (for example "no"). */
  allowAfter?: RegExp;
};

const BANNED: Banned[] = [
  { pattern: /\brisk[- ]free\b/i, reason: "implies there is no risk" },
  { pattern: /\bsure[- ]?shot\b/i, reason: "promises a certain outcome" },
  {
    pattern: /\b(?:cannot|can't|can not) lose\b/i,
    reason: "promises a certain outcome",
  },
  { pattern: /\beasy money\b/i, reason: "promotional language" },
  { pattern: /\bget rich\b/i, reason: "promotional language" },
  { pattern: /\b100% (?:accurate|safe|profit)\b/i, reason: "absolute claim" },
  {
    pattern: /\bguaranteed (?:profits?|returns?|income|gains?)\b/i,
    reason: "implies guaranteed results",
    allowAfter: /\b(?:no|not|never|without)\s$/i,
  },
  {
    pattern: /\byou (?:should|must) (?:buy|sell)\b/i,
    reason: "reads as a recommendation",
  },
  {
    pattern: /\bwe recommend (?:buying|selling)\b/i,
    reason: "reads as a recommendation",
  },
  {
    pattern: /\b(?:TODO|TBD|FIXME|lorem ipsum)\b/i,
    reason: "placeholder text",
  },
];

const BAD_QUIZ_OPTIONS: RegExp[] = [
  /\b(?:all|none|both) of (?:the above|these)\b/i,
  /\b(?:both|either) [a-e] (?:and|or) [a-e]\b/i,
];

function collectStrings(value: unknown, out: string[] = []): string[] {
  if (typeof value === "string") {
    out.push(value);
  } else if (Array.isArray(value)) {
    for (const item of value) collectStrings(item, out);
  } else if (value && typeof value === "object") {
    for (const item of Object.values(value as Record<string, unknown>)) {
      collectStrings(item, out);
    }
  }
  return out;
}

function lintLesson(lesson: Lesson, allowedPaths: Set<string>): string[] {
  const id = `${lesson.level}/${lesson.module}/${lesson.slug}`;
  const problems: string[] = [];
  const fail = (message: string) => {
    problems.push(`${id}: ${message}`);
  };

  const text = collectStrings([
    lesson.title,
    lesson.description,
    lesson.intro,
    lesson.objectives,
    lesson.sections,
    lesson.terminology,
    lesson.commonMistakes,
    lesson.keyTakeaways,
    lesson.quiz,
    lesson.faqs,
  ]);

  for (const entry of text) {
    for (const rule of BANNED) {
      const match = rule.pattern.exec(entry);
      if (!match) continue;
      if (
        rule.allowAfter &&
        rule.allowAfter.test(
          entry.slice(Math.max(0, match.index - 8), match.index),
        )
      ) {
        continue;
      }
      fail(`"${match[0]}" ${rule.reason}`);
    }

    for (const link of entry.matchAll(/\]\(([^)]*)\)/g)) {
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

  lesson.quiz.forEach((question, index) => {
    for (const option of question.options) {
      if (BAD_QUIZ_OPTIONS.some((pattern) => pattern.test(option))) {
        fail(
          `quiz question ${index + 1}: option "${option}" breaks when options are shuffled`,
        );
      }
    }
  });

  for (const section of lesson.sections) {
    if (RESERVED_SECTION_IDS.has(slugify(section.heading))) {
      fail(`section heading "${section.heading}" is reserved by the lesson page`);
    }
  }

  const words = collectStrings(lesson.sections)
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;
  if (words < MIN_SECTION_WORDS) {
    fail(
      `sections contain only ${words} words (minimum ${MIN_SECTION_WORDS}). Write a real lesson, not a stub`,
    );
  }

  return problems;
}

/** Content rules for PUBLISHED lessons. Drafts are not checked. */
export function lintLessons(list: Lesson[]): string[] {
  const published = list.filter((lesson) => lesson.published);

  const allowedPaths = new Set(ALLOWED_STATIC_PATHS);
  for (const lesson of published) {
    allowedPaths.add(`/learn/${lesson.level}/${lesson.module}`);
    allowedPaths.add(`/learn/${lesson.level}/${lesson.module}/${lesson.slug}`);
  }

  return published.flatMap((lesson) => lintLesson(lesson, allowedPaths));
}