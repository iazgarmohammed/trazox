import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CalendarDays, Clock, FileDown, List } from "lucide-react";
import { ContentBlocks } from "@/components/learn/content-renderer";
import { LessonSection, TakeawaysSection } from "@/components/learn/lesson-parts";
import { ReadingProgress } from "@/components/learn/reading-progress";
import { TableOfContents } from "@/components/learn/table-of-contents";
import { JsonLd } from "@/components/seo/json-ld";
import { buttonStyles } from "@/components/ui/button";
import { Callout } from "@/components/ui/callout";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { formatDate } from "@/lib/format";
import {
  getGuide,
  getGuideReadingMinutes,
  getGuideReadingPath,
  getGuideTocItems,
  getRelatedGuides,
  publishedGuides,
} from "@/lib/guides";
import { getLevel } from "@/lib/learning-levels";
import { getLessonHref, getLessonId, getModuleInfo } from "@/lib/lessons";
import { siteConfig } from "@/lib/site";
import { slugify } from "@/lib/slugify";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  const params = publishedGuides.map((guide) => ({
    slug: guide.slug,
  }));

  return params.length > 0
    ? params
    : [{ slug: "__guides-placeholder__" }];
}

export const instant = false;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};
  const path = `/resources/guides/${guide.slug}`;
  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical: path },
    // Next.js replaces (does not merge) the layout's openGraph.
    openGraph: {
      type: "article",
      siteName: siteConfig.name,
      locale: "en_IN",
      title: guide.title,
      description: guide.description,
      url: path,
      publishedTime: guide.publishedAt,
      modifiedTime: guide.updatedAt,
    },
  };
}

export default async function GuidePage({ params }: PageProps) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const minutes = getGuideReadingMinutes(guide);
  const toc = getGuideTocItems(guide);
  const readingPath = getGuideReadingPath(guide);
  const related = getRelatedGuides(guide);

  const publisher = { "@type": "Organization", name: siteConfig.name, url: siteConfig.url };
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    datePublished: guide.publishedAt,
    dateModified: guide.updatedAt,
    inLanguage: "en-IN",
    isAccessibleForFree: true,
    articleSection: "Trading Guides",
    timeRequired: `PT${minutes}M`,
    mainEntityOfPage: new URL(`/resources/guides/${guide.slug}`, siteConfig.url).toString(),
    author: publisher,
    publisher,
  };

  return (
    <>
      <ReadingProgress targetId="guide-body" />
      <JsonLd data={articleJsonLd} />

      <PageHeader
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Trading Guides", href: "/resources/guides" },
          { label: guide.title },
        ]}
        eyebrow="Guide"
        title={guide.title}
        description={guide.intro}
      >
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
          <li className="inline-flex items-center gap-2">
            <Clock aria-hidden="true" className="size-4" />
            {minutes} min read
          </li>
          <li className="inline-flex items-center gap-2">
            <CalendarDays aria-hidden="true" className="size-4" />
            <span>
              Updated <time dateTime={guide.updatedAt}>{formatDate(guide.updatedAt)}</time>
            </span>
          </li>
        </ul>
        <p className="mt-4 max-w-2xl text-sm text-muted">
          <span className="font-semibold text-foreground">Who it is for: </span>
          {guide.audience}
        </p>
        {guide.pdf && (
          <div className="mt-6">
            <a
              href={guide.pdf}
              download
              className={buttonStyles({ variant: "secondary", size: "md" })}
            >
              <FileDown aria-hidden="true" className="size-4" />
              Download PDF
            </a>
          </div>
        )}
      </PageHeader>

      <Section className="py-10 sm:py-12 lg:py-14">
        <div className="mx-auto grid max-w-3xl gap-10 xl:max-w-none xl:grid-cols-[minmax(0,48rem)_13rem] xl:justify-center xl:gap-16">
          <div className="min-w-0">
            <details className="mb-8 rounded-xl border bg-surface xl:hidden">
              <summary className="flex cursor-pointer list-none items-center gap-2 px-4 py-3 text-sm font-semibold [&::-webkit-details-marker]:hidden">
                <List aria-hidden="true" className="size-4 text-primary" />
                On this page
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

            <article id="guide-body" className="min-w-0 space-y-12">
              {guide.sections.map((section) => (
                <LessonSection
                  key={section.heading}
                  id={slugify(section.heading)}
                  title={section.heading}
                >
                  <ContentBlocks blocks={section.blocks} />
                </LessonSection>
              ))}

              <TakeawaysSection items={guide.keyTakeaways} />

              <LessonSection id="reading-path" title="Lessons to read, in order">
                <ol className="space-y-3">
                  {readingPath.map(({ lesson, why }, index) => {
                    const info = getModuleInfo(lesson.level, lesson.module);
                    return (
                      <li key={getLessonId(lesson)}>
                        <Link
                          href={getLessonHref(lesson)}
                          className="group flex gap-4 rounded-2xl border bg-surface p-5 transition-colors hover:border-primary/50 hover:bg-surface-hover"
                        >
                          <span
                            aria-hidden="true"
                            className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-charcoal"
                          >
                            {index + 1}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block text-xs font-semibold tracking-widest text-primary uppercase">
                              {getLevel(lesson.level).label}
                              {info ? ` · ${info.title}` : ""}
                            </span>
                            <span className="mt-1 block font-bold">{lesson.title}</span>
                            <span className="mt-1 block text-sm leading-relaxed text-muted">
                              {why}
                            </span>
                          </span>
                          <ArrowRight
                            aria-hidden="true"
                            className="mt-1 size-4 shrink-0 text-muted transition-transform group-hover:translate-x-1"
                          />
                        </Link>
                      </li>
                    );
                  })}
                </ol>
              </LessonSection>

              <LessonSection id="faqs" title="Frequently asked questions">
                <FaqAccordion items={guide.faqs} />
              </LessonSection>

              {related.length > 0 && (
                <LessonSection id="related-guides" title="Related guides">
                  <ul className="grid gap-4 sm:grid-cols-2">
                    {related.map((entry) => (
                      <li key={entry.slug}>
                        <Link
                          href={`/resources/guides/${entry.slug}`}
                          className="group block h-full rounded-2xl border bg-surface p-5 transition-colors hover:border-primary/50 hover:bg-surface-hover"
                        >
                          <span className="font-bold">{entry.title}</span>
                          <span className="mt-2 block text-sm leading-relaxed text-muted">
                            {entry.description}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </LessonSection>
              )}

              <Callout title="Educational content only">
                This guide uses hypothetical numbers to explain concepts. It is not investment
                advice or a recommendation to buy or sell any financial instrument. Read the{" "}
                <Link
                  href="/educational-disclaimer"
                  className="text-primary underline underline-offset-4 hover:text-primary-hover"
                >
                  Educational Disclaimer
                </Link>
                .
              </Callout>
            </article>
          </div>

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