import type { Metadata } from "next";
import { ArticleBrowser } from "@/components/articles/article-browser";
import { Callout } from "@/components/ui/callout";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { getArticleListItems, getCategoryCounts } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Articles",
  description:
    "Plain-language explainers on stock market basics, indices, futures and options, technical analysis, risk management and trading psychology.",
  alternates: { canonical: "/resources/articles" },
};

export default function ArticlesPage() {
  const items = getArticleListItems();
  const categories = getCategoryCounts();

  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Articles" }]}
        eyebrow="Resources"
        title="Articles on Financial Markets"
        description="Short explainers that answer one question at a time, with hypothetical examples. Each links to the full lesson where you can go deeper."
      />
      <Section className="py-10 sm:py-12 lg:py-14">
        {items.length === 0 ? (
          <Callout title="Articles are published progressively">
            No articles are published yet. An article appears here only after it has been
            written and reviewed.
          </Callout>
        ) : (
          <ArticleBrowser items={items} categories={categories} />
        )}
      </Section>
    </>
  );
}