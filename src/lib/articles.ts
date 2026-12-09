import {
  articleCategories,
  type Article,
  type ArticleCategorySlug,
  type ArticleListItem,
  type CategoryCount,
} from "@/content/article-types";
import { articleEntries } from "@/content/library/articles";
import type { ContentBlock, Lesson } from "@/content/types";
import { findBannedPhrases } from "./banned-phrases";
import { publishedGlossary } from "./glossary";
import type { TocItem } from "./lesson-nav";
import { getLessonHref, getLessonId, publishedLessons } from "./lessons";
import { slugify } from "./slugify";

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

/** Floor against stub articles. Real articles should be 900 to 1,400 words. */
const MIN_SECTION_WORDS = 600;

/** Section headings that would collide with ids the article page creates itself. */
const RESERVED_SECTION_IDS = new Set([
  "key-takeaways",
  "faqs",
  "related-lessons",
  "related-articles",
  "article-body",
]);

const STATIC_PATHS = [
  "/",
  "/learn",
  "/learn/beginner",
  "/learn/intermediate",
  "/learn/advanced",
  "/learn/expert",
  "/learn/specialisations",
  "/resources/glossary",
  "/resources/articles",
];

/* ------------------------------------------------------------------ */
/* Text helpers                                                        */
/* ------------------------------------------------------------------ */

function blockStrings(block: ContentBlock): string[] {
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

function countWords(parts: string[]): number {
  return parts.join(" ").split(/\s+/).filter(Boolean).length;
}

function sectionStrings(article: Article): string[] {
  return article.sections.flatMap((section) => [
    section.heading,
    ...section.blocks.flatMap(blockStrings),
  ]);
}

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

/** 200 words per minute. Deliberately slow, because this is technical text. */
export function getArticleReadingMinutes(article: Article): number {
  const words = countWords([
    article.intro,
    ...sectionStrings(article),
    ...article.keyTakeaways,
    ...article.faqs.flatMap((f) => [f.question, f.answer]),
  ]);
  return Math.max(1, Math.ceil(words / 200));
}

/* ------------------------------------------------------------------ */
/* Validation (runs when the site builds or the dev server loads)      */
/* ------------------------------------------------------------------ */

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
      if (block.steps.length < 3) {
        fail(`${where}: example "${block.title}" needs at least 3 steps`);
      }
      break;
    case "callout":
      if (!block.text.trim()) fail(`${where}: empty callout`);
      break;
    case "table":
      if (block.rows.some((row) => row.length !== block.headers.length)) {
        fail(`${where}: table "${block.caption}" has rows that do not match its headers`);
      }
      break;
  }
}

function validateArticles(list: Article[]): string[] {
  const problems: string[] = [];
  const slugs = new Set<string>();
  const published = list.filter((article) => article.published);
  const publishedSlugs = new Set(published.map((article) => article.slug));
  const publishedLessonIds = new Set(publishedLessons.map((lesson) => getLessonId(lesson)));
  const categorySlugs = new Set<string>(articleCategories.map((category) => category.slug));

  const allowedPaths = new Set<string>(STATIC_PATHS);
  for (const lesson of publishedLessons) {
    allowedPaths.add(`/learn/${lesson.level}/${lesson.module}`);
    allowedPaths.add(getLessonHref(lesson));
  }
  for (const term of publishedGlossary) {
    allowedPaths.add(`/resources/glossary/${term.slug}`);
  }
  for (const article of published) {
    allowedPaths.add(`/resources/articles/${article.slug}`);
  }

  for (const article of list) {
    const where = `article/${article.slug || "(no slug)"}`;
    const fail = (message: string) => {
      problems.push(`${where}: ${message}`);
    };

    if (!article.slug || slugify(article.slug) !== article.slug) {
      fail("slug must be lowercase letters, numbers and hyphens only");
    }
    if (slugs.has(article.slug)) fail("duplicate slug");
    slugs.add(article.slug);

    // Drafts may be incomplete. Everything below applies to published articles.
    if (!article.published) continue;

    if (!article.title.trim()) fail("title is empty");
    if (article.description.length < 40 || article.description.length > 160) {
      fail(`description must be 40 to 160 characters (found ${article.description.length})`);
    }
    if (!categorySlugs.has(article.category)) fail(`unknown category "${article.category}"`);
    if (article.tags.length < 2 || article.tags.length > 8 || article.tags.some((t) => !t.trim())) {
      fail("tags: expected 2 to 8 non-empty keywords");
    }
    if (!article.intro.trim()) fail("intro is empty");
    if (/\*\*|\]\(/.test(article.intro)) fail("intro must be plain text (no bold or links)");
    if (!DATE_PATTERN.test(article.publishedAt) || !DATE_PATTERN.test(article.updatedAt)) {
      fail("publishedAt and updatedAt must look like 2026-12-09");
    } else if (article.updatedAt < article.publishedAt) {
      fail("updatedAt cannot be earlier than publishedAt");
    }

    if (article.sections.length < 3) {
      fail(`sections: expected at least 3, found ${article.sections.length}`);
    }
    if (article.keyTakeaways.length < 3) fail("keyTakeaways: expected at least 3");
    if (article.faqs.length < 2) fail("faqs: expected at least 2");

    const sectionIds = new Set<string>();
    for (const section of article.sections) {
      const id = slugify(section.heading);
      if (!id) fail("a section has an empty heading");
      if (sectionIds.has(id)) fail(`duplicate section heading "${section.heading}"`);
      sectionIds.add(id);
      if (RESERVED_SECTION_IDS.has(id)) {
        fail(`section heading "${section.heading}" is reserved by the article page`);
      }
      if (section.blocks.length === 0) fail(`section "${section.heading}" has no content`);
      for (const block of section.blocks) {
        validateBlock(block, `section "${section.heading}"`, fail);
      }
    }

    const words = countWords(sectionStrings(article));
    if (words < MIN_SECTION_WORDS) {
      fail(`sections contain only ${words} words (minimum ${MIN_SECTION_WORDS}). Write a real article, not a stub`);
    }

    for (const slug of article.related) {
      if (slug === article.slug) fail("an article cannot be related to itself");
      else if (!publishedSlugs.has(slug)) {
        fail(`related article "${slug}" does not exist or is not published`);
      }
    }
    for (const id of article.lessons) {
      if (!publishedLessonIds.has(id)) {
        fail(`related lesson "${id}" does not exist or is not published`);
      }
    }

    const text = collectStrings([
      article.title,
      article.description,
      article.intro,
      article.tags,
      article.sections,
      article.keyTakeaways,
      article.faqs,
    ]);
    for (const piece of text) {
      for (const message of findBannedPhrases(piece)) fail(message);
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

    if (process.env.NODE_ENV === "production" && !article.reviewedBy?.trim()) {
      fail("published articles must have reviewedBy set before a production build");
    }
  }

  return problems;
}

const problems = validateArticles(articleEntries);
if (problems.length > 0) {
  throw new Error(`Invalid article content:\n- ${problems.join("\n- ")}`);
}

/* ------------------------------------------------------------------ */
/* Queries (published articles only)                                   */
/* ------------------------------------------------------------------ */

export const publishedArticles: Article[] = articleEntries
  .filter((article) => article.published)
  .sort(
    (a, b) =>
      b.publishedAt.localeCompare(a.publishedAt) ||
      a.title.localeCompare(b.title, "en", { sensitivity: "base" }),
  );

export function getArticleCategoryLabel(slug: ArticleCategorySlug): string {
  return articleCategories.find((category) => category.slug === slug)?.label ?? slug;
}

export function toArticleListItem(article: Article): ArticleListItem {
  return {
    slug: article.slug,
    title: article.title,
    description: article.description,
    category: article.category,
    categoryLabel: getArticleCategoryLabel(article.category),
    tags: article.tags,
    featured: article.featured,
    readingMinutes: getArticleReadingMinutes(article),
    publishedAt: article.publishedAt,
  };
}

export function getArticleListItems(): ArticleListItem[] {
  return publishedArticles.map(toArticleListItem);
}

/** Only categories that have at least one published article. */
export function getCategoryCounts(): CategoryCount[] {
  return articleCategories
    .map((category) => ({
      slug: category.slug,
      label: category.label,
      count: publishedArticles.filter((article) => article.category === category.slug).length,
    }))
    .filter((category) => category.count > 0);
}

export function getArticle(slug: string): Article | undefined {
  return publishedArticles.find((article) => article.slug === slug);
}

export function getRelatedArticles(article: Article): Article[] {
  return article.related
    .map((slug) => publishedArticles.find((candidate) => candidate.slug === slug))
    .filter((candidate): candidate is Article => candidate !== undefined);
}

export function getArticleLessons(article: Article): Lesson[] {
  return article.lessons
    .map((id) => publishedLessons.find((lesson) => getLessonId(lesson) === id))
    .filter((lesson): lesson is Lesson => lesson !== undefined);
}

/** Entries for the "On this page" navigation. Order must match the page. */
export function getArticleTocItems(article: Article): TocItem[] {
  return [
    ...article.sections.map((section) => ({
      id: slugify(section.heading),
      label: section.heading,
    })),
    { id: "key-takeaways", label: "Key takeaways" },
    { id: "faqs", label: "Frequently asked questions" },
    ...(getArticleLessons(article).length > 0
      ? [{ id: "related-lessons", label: "Related lessons" }]
      : []),
    ...(getRelatedArticles(article).length > 0
      ? [{ id: "related-articles", label: "Related articles" }]
      : []),
  ];
}