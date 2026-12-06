import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarDays, Clock } from "lucide-react";
import { ChapterNav } from "@/components/learn/chapter-nav";
import { ChapterScroller } from "@/components/learn/chapter-scroller";
import { ContentBlocks } from "@/components/learn/content-renderer";
import { LessonMobileNav } from "@/components/learn/lesson-mobile-nav";
import { LessonPager } from "@/components/learn/lesson-pager";
import {
  LessonSection,
  MistakesSection,
  Objectives,
  TakeawaysSection,
  TerminologySection,
} from "@/components/learn/lesson-parts";
import { Quiz } from "@/components/learn/quiz";
import { ReadingProgress } from "@/components/learn/reading-progress";
import { RelatedLessons } from "@/components/learn/related-lessons";
import { TableOfContents } from "@/components/learn/table-of-contents";
import { JsonLd } from "@/components/seo/json-ld";
import { Callout } from "@/components/ui/callout";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { formatDate } from "@/lib/format";
import { getLevel, isLevelSlug } from "@/lib/learning-levels";
import { getChapters, getTocItems } from "@/lib/lesson-nav";
import {
  getAdjacentLessons,
  getLesson,
  getLessonHref,
  getLessonId,
  getModuleInfo,
  getPublishedLessonParams,
  getReadingMinutes,
  getRelatedLessons,
  getSectionId,
} from "@/lib/lessons";
import { arrangeQuiz } from "@/lib/quiz";
import { siteConfig } from "@/lib/site";

type PageProps = {
  params: Promise<{ level: string; module: string; lesson: string }>;
};

export const instant = false;

export function generateStaticParams() {
  const publishedLessons = getPublishedLessonParams();

  if (publishedLessons.length === 0) {
    return [
      {
        level: "beginner",
        module: "bid-ask-and-spread",
        lesson: "what-are-bid-ask-and-spread",
      },
    ];
  }

  return publishedLessons;
}


export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { level, module: moduleSlug, lesson: lessonSlug } = await params;
  if (!isLevelSlug(level)) return {};
  const lesson = getLesson(level, moduleSlug, lessonSlug);
  if (!lesson) return {};
  const path = getLessonHref(lesson);
  return {
    title: lesson.title,
    description: lesson.description,
    alternates: { canonical: path },
    // Next.js replaces (does not merge) the layout's openGraph, so the
    // site-wide fields are repeated here.
    openGraph: {
      type: "article",
      siteName: siteConfig.name,
      locale: "en_IN",
      title: lesson.title,
      description: lesson.description,
      url: path,
      modifiedTime: lesson.updatedAt,
    },
  };
}

export default async function LessonPage({ params }: PageProps) {
  const {
    level: levelParam,
    module: moduleSlug,
    lesson: lessonSlug,
  } = await params;
  if (!isLevelSlug(levelParam)) notFound();

  const lesson = getLesson(levelParam, moduleSlug, lessonSlug);
  const info = getModuleInfo(levelParam, moduleSlug);
  if (!lesson || !info) notFound();

  const level = getLevel(levelParam);
  const lessonId = getLessonId(lesson);
  const minutes = getReadingMinutes(lesson);
  const chapters = getChapters(levelParam, moduleSlug, lessonSlug);
  const toc = getTocItems(lesson);
  const quiz = arrangeQuiz(lessonId, lesson.quiz);
  const related = getRelatedLessons(lesson);
  const { previous, next } = getAdjacentLessons(lesson);
  const showsDerivativesWarning =
    levelParam === "advanced" || levelParam === "specialisations";

  const publisher = {
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
  };

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: lesson.title,
    description: lesson.description,
    dateModified: lesson.updatedAt,
    inLanguage: "en-IN",
    isAccessibleForFree: true,
    articleSection: level.label,
    timeRequired: `PT${minutes}M`,
    mainEntityOfPage: new URL(getLessonHref(lesson), siteConfig.url).toString(),
    author: publisher,
    publisher,
  };

  return (
    <>
      <ReadingProgress targetId="lesson-article" />
      <JsonLd data={articleJsonLd} />

      <PageHeader
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Learn", href: "/learn" },
          { label: level.label, href: level.href },
          { label: info.title, href: `/learn/${levelParam}/${moduleSlug}` },
          { label: lesson.title },
        ]}
        eyebrow={`${level.label} · ${info.title}`}
        title={lesson.title}
        description={lesson.intro}
      >
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
          <li className="inline-flex items-center gap-2">
            <Clock aria-hidden="true" className="size-4" />
            {minutes} min read
          </li>
          <li className="inline-flex items-center gap-2">
            <CalendarDays aria-hidden="true" className="size-4" />
            <span>
              Updated{" "}
              <time dateTime={lesson.updatedAt}>
                {formatDate(lesson.updatedAt)}
              </time>
            </span>
          </li>
        </ul>
      </PageHeader>

      <Section className="py-10 sm:py-12 lg:py-14">
        <LessonMobileNav
          key={lessonId}
          levelLabel={level.label}
          levelHref={level.href}
          chapters={chapters}
          toc={toc}
        />

        <div className="grid gap-10 lg:grid-cols-[15rem_minmax(0,1fr)] xl:grid-cols-[15rem_minmax(0,1fr)_13rem]">
          <ChapterScroller className="sticky top-24 hidden max-h-[calc(100dvh-8rem)] self-start overflow-y-auto pr-2 lg:block">
            <ChapterNav
              levelLabel={level.label}
              levelHref={level.href}
              chapters={chapters}
            />
          </ChapterScroller>

          <article id="lesson-article" className="min-w-0 space-y-12">
            {showsDerivativesWarning && (
              <Callout tone="warning" title="Derivatives involve substantial risk">
                Futures and options are leveraged instruments. Losses can exceed
                the capital you put in. Everything in this lesson is educational
                and uses hypothetical examples.
              </Callout>
            )}

            <Objectives items={lesson.objectives} />

            {lesson.sections.map((section) => (
              <LessonSection
                key={section.heading}
                id={getSectionId(section.heading)}
                title={section.heading}
              >
                <ContentBlocks blocks={section.blocks} />
              </LessonSection>
            ))}

            <TerminologySection items={lesson.terminology} />
            <MistakesSection items={lesson.commonMistakes} />
            <TakeawaysSection items={lesson.keyTakeaways} />

            <LessonSection id="quiz" title="Test your understanding">
              <Quiz key={lessonId} questions={quiz} />
            </LessonSection>

            <LessonSection id="faqs" title="Frequently asked questions">
              <FaqAccordion items={lesson.faqs} />
            </LessonSection>

            <RelatedLessons lessons={related} />

            <Callout title="Educational content only">
              This lesson uses hypothetical numbers to explain concepts. It is
              not investment advice or a recommendation to buy or sell any
              financial instrument. Read the{" "}
              <Link
                href="/educational-disclaimer"
                className="text-primary underline underline-offset-4 hover:text-primary-hover"
              >
                Educational Disclaimer
              </Link>
              .
            </Callout>

            <LessonPager previous={previous} next={next} />
          </article>

          <aside className="hidden xl:block">
            <div className="sticky top-24">
              <TableOfContents items={toc} />
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}