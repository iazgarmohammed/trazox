import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ContentBlocks } from "@/components/learn/content-renderer";
import { InlineText } from "@/components/learn/inline-text";
import { LessonSection, TerminologySection } from "@/components/learn/lesson-parts";
import { RelatedLessons } from "@/components/learn/related-lessons";
import { Callout } from "@/components/ui/callout";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { marketGroups } from "@/content/markets-plan";
import { formatDate } from "@/lib/format";
import {
  getMarket,
  getMarketLessons,
  getMarketPlanEntry,
  getRelatedMarkets,
  publishedMarkets,
} from "@/lib/markets";
import { siteConfig } from "@/lib/site";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  const params = publishedMarkets.map((market) => ({
    slug: market.slug,
  }));

  return params.length > 0
    ? params
    : [{ slug: "__markets-placeholder__" }];
}

export const instant = false;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const market = getMarket(slug);
  const plan = getMarketPlanEntry(slug);
  if (!market || !plan) return {};
  const path = `/markets/${slug}`;
  const title = `${plan.title} Explained`;
  return {
    title,
    description: market.description,
    alternates: { canonical: path },
    // Next.js replaces (does not merge) the layout's openGraph.
    openGraph: {
      type: "article",
      siteName: siteConfig.name,
      locale: "en_IN",
      title,
      description: market.description,
      url: path,
      modifiedTime: market.updatedAt,
    },
  };
}

export default async function MarketPage({ params }: PageProps) {
  const { slug } = await params;
  const market = getMarket(slug);
  const plan = getMarketPlanEntry(slug);
  if (!market || !plan) notFound();

  const group = marketGroups.find((entry) => entry.slug === plan.group);
  const lessons = getMarketLessons(market);
  const relatedMarkets = getRelatedMarkets(market);

  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Markets", href: "/markets" },
          { label: plan.title },
        ]}
        eyebrow={group?.label ?? "Markets"}
        title={plan.title}
        description={market.intro}
      />
      <Section containerClassName="max-w-3xl" className="py-10 sm:py-12 lg:py-14">
        <div className="space-y-12">
          {plan.derivatives && (
            <Callout tone="warning" title="Derivatives involve substantial risk">
              Futures, options and other leveraged contracts can produce losses larger than
              the money you put up. Everything here is educational and uses hypothetical
              examples.
            </Callout>
          )}

          <LessonSection id="definition" title="Definition">
            <div className="rounded-xl border border-primary/30 bg-primary/5 p-5 sm:p-6">
              <p className="text-lg leading-8">
                <InlineText text={market.definition} />
              </p>
            </div>
          </LessonSection>

          <LessonSection id="how-it-works" title="How it works">
            <ContentBlocks blocks={market.howItWorks} />
          </LessonSection>

          <LessonSection id="important-concepts" title="Important concepts">
            <ul className="grid gap-4 sm:grid-cols-2">
              {market.concepts.map((concept) => (
                <li key={concept.title} className="rounded-2xl border bg-surface p-5">
                  <h3 className="font-bold">{concept.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    <InlineText text={concept.text} />
                  </p>
                </li>
              ))}
            </ul>
          </LessonSection>

          <TerminologySection items={market.terminology} />

          <RelatedLessons lessons={lessons} />

          {relatedMarkets.length > 0 && (
            <div>
              <h2 className="text-lg font-bold">Related markets</h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {relatedMarkets.map((entry) => (
                  <li key={entry.slug}>
                    <Link
                      href={`/markets/${entry.slug}`}
                      className="inline-flex h-9 items-center rounded-full border bg-surface px-4 text-sm font-semibold transition-colors hover:border-primary/60 hover:text-primary"
                    >
                      {entry.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <LessonSection id="faqs" title="Frequently asked questions">
            <FaqAccordion items={market.faqs} />
          </LessonSection>

          <Callout title="Educational content only">
            This page explains how the market works. It shows no live prices, index levels or
            market data, and it is not investment advice or a recommendation to buy or sell
            anything. Read the{" "}
            <Link
              href="/educational-disclaimer"
              className="text-primary underline underline-offset-4 hover:text-primary-hover"
            >
              Educational Disclaimer
            </Link>
            .
          </Callout>

          <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-muted">
            <Link
              href="/markets"
              className="inline-flex items-center gap-2 font-semibold text-foreground transition-colors hover:text-primary"
            >
              <ArrowLeft aria-hidden="true" className="size-4" />
              All markets
            </Link>
            <span>
              Updated <time dateTime={market.updatedAt}>{formatDate(market.updatedAt)}</time>
            </span>
          </div>
        </div>
      </Section>
    </>
  );
}