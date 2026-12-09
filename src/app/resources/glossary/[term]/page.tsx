import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { InlineText } from "@/components/learn/inline-text";
import { RelatedLessons } from "@/components/learn/related-lessons";
import { JsonLd } from "@/components/seo/json-ld";
import { Callout } from "@/components/ui/callout";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { formatDate } from "@/lib/format";
import {
  getEntryLessons,
  getGlossaryEntry,
  getRelatedTerms,
  publishedGlossary,
} from "@/lib/glossary";
import { siteConfig } from "@/lib/site";

type PageProps = { params: Promise<{ term: string }> };

export const instant = false;

export function generateStaticParams() {
  const terms = publishedGlossary.map((entry) => ({
    term: entry.slug,
  }));

  return terms.length > 0
    ? terms
    : [{ term: "__glossary-placeholder__" }];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { term } = await params;
  const entry = getGlossaryEntry(term);
  if (!entry) return {};
  const path = `/resources/glossary/${entry.slug}`;
  return {
    title: `${entry.term}: Meaning and Example`,
    description: entry.shortDefinition,
    alternates: { canonical: path },
    // Next.js replaces (does not merge) the layout's openGraph.
    openGraph: {
      type: "article",
      siteName: siteConfig.name,
      locale: "en_IN",
      title: `${entry.term}: Meaning and Example`,
      description: entry.shortDefinition,
      url: path,
      modifiedTime: entry.updatedAt,
    },
  };
}

export default async function GlossaryTermPage({ params }: PageProps) {
  const { term } = await params;
  const entry = getGlossaryEntry(term);
  if (!entry) notFound();

  const relatedTerms = getRelatedTerms(entry);
  const lessons = getEntryLessons(entry);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "DefinedTerm",
    name: entry.term,
    description: entry.shortDefinition,
    url: new URL(`/resources/glossary/${entry.slug}`, siteConfig.url).toString(),
    inDefinedTermSet: {
      "@type": "DefinedTermSet",
      name: `${siteConfig.name} Financial Glossary`,
      url: new URL("/resources/glossary", siteConfig.url).toString(),
    },
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHeader
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Glossary", href: "/resources/glossary" },
          { label: entry.term },
        ]}
        eyebrow="Glossary"
        title={entry.term}
        description={entry.shortDefinition}
      />
      <Section containerClassName="max-w-3xl" className="py-10 sm:py-12 lg:py-14">
        <div className="space-y-6">
          {entry.explanation.map((paragraph, index) => (
            <p key={index} className="text-[1.0625rem] leading-8 text-foreground/80">
              <InlineText text={paragraph} />
            </p>
          ))}
          <div className="rounded-xl border border-primary/30 bg-primary/5 p-5 sm:p-6">
            <p className="text-xs font-semibold tracking-widest text-primary uppercase">
              Example
            </p>
            <p className="mt-2 leading-7 text-foreground/80">
              <InlineText text={entry.example} />
            </p>
          </div>
        </div>

        {relatedTerms.length > 0 && (
          <div className="mt-12">
            <h2 className="text-lg font-bold">Related terms</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {relatedTerms.map((related) => (
                <li key={related.slug}>
                  <Link
                    href={`/resources/glossary/${related.slug}`}
                    className="inline-flex h-9 items-center rounded-full border bg-surface px-4 text-sm font-semibold transition-colors hover:border-primary/60 hover:text-primary"
                  >
                    {related.term}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        {lessons.length > 0 && (
          <div className="mt-12">
            <RelatedLessons lessons={lessons} />
          </div>
        )}

        <Callout title="Educational definition" className="mt-12">
          This definition is for learning only. It is not investment advice or a
          recommendation to buy or sell anything. Read the{" "}
          <Link
            href="/educational-disclaimer"
            className="text-primary underline underline-offset-4 hover:text-primary-hover"
          >
            Educational Disclaimer
          </Link>
          .
        </Callout>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-sm text-muted">
          <Link
            href="/resources/glossary"
            className="inline-flex items-center gap-2 font-semibold text-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            All terms
          </Link>
          <span>
            Updated{" "}
            <time dateTime={entry.updatedAt}>{formatDate(entry.updatedAt)}</time>
          </span>
        </div>
      </Section>
    </>
  );
}