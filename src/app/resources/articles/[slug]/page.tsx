import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarDays, Clock, List } from "lucide-react";
import { ArticleCard } from "@/components/articles/article-card";
import { ContentBlocks } from "@/components/learn/content-renderer";
import { LessonSection, TakeawaysSection } from "@/components/learn/lesson-parts";
import { ReadingProgress } from "@/components/learn/reading-progress";
import { RelatedLessons } from "@/components/learn/related-lessons";
import { TableOfContents } from "@/components/learn/table-of-contents";
import { JsonLd } from "@/components/seo/json-ld";
import { Callout } from "@/components/ui/callout";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import {
  getArticle,
  getArticleCategoryLabel,
  getArticleLessons,
  getArticleReadingMinutes,
  getArticleTocItems,
  getRelatedArticles,
  publishedArticles,
  toArticleListItem,
} from "@/lib/articles";
import { formatDate } from "@/lib/format";
import { slugify } from "@/lib/slugify";
import { siteConfig } from "@/lib/site";

export const instant = false;

type PageProps = { params: Promise<{ slug: string }> };



export function generateStaticParams() {
  const articles = publishedArticles.map((article) => ({
    slug: article.slug,
  }));

  return articles.length > 0
    ? articles
    : [{ slug: "__articles-placeholder__" }];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  const path = `/resources/articles/${article.slug}`;
  return {
    title: article.title,
    description: article.description,
    alternates: { canonical: path },
    // Next.js replaces (does not merge) the layout's openGraph.
    openGraph: {
      type: "article",
      siteName: siteConfig.name,
      locale: "en_IN",
      title: article.title,
      description: article.description,
      url: path,
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
    },
  };
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const minutes = getArticleReadingMinutes(article);
  const categoryLabel = getArticleCategoryLabel(article.category);
  const toc = getArticleTocItems(article);
  const lessons = getArticleLessons(article);
  const related = getRelatedArticles(article);

  const publisher = {
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
  };

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    inLanguage: "en-IN",
    isAccessibleForFree: true,
    articleSection: categoryLabel,
    keywords: article.tags.join(", "),
    timeRequired: `PT${minutes}M`,
    mainEntityOfPage: new URL(
      `/resources/articles/${article.slug}`,
      siteConfig.url,
    ).toString(),
    author: publisher,
    publisher,
  };

  return (
    <>
      <ReadingProgress targetId="article-body" />
      <JsonLd data={articleJsonLd} />

      <PageHeader
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Articles", href: "/resources/articles" },
          { label: article.title },
        ]}
        eyebrow={categoryLabel}
        title={article.title}
        description={article.intro}
      >
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
          <li className="inline-flex items-center gap-2">
            <Clock aria-hidden="true" className="size-4" />
            {minutes} min read
          </li>
          <li className="inline-flex items-center gap-2">
            <CalendarDays aria-hidden="true" className="size-4" />
            <span>
              Published{" "}
              <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
              {article.updatedAt !== article.publishedAt && (
                <>
                  {" "}
                  · Updated{" "}
                  <time dateTime={article.updatedAt}>{formatDate(article.updatedAt)}</time>
                </>
              )}
            </span>
          </li>
        </ul>
      </PageHeader>

      <Section className="py-10 sm:py-12 lg:py-14">
        <div className="mx-auto grid max-w-3xl gap-10 xl:max-w-none xl:grid-cols-[minmax(0,48rem)_13rem] xl:justify-center xl:gap-16">
          <div className="min-w-0">
            <details className="group mb-8 rounded-xl border bg-surface xl:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-sm font-semibold [&::-webkit-details-marker]:hidden">
                <span className="flex items-center gap-2">
                  <List aria-hidden="true" className="size-4 text-primary" />
                  On this page
                </span>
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

            <article id="article-body" className="min-w-0 space-y-12">
              {article.sections.map((section) => (
                <LessonSection
                  key={section.heading}
                  id={slugify(section.heading)}
                  title={section.heading}
                >
                  <ContentBlocks blocks={section.blocks} />
                </LessonSection>
              ))}

              <TakeawaysSection items={article.keyTakeaways} />

              <LessonSection id="faqs" title="Frequently asked questions">
                <FaqAccordion items={article.faqs} />
              </LessonSection>

              <RelatedLessons lessons={lessons} />

              {related.length > 0 && (
                <LessonSection id="related-articles" title="Related articles">
                  <ul className="grid gap-4 sm:grid-cols-2">
                    {related.map((entry) => (
                      <li key={entry.slug}>
                        <ArticleCard item={toArticleListItem(entry)} />
                      </li>
                    ))}
                  </ul>
                </LessonSection>
              )}

              <Callout title="Educational content only">
                This article uses hypothetical numbers to explain concepts. It is not
                investment advice or a recommendation to buy or sell any financial
                instrument. Read the{" "}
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