import { getArticleCategoryLabel, publishedArticles } from "./articles";
import { publishedGlossary } from "./glossary";
import { publishedGuides } from "./guides";
import { getLevel } from "./learning-levels";
import { getLessonHref, getModuleInfo, publishedLessons } from "./lessons";
import { getMarketPlanEntry, publishedMarkets } from "./markets";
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

  const marketItems = publishedMarkets.flatMap((market): SearchItem[] => {
    const plan = getMarketPlanEntry(market.slug);
    if (!plan) return [];
    return [
      {
        type: "market",
        title: plan.title,
        description: market.description,
        href: `/markets/${market.slug}`,
        meta: "Markets",
        keywords: market.terminology.map((entry) => entry.term),
      },
    ];
  });

  const guideItems = publishedGuides.map(
    (guide): SearchItem => ({
      type: "guide",
      title: guide.title,
      description: guide.description,
      href: `/resources/guides/${guide.slug}`,
      meta: "Guide",
      keywords: guide.sections.map((section) => section.heading),
    }),
  );

  return [...lessonItems, ...glossaryItems, ...articleItems, ...marketItems, ...guideItems];
}