import { lessons } from "@/content/lessons";
import { modulesByLevel, type LearningModule } from "@/content/modules";
import { specialisations } from "@/content/specialisations";
import type { LevelSlug, ModuleLevelSlug } from "./learning-levels";

export type ModuleSummary = LearningModule & { publishedLessons: number };

export function getPublishedLessonCountForModule(
  level: LevelSlug,
  moduleSlug: string,
): number {
  return lessons.filter(
    (lesson) =>
      lesson.published &&
      lesson.level === level &&
      lesson.module === moduleSlug,
  ).length;
}

export function getModuleSummaries(level: ModuleLevelSlug): ModuleSummary[] {
  return modulesByLevel[level].map((entry) => ({
    ...entry,
    publishedLessons: getPublishedLessonCountForModule(level, entry.slug),
  }));
}

/** Number of modules (or specialisation paths) in the planned syllabus. */
export function getPlannedModuleCount(level: LevelSlug): number {
  return level === "specialisations"
    ? specialisations.length
    : modulesByLevel[level].length;
}

/** Number of modules (or paths) that have at least one published lesson. */
export function getAvailableModuleCount(level: LevelSlug): number {
  if (level === "specialisations") {
    return specialisations.filter(
      (path) => getPublishedLessonCountForModule(level, path.slug) > 0,
    ).length;
  }
  return getModuleSummaries(level).filter((entry) => entry.publishedLessons > 0)
    .length;
}

export function formatLessonCount(count: number): string {
  if (count === 0) return "Lessons coming soon";
  return count === 1 ? "1 lesson" : `${count} lessons`;
}