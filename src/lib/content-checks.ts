import type { ContentBlock } from "@/content/types";
import { publishedArticles } from "./articles";
import { findBannedPhrases } from "./banned-phrases";
import { publishedGlossary } from "./glossary";
import { getLessonHref, publishedLessons } from "./lessons";
import { findUnstableFacts } from "./unstable-facts";

export const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

const STATIC_PATHS = [
  "/",
  "/learn",
  "/learn/beginner",
  "/learn/intermediate",
  "/learn/advanced",
  "/learn/expert",
  "/learn/specialisations",
  "/markets",
  "/resources",
  "/resources/glossary",
  "/resources/articles",
  "/resources/guides",
];

/** Paths that content may link to: static pages plus every published lesson, term and article. */
export function baseAllowedPaths(): Set<string> {
  const paths = new Set<string>(STATIC_PATHS);
  for (const lesson of publishedLessons) {
    paths.add(`/learn/${lesson.level}/${lesson.module}`);
    paths.add(getLessonHref(lesson));
  }
  for (const term of publishedGlossary) paths.add(`/resources/glossary/${term.slug}`);
  for (const article of publishedArticles) paths.add(`/resources/articles/${article.slug}`);
  return paths;
}

export function blockStrings(block: ContentBlock): string[] {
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

export function collectStrings(value: unknown, out: string[] = []): string[] {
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

export function countWords(parts: string[]): number {
  return parts.join(" ").split(/\s+/).filter(Boolean).length;
}

export function validateBlock(
  block: ContentBlock,
  where: string,
  fail: (message: string) => void,
  minExampleSteps = 3,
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
      if (block.steps.length < minExampleSteps) {
        fail(`${where}: example "${block.title}" needs at least ${minExampleSteps} steps`);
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

/** Banned phrases, unstable facts and links, checked on every string. */
export function checkText(
  pieces: string[],
  allowedPaths: Set<string>,
  fail: (message: string) => void,
) {
  for (const piece of pieces) {
    for (const message of findBannedPhrases(piece)) fail(message);
    for (const message of findUnstableFacts(piece)) fail(message);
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
}