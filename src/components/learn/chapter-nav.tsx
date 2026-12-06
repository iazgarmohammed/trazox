import Link from "next/link";
import type { Chapter } from "@/lib/lesson-nav";
import { cn } from "@/lib/utils";

const rowClass = "flex gap-2.5 rounded-lg px-2 py-1.5 text-sm leading-snug";

type ChapterNavProps = {
  levelLabel: string;
  levelHref: string;
  chapters: Chapter[];
};

export function ChapterNav({ levelLabel, levelHref, chapters }: ChapterNavProps) {
  return (
    <nav aria-label="Chapters">
      <Link
        href={levelHref}
        className="text-xs font-semibold tracking-widest text-primary uppercase hover:underline"
      >
        {levelLabel} level
      </Link>
      <ol className="mt-4 space-y-1">
        {chapters.map((chapter) => {
          const number = (
            <span
              aria-hidden="true"
              className="w-6 shrink-0 text-muted tabular-nums"
            >
              {String(chapter.order).padStart(2, "0")}
            </span>
          );

          return (
            <li key={chapter.slug}>
              {chapter.href ? (
                <Link
                  href={chapter.href}
                  className={cn(
                    rowClass,
                    "text-foreground transition-colors hover:bg-primary/10",
                    chapter.current && "bg-primary/10 font-semibold",
                  )}
                >
                  {number}
                  <span>{chapter.title}</span>
                </Link>
              ) : (
                <span className={cn(rowClass, "text-muted")}>
                  {number}
                  <span>
                    {chapter.title}
                    <span className="sr-only"> (coming soon)</span>
                  </span>
                </span>
              )}

              {chapter.current && chapter.lessons.length > 0 && (
                <ol className="mt-1 mb-2 ml-8 space-y-1 border-l pl-3">
                  {chapter.lessons.map((lesson) => (
                    <li key={lesson.href}>
                      <Link
                        href={lesson.href}
                        aria-current={lesson.current ? "page" : undefined}
                        data-current={lesson.current ? "true" : undefined}
                        className={cn(
                          "block rounded-md px-2 py-1.5 text-sm leading-snug transition-colors hover:text-foreground",
                          lesson.current
                            ? "font-semibold text-primary"
                            : "text-muted",
                        )}
                      >
                        {lesson.title}
                      </Link>
                    </li>
                  ))}
                </ol>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}