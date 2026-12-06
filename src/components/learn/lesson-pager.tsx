import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Lesson } from "@/content/types";
import { getLessonHref, getModuleInfo } from "@/lib/lessons";

const linkClass =
  "group block h-full rounded-2xl border bg-surface p-5 transition-colors hover:border-primary/50 hover:bg-surface-hover";
const labelClass =
  "flex items-center gap-1.5 text-xs font-semibold tracking-widest text-muted uppercase";

export function LessonPager({
  previous,
  next,
}: {
  previous?: Lesson;
  next?: Lesson;
}) {
  if (!previous && !next) return null;

  return (
    <nav aria-label="Lesson navigation" className="grid gap-4 sm:grid-cols-2">
      {previous && (
        <Link href={getLessonHref(previous)} className={linkClass}>
          <span className={labelClass}>
            <ArrowLeft
              aria-hidden="true"
              className="size-4 transition-transform group-hover:-translate-x-1"
            />
            Previous lesson
          </span>
          <span className="mt-2 block font-bold">{previous.title}</span>
          <span className="block text-sm text-muted">
            {getModuleInfo(previous.level, previous.module)?.title}
          </span>
        </Link>
      )}
      {next && (
        <Link
          href={getLessonHref(next)}
          className={`${linkClass} sm:col-start-2 sm:text-right`}
        >
          <span className={`${labelClass} sm:justify-end`}>
            Next lesson
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform group-hover:translate-x-1"
            />
          </span>
          <span className="mt-2 block font-bold">{next.title}</span>
          <span className="block text-sm text-muted">
            {getModuleInfo(next.level, next.module)?.title}
          </span>
        </Link>
      )}
    </nav>
  );
}