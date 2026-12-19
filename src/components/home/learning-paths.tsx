import Link from "next/link";
import {
  ArrowRight,
  Compass,
  GraduationCap,
  Layers,
  ShieldCheck,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  getPublishedLessonCount,
  learningLevels,
  type LevelSlug,
} from "@/lib/learning-levels";
import { cn } from "@/lib/utils";

const icons: Record<LevelSlug, LucideIcon> = {
  beginner: GraduationCap,
  intermediate: TrendingUp,
  advanced: Layers,
  expert: ShieldCheck,
  specialisations: Compass,
};

function lessonCountLabel(count: number) {
  if (count === 0) return "Lessons coming soon";
  return count === 1 ? "1 lesson" : `${count} lessons`;
}

export function LearningPaths() {
  return (
    <Section id="learning-paths">
      <SectionHeading
        eyebrow="Learning Paths"
        title="Choose Your Learning Path."
        description="Structured levels covering market foundations, chart analysis, derivatives, risk management, and trading specialisations."
      />
      <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
        {learningLevels.map((level, index) => {
          const Icon = icons[level.slug];
          const count = getPublishedLessonCount(level.slug);
          return (
            <li
              key={level.slug}
              className={cn(index < 3 ? "lg:col-span-2" : "lg:col-span-3")}
            >
              <Link
                href={level.href}
                className="group flex h-full flex-col rounded-2xl border bg-surface p-6 transition-colors hover:border-primary/50 hover:bg-surface-hover sm:p-8"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon aria-hidden="true" className="size-6" />
                  </span>
                  <span className="rounded-full border bg-charcoal/70 px-3 py-1 text-xs font-medium text-white/75">
                    {lessonCountLabel(count)}
                  </span>
                </div>
                <p className="mt-6 text-xs font-semibold tracking-widest text-primary uppercase">
                  {level.label}
                </p>
                <h3 className="mt-2 text-xl font-bold">{level.title}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-white/75">
                  {level.description}
                </p>
                <div className="mt-6 flex items-center justify-between border-t pt-4 text-sm">
                  <span className="text-xs font-medium text-white/75">
                    {level.prerequisite === "None."
                      ? "No prerequisite"
                      : "Progressive path"}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-semibold text-foreground">
                    Explore path
                    <ArrowRight
                      aria-hidden="true"
                      className="size-4 transition-transform group-hover:translate-x-1"
                    />
                  </span>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}