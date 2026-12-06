import { modulesByLevel } from "@/content/modules";
import { specialisations } from "@/content/specialisations";
import type { Lesson } from "@/content/types";
import { isModuleLevel, type LevelSlug } from "./learning-levels";
import { getLessonHref, getLessonsForModule, getSectionId } from "./lessons";

export type TocItem = { id: string; label: string };

export type ChapterLesson = {
  title: string;
  href: string;
  current: boolean;
};

export type Chapter = {
  slug: string;
  title: string;
  order: number;
  /** Null when the chapter has no published lessons yet. */
  href: string | null;
  current: boolean;
  lessons: ChapterLesson[];
};

function chapterEntries(
  level: LevelSlug,
): { slug: string; title: string; order: number }[] {
  if (isModuleLevel(level)) {
    return modulesByLevel[level].map(({ slug, title, order }) => ({
      slug,
      title,
      order,
    }));
  }
  return specialisations.map((path, index) => ({
    slug: path.slug,
    title: path.title,
    order: index + 1,
  }));
}

export function getChapters(
  level: LevelSlug,
  currentModule: string,
  currentLesson: string,
): Chapter[] {
  return chapterEntries(level).map((entry) => {
    const moduleLessons = getLessonsForModule(level, entry.slug);
    const isCurrentModule = entry.slug === currentModule;
    return {
      slug: entry.slug,
      title: entry.title,
      order: entry.order,
      href:
        moduleLessons.length > 0 ? `/learn/${level}/${entry.slug}` : null,
      current: isCurrentModule,
      lessons: moduleLessons.map((lesson) => ({
        title: lesson.title,
        href: getLessonHref(lesson),
        current: isCurrentModule && lesson.slug === currentLesson,
      })),
    };
  });
}

/** Entries for the "On this page" navigation. Order must match the page. */
export function getTocItems(lesson: Lesson): TocItem[] {
  return [
    { id: "objectives", label: "What you will learn" },
    ...lesson.sections.map((section) => ({
      id: getSectionId(section.heading),
      label: section.heading,
    })),
    { id: "terminology", label: "Key terminology" },
    { id: "common-mistakes", label: "Common mistakes" },
    { id: "key-takeaways", label: "Key takeaways" },
    { id: "quiz", label: "Test your understanding" },
    { id: "faqs", label: "Frequently asked questions" },
    ...(lesson.related.length > 0
      ? [{ id: "related-lessons", label: "Related lessons" }]
      : []),
  ];
}