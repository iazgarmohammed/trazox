import { lintLessons } from "@/lib/content-rules";
import { advancedLessons } from "./library/advanced";
import { beginnerLessons } from "./library/beginner";
import { expertLessons } from "./library/expert";
import { intermediateLessons } from "./library/intermediate";
import { specialisationsLessons } from "./library/specialisations";
import type { Lesson } from "./types";

export const lessons: Lesson[] = [
  ...beginnerLessons,
  ...intermediateLessons,
  ...advancedLessons,
  ...expertLessons,
  ...specialisationsLessons,
];

const problems = lintLessons(lessons);
if (problems.length > 0) {
  throw new Error(`Content rules violated:\n- ${problems.join("\n- ")}`);
}