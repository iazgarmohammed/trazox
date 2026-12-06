import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { formatLessonCount, type ModuleSummary } from "@/lib/learning";
import { cn } from "@/lib/utils";

const rowClass = "flex items-center gap-4 px-5 py-4 sm:px-6";

export function ModuleList({ modules }: { modules: ModuleSummary[] }) {
  return (
    <ol className="divide-y overflow-hidden rounded-2xl border bg-surface">
      {modules.map((entry) => {
        const available = entry.publishedLessons > 0;

        const row = (
          <>
            <span
              aria-hidden="true"
              className="w-8 shrink-0 text-sm font-semibold text-muted tabular-nums"
            >
              {String(entry.order).padStart(2, "0")}
            </span>
            <span
              className={cn("flex-1 font-semibold", !available && "text-muted")}
            >
              {entry.title}
            </span>
            {available ? (
              <span className="flex shrink-0 items-center gap-3 text-sm text-muted">
                {formatLessonCount(entry.publishedLessons)}
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform group-hover:translate-x-1"
                />
              </span>
            ) : (
              <Badge variant="outline" className="shrink-0">
                Coming soon
              </Badge>
            )}
          </>
        );

        return (
          <li key={entry.slug}>
            {available ? (
              <Link
                href={`/learn/${entry.level}/${entry.slug}`}
                className={cn(
                  rowClass,
                  "group transition-colors hover:bg-surface-hover",
                )}
              >
                {row}
              </Link>
            ) : (
              <div className={rowClass}>{row}</div>
            )}
          </li>
        );
      })}
    </ol>
  );
}