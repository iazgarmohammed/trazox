import type { Metadata } from "next";
import { GlossaryBrowser } from "@/components/glossary/glossary-browser";
import { Callout } from "@/components/ui/callout";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { getGlossaryListItems } from "@/lib/glossary";

export const metadata: Metadata = {
  title: "Financial Glossary",
  description:
    "Search plain-language definitions of stock market, trading and options terms, each with a hypothetical example and links to related lessons.",
  alternates: { canonical: "/resources/glossary" },
};

export default function GlossaryPage() {
  const items = getGlossaryListItems();

  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Glossary" }]}
        eyebrow="Resources"
        title="Financial Glossary"
        description="Plain-language definitions of market and trading terms, each with a hypothetical example. Search by name or abbreviation, or jump to a letter."
      />
      <Section containerClassName="max-w-4xl" className="py-10 sm:py-12 lg:py-14">
        {items.length === 0 ? (
          <Callout title="Terms are published progressively">
            No glossary terms are published yet. A term appears here only after it has been
            written and reviewed.
          </Callout>
        ) : (
          <GlossaryBrowser items={items} />
        )}
      </Section>
    </>
  );
}