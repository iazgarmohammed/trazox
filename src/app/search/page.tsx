import type { Metadata } from "next";
import { SearchBrowser } from "@/components/search/search-browser";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { getSearchItems } from "@/lib/search-index";

export const metadata: Metadata = {
  title: "Search",
  description: "Search TRAZOX lessons, glossary terms and articles.",
  // Search result pages should not appear in search engines.
  robots: { index: false, follow: true },
};

export default function SearchPage() {
  const items = getSearchItems();

  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Search" }]}
        title="Search TRAZOX"
        description="Find a lesson, a glossary term or an article. Searches match titles, descriptions and key terms, not the full text of each page."
      />
      <Section containerClassName="max-w-4xl" className="py-10 sm:py-12 lg:py-14">
        <SearchBrowser items={items} />
      </Section>
    </>
  );
}