import { featuredLessonIds } from "@/content/featured";
import { lessons as allLessons } from "@/content/lessons";
import type { Lesson } from "@/content/types";
import { levelSlugs } from "./learning-levels";
import { getLessonId, publishedLessons } from "./lessons";

const MAX_FEATURED = 6;

const registeredIds = new Set(allLessons.map((lesson) => getLessonId(lesson)));
const unknownIds = featuredLessonIds.filter((id) => !registeredIds.has(id));
if (unknownIds.length > 0) {
  throw new Error(
    `featured.ts lists lessons that do not exist:\n- ${unknownIds.join("\n- ")}`,
  );
}

export function getFeaturedLessons(): Lesson[] {
  const picked: Lesson[] = [];
  const seen = new Set<string>();

  const add = (lesson: Lesson | undefined) => {
    if (!lesson || picked.length >= MAX_FEATURED) return;
    const id = getLessonId(lesson);
    if (seen.has(id)) return;
    seen.add(id);
    picked.push(lesson);
  };

  for (const id of featuredLessonIds) {
    add(publishedLessons.find((lesson) => getLessonId(lesson) === id));
  }

  // Fill remaining slots with the first published lesson of each level not shown yet.
  const coveredLevels = new Set(picked.map((lesson) => lesson.level));
  for (const level of levelSlugs) {
    if (coveredLevels.has(level)) continue;
    add(publishedLessons.find((lesson) => lesson.level === level));
  }

  return picked;
}