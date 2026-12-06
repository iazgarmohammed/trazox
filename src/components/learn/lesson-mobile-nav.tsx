import { BookOpen, ChevronDown, List } from "lucide-react";
import type { Chapter, TocItem } from "@/lib/lesson-nav";
import { ChapterNav } from "./chapter-nav";

const summaryClass =
  "flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-sm font-semibold [&::-webkit-details-marker]:hidden";

type LessonMobileNavProps = {
  levelLabel: string;
  levelHref: string;
  chapters: Chapter[];
  toc: TocItem[];
};

/**
 * Collapsible navigation for small screens. Chapters collapse below 1024px;
 * "On this page" collapses below 1280px, where the right-hand column appears.
 */
export function LessonMobileNav({
  levelLabel,
  levelHref,
  chapters,
  toc,
}: LessonMobileNavProps) {
  return (
    <div className="mb-8 space-y-3">
      <details className="group rounded-xl border bg-surface lg:hidden">
        <summary className={summaryClass}>
          <span className="flex items-center gap-2">
            <BookOpen aria-hidden="true" className="size-4 text-primary" />
            Chapters
          </span>
          <ChevronDown
            aria-hidden="true"
            className="size-5 text-muted transition-transform duration-200 group-open:rotate-180"
          />
        </summary>
        <div className="max-h-[60dvh] overflow-y-auto border-t px-4 py-4">
          <ChapterNav
            levelLabel={levelLabel}
            levelHref={levelHref}
            chapters={chapters}
          />
        </div>
      </details>

      <details className="group rounded-xl border bg-surface xl:hidden">
        <summary className={summaryClass}>
          <span className="flex items-center gap-2">
            <List aria-hidden="true" className="size-4 text-primary" />
            On this page
          </span>
          <ChevronDown
            aria-hidden="true"
            className="size-5 text-muted transition-transform duration-200 group-open:rotate-180"
          />
        </summary>
        <ol className="space-y-1 border-t px-4 py-3">
          {toc.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className="block rounded-lg px-2 py-2 text-sm text-muted transition-colors hover:text-foreground"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ol>
      </details>
    </div>
  );
}