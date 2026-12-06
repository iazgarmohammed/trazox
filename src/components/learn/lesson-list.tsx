import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import type { Lesson } from "@/content/types";
import { getLessonHref, getReadingMinutes } from "@/lib/lessons";

export function LessonList({ lessons }: { lessons: Lesson[] }) {
  return (
    <ol className="divide-y overflow-hidden rounded-2xl border bg-surface">
      {lessons.map((lesson, index) => (
        <li key={lesson.slug}>
          <Link
            href={getLessonHref(lesson)}
            className="group flex items-start gap-4 px-5 py-5 transition-colors hover:bg-surface-hover sm:px-6"
          >
            <span
              aria-hidden="true"
              className="w-8 shrink-0 pt-0.5 text-sm font-semibold text-muted tabular-nums"
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="flex-1">
              <span className="block font-semibold">{lesson.title}</span>
              <span className="mt-1 block text-sm leading-relaxed text-muted">
                {lesson.description}
              </span>
              <span className="mt-3 inline-flex items-center gap-1.5 text-xs text-muted">
                <Clock aria-hidden="true" className="size-3.5" />
                {getReadingMinutes(lesson)} min read
              </span>
            </span>
            <ArrowRight
              aria-hidden="true"
              className="mt-1 size-4 shrink-0 text-muted transition-transform group-hover:translate-x-1"
            />
          </Link>
        </li>
      ))}
    </ol>
  );
}