import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import type { Lesson } from "@/content/types";
import {
  getLessonHref,
  getLessonId,
  getModuleInfo,
  getReadingMinutes,
} from "@/lib/lessons";
import { LessonSection } from "./lesson-parts";

export function RelatedLessons({ lessons }: { lessons: Lesson[] }) {
  if (lessons.length === 0) return null;

  return (
    <LessonSection id="related-lessons" title="Related lessons">
      <ul className="grid gap-4 sm:grid-cols-2">
        {lessons.map((lesson) => {
          const info = getModuleInfo(lesson.level, lesson.module);
          return (
            <li key={getLessonId(lesson)}>
              <Link
                href={getLessonHref(lesson)}
                className="group flex h-full flex-col rounded-2xl border bg-surface p-5 transition-colors hover:border-primary/50 hover:bg-surface-hover"
              >
                {info && (
                  <span className="text-xs font-semibold tracking-widest text-primary uppercase">
                    {info.title}
                  </span>
                )}
                <span className="mt-2 font-bold">{lesson.title}</span>
                <span className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                  {lesson.description}
                </span>
                <span className="mt-4 flex items-center justify-between text-xs text-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock aria-hidden="true" className="size-3.5" />
                    {getReadingMinutes(lesson)} min read
                  </span>
                  <ArrowRight
                    aria-hidden="true"
                    className="size-4 transition-transform group-hover:translate-x-1"
                  />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </LessonSection>
  );
}