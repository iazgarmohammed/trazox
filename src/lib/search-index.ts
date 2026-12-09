import { getArticleCategoryLabel, publishedArticles } from "./articles";
import { publishedGlossary } from "./glossary";
import { getLevel } from "./learning-levels";
import { getLessonHref, getModuleInfo, publishedLessons } from "./lessons";
import type { SearchItem } from "./search-types";

/** Builds the search index from published content only. Runs on the server. */
export function getSearchItems(): SearchItem[] {
  const lessonItems = publishedLessons.map((lesson): SearchItem => {
    const moduleTitle = getModuleInfo(lesson.level, lesson.module)?.title ?? "";
    return {
      type: "lesson",
      title: lesson.title,
      description: lesson.description,
      href: getLessonHref(lesson),
      meta: `${getLevel(lesson.level).label} · ${moduleTitle}`,
      keywords: [moduleTitle, ...lesson.terminology.map((entry) => entry.term)],
    };
  });

  const glossaryItems = publishedGlossary.map(
    (entry): SearchItem => ({
      type: "glossary",
      title: entry.term,
      description: entry.shortDefinition,
      href: `/resources/glossary/${entry.slug}`,
      meta: "Glossary",
      keywords: entry.aliases,
    }),
  );

  const articleItems = publishedArticles.map(
    (article): SearchItem => ({
      type: "article",
      title: article.title,
      description: article.description,
      href: `/resources/articles/${article.slug}`,
      meta: getArticleCategoryLabel(article.category),
      keywords: article.tags,
    }),
  );

  return [...lessonItems, ...glossaryItems, ...articleItems];
}