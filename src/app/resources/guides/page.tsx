import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock, FileDown } from "lucide-react";
import { Callout } from "@/components/ui/callout";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { getGuideReadingMinutes, publishedGuides } from "@/lib/guides";

export const metadata: Metadata = {
  title: "Trading Guides",
  description:
    "Structured guides that bring TRAZOX lessons together into one reading path: stock market basics, technical analysis, options, risk management and trading psychology.",
  alternates: { canonical: "/resources/guides" },
};

export default function GuidesPage() {
  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Trading Guides" }]}
        eyebrow="Resources"
        title="Trading Guides"
        description="Each guide gives you an ordered path through the lessons on one subject, with the reasoning for why each step comes where it does."
      />
      <Section containerClassName="max-w-4xl" className="py-10 sm:py-12 lg:py-14">
        {publishedGuides.length === 0 ? (
          <Callout title="Guides are published progressively">
            No guides are published yet. A guide appears here only after it has been written
            and reviewed.
          </Callout>
        ) : (
          <ul className="space-y-5">
            {publishedGuides.map((guide) => (
              <li key={guide.slug}>
                <Link
                  href={`/resources/guides/${guide.slug}`}
                  className="group block rounded-2xl border bg-surface p-6 transition-colors hover:border-primary/50 hover:bg-surface-hover sm:p-8"
                >
                  <h2 className="text-xl font-bold transition-colors group-hover:text-primary">
                    {guide.title}
                  </h2>
                  <p className="mt-2 leading-relaxed text-muted">{guide.description}</p>
                  <p className="mt-3 text-sm text-muted">
                    <span className="font-semibold text-foreground">For: </span>
                    {guide.audience}
                  </p>
                  <span className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock aria-hidden="true" className="size-4" />
                      {getGuideReadingMinutes(guide)} min read
                    </span>
                    {guide.pdf && (
                      <span className="inline-flex items-center gap-1.5">
                        <FileDown aria-hidden="true" className="size-4" />
                        PDF available
                      </span>
                    )}
                    <span className="ml-auto inline-flex items-center gap-1.5 font-semibold text-foreground">
                      Read guide
                      <ArrowRight
                        aria-hidden="true"
                        className="size-4 transition-transform group-hover:translate-x-1"
                      />
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Section>
    </>
  );
}