import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  formatLessonCount,
  getAvailableModuleCount,
  getPlannedModuleCount,
} from "@/lib/learning";
import {
  getPublishedLessonCount,
  type LearningLevel,
} from "@/lib/learning-levels";

export function LevelCard({
  level,
  number,
}: {
  level: LearningLevel;
  number: number;
}) {
  const planned = getPlannedModuleCount(level.slug);
  const available = getAvailableModuleCount(level.slug);
  const lessonCount = getPublishedLessonCount(level.slug);
  const unit = level.slug === "specialisations" ? "paths" : "modules";

  return (
    <Link
      href={level.href}
      className="group grid gap-6 rounded-2xl border bg-surface p-6 transition-colors hover:border-primary/50 hover:bg-surface-hover sm:p-8 lg:grid-cols-[auto_1fr_auto] lg:items-center lg:gap-10"
    >
      <span
        aria-hidden="true"
        className="text-4xl font-bold text-primary/80 tabular-nums"
      >
        {String(number).padStart(2, "0")}
      </span>

      <div>
        <p className="text-xs font-semibold tracking-widest text-primary uppercase">
          {level.label}
        </p>
        <h2 className="mt-1 text-2xl font-bold">{level.title}</h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-muted">
          {level.description}
        </p>
        <p className="mt-4 text-sm text-muted">
          <span className="font-semibold text-foreground">Prerequisite: </span>
          {level.prerequisite}
        </p>
      </div>

      <div className="flex flex-col gap-1 text-sm text-muted lg:items-end lg:text-right">
        <span>
          {available} of {planned} {unit} available
        </span>
        <span>{formatLessonCount(lessonCount)}</span>
        <span className="mt-3 inline-flex items-center gap-1.5 font-semibold text-foreground">
          View syllabus
          <ArrowRight
            aria-hidden="true"
            className="size-4 transition-transform group-hover:translate-x-1"
          />
        </span>
      </div>
    </Link>
  );
}