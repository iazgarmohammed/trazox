import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { LearningLevel } from "@/lib/learning-levels";

const linkClass =
  "group block rounded-2xl border bg-surface p-5 transition-colors hover:border-primary/50 hover:bg-surface-hover";

export function LevelNavigation({
  previous,
  next,
}: {
  previous?: LearningLevel;
  next?: LearningLevel;
}) {
  return (
    <nav
      aria-label="Learning levels"
      className="mt-12 grid gap-4 sm:grid-cols-2"
    >
      {previous && (
        <Link href={previous.href} className={linkClass}>
          <span className="flex items-center gap-1.5 text-xs font-semibold tracking-widest text-muted uppercase">
            <ArrowLeft
              aria-hidden="true"
              className="size-4 transition-transform group-hover:-translate-x-1"
            />
            Previous level
          </span>
          <span className="mt-2 block font-bold">{previous.label}</span>
          <span className="block text-sm text-muted">{previous.title}</span>
        </Link>
      )}
      {next && (
        <Link
          href={next.href}
          className={`${linkClass} sm:col-start-2 sm:text-right`}
        >
          <span className="flex items-center gap-1.5 text-xs font-semibold tracking-widest text-muted uppercase sm:justify-end">
            Next level
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform group-hover:translate-x-1"
            />
          </span>
          <span className="mt-2 block font-bold">{next.label}</span>
          <span className="block text-sm text-muted">{next.title}</span>
        </Link>
      )}
    </nav>
  );
}