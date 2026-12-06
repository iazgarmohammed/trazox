import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { specialisations } from "@/content/specialisations";
import {
  formatLessonCount,
  getPublishedLessonCountForModule,
} from "@/lib/learning";
import { cn } from "@/lib/utils";

const cardClass = "flex h-full flex-col rounded-2xl border bg-surface p-6";

export function SpecialisationList() {
  return (
    <ul className="grid gap-5 sm:grid-cols-2">
      {specialisations.map((path, index) => {
        const count = getPublishedLessonCountForModule(
          "specialisations",
          path.slug,
        );
        const available = count > 0;

        const body = (
          <>
            <div className="flex items-start justify-between gap-3">
              <span
                aria-hidden="true"
                className="inline-flex size-9 items-center justify-center rounded-lg bg-primary/10 text-sm font-bold text-primary"
              >
                {String.fromCharCode(65 + index)}
              </span>
              {available ? (
                <span className="text-sm text-muted">
                  {formatLessonCount(count)}
                </span>
              ) : (
                <Badge variant="outline">Coming soon</Badge>
              )}
            </div>
            <h3
              className={cn(
                "mt-5 text-lg font-bold",
                !available && "text-muted",
              )}
            >
              {path.title}
            </h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
              {path.description}
            </p>
            {available && (
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold">
                View path
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform group-hover:translate-x-1"
                />
              </span>
            )}
          </>
        );

        return (
          <li key={path.slug}>
            {available ? (
              <Link
                href={`/learn/specialisations/${path.slug}`}
                className={cn(
                  cardClass,
                  "group transition-colors hover:border-primary/50 hover:bg-surface-hover",
                )}
              >
                {body}
              </Link>
            ) : (
              <div className={cardClass}>{body}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}