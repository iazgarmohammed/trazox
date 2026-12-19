import type { MetadataRoute } from "next";
import { publishedArticles } from "@/lib/articles";
import { publishedGlossary } from "@/lib/glossary";
import { publishedGuides } from "@/lib/guides";
import { levelSlugs } from "@/lib/learning-levels";
import { isReviewed, legalDocuments } from "@/lib/legal";
import { getLessonHref, getPublishedModuleParams, publishedLessons } from "@/lib/lessons";
import { publishedMarkets } from "@/lib/markets";
import { siteConfig } from "@/lib/site";

function latest(dates: string[]): string | undefined {
  return dates.length > 0 ? [...dates].sort()[dates.length - 1] : undefined;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];
  const add = (path: string, lastModified?: string) => {
    entries.push({
      url: `${siteConfig.url}${path}`,
      ...(lastModified ? { lastModified } : {}),
    });
  };

  const allUpdates = [
    ...publishedLessons.map((lesson) => lesson.updatedAt),
    ...publishedArticles.map((article) => article.updatedAt),
    ...publishedGlossary.map((term) => term.updatedAt),
    ...publishedGuides.map((guide) => guide.updatedAt),
    ...publishedMarkets.map((market) => market.updatedAt),
  ];

  add("/", latest(allUpdates));

  // Learn hub, levels and modules (a level or module appears only with published lessons)
  add("/learn", latest(publishedLessons.map((lesson) => lesson.updatedAt)));
  for (const level of levelSlugs) {
    add(
      `/learn/${level}`,
      latest(
        publishedLessons.filter((lesson) => lesson.level === level).map((lesson) => lesson.updatedAt),
      ),
    );
  }
  for (const { level, module } of getPublishedModuleParams()) {
    add(
      `/learn/${level}/${module}`,
      latest(
        publishedLessons
          .filter((lesson) => lesson.level === level && lesson.module === module)
          .map((lesson) => lesson.updatedAt),
      ),
    );
  }
  for (const lesson of publishedLessons) add(getLessonHref(lesson), lesson.updatedAt);

  // Markets
  if (publishedMarkets.length > 0) {
    add("/markets", latest(publishedMarkets.map((market) => market.updatedAt)));
    for (const market of publishedMarkets) add(`/markets/${market.slug}`, market.updatedAt);
  }

  // Resources
  add("/resources");
  if (publishedArticles.length > 0) {
    add("/resources/articles", latest(publishedArticles.map((article) => article.updatedAt)));
    for (const article of publishedArticles) {
      add(`/resources/articles/${article.slug}`, article.updatedAt);
    }
  }
  if (publishedGlossary.length > 0) {
    add("/resources/glossary", latest(publishedGlossary.map((term) => term.updatedAt)));
    for (const term of publishedGlossary) {
      add(`/resources/glossary/${term.slug}`, term.updatedAt);
    }
  }
  if (publishedGuides.length > 0) {
    add("/resources/guides", latest(publishedGuides.map((guide) => guide.updatedAt)));
    for (const guide of publishedGuides) add(`/resources/guides/${guide.slug}`, guide.updatedAt);
  }

  // Company pages
  add("/simulator");
  add("/about");
  add("/contact");

  // Legal pages join the sitemap only after counsel has reviewed them
  // (unreviewed pages show a draft banner and are noindex).
  for (const doc of legalDocuments) {
    if (isReviewed(doc)) add(`/${doc.slug}`, doc.updatedAt);
  }

  return entries;
}