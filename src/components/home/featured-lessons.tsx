import { Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { getFeaturedLessons } from "@/lib/featured";
import { getLevel } from "@/lib/learning-levels";
import {
  getLessonHref,
  getLessonId,
  getModuleInfo,
  getReadingMinutes,
} from "@/lib/lessons";

export function FeaturedLessons() {
  const lessons = getFeaturedLessons();
  // No published lessons means no section. Never show empty or invented cards.
  if (lessons.length === 0) return null;

  return (
    <Section id="featured-lessons">
      <SectionHeading
        eyebrow="Featured Lessons"
        title="Explore What You Want to Learn."
        description="A selection of lessons from across the learning levels. Each one includes worked examples, a quiz and links to related topics."
      />
      <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {lessons.map((lesson) => {
          const level = getLevel(lesson.level);
          const moduleTitle = getModuleInfo(lesson.level, lesson.module)?.title;
          return (
            <li key={getLessonId(lesson)}>
              <article className="flex h-full flex-col rounded-2xl border bg-surface p-6 transition-colors hover:border-primary/50 hover:bg-surface-hover">
                <div className="flex items-center justify-between gap-3">
                  <Badge>{level.label}</Badge>
                  <span className="inline-flex items-center gap-1.5 text-xs text-white/70">
                    <Clock aria-hidden="true" className="size-3.5" />
                    {getReadingMinutes(lesson)} min read
                  </span>
                </div>
                {moduleTitle && (
                  <p className="mt-4 text-xs font-semibold tracking-widest text-white/70 uppercase">
                    {moduleTitle}
                  </p>
                )}
                <h3 className="mt-2 text-lg font-bold">{lesson.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-white/80">
                  {lesson.description}
                </p>
                <div className="mt-6">
                  <ButtonLink href={getLessonHref(lesson)} variant="secondary" size="sm">
                    Read Lesson
                    <span className="sr-only">: {lesson.title}</span>
                  </ButtonLink>
                </div>
              </article>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}