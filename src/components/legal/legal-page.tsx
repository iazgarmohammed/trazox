import type { Metadata } from "next";
import Link from "next/link";
import { CalendarDays } from "lucide-react";
import { ContentBlocks } from "@/components/learn/content-renderer";
import { LessonSection } from "@/components/learn/lesson-parts";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import type { LegalSlug } from "@/content/legal-types";
import { formatDate } from "@/lib/format";
import { getLegalDocument, isReviewed, legalDocuments } from "@/lib/legal";
import { slugify } from "@/lib/slugify";

export function legalMetadata(slug: LegalSlug): Metadata {
  const doc = getLegalDocument(slug);
  return {
    title: doc.title,
    description: doc.description,
    alternates: { canonical: `/${slug}` },
    ...(isReviewed(doc) ? {} : { robots: { index: false, follow: true } }),
  };
}

export function LegalPage({ slug }: { slug: LegalSlug }) {
  const doc = getLegalDocument(slug);
  const others = legalDocuments.filter((entry) => entry.slug !== slug);

  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: doc.title }]}
        eyebrow="Legal"
        title={doc.title}
        description={doc.intro}
      >
        <p className="inline-flex items-center gap-2 text-sm text-muted">
          <CalendarDays aria-hidden="true" className="size-4" />
          Last updated <time dateTime={doc.updatedAt}>{formatDate(doc.updatedAt)}</time>
        </p>
      </PageHeader>

      <Section containerClassName="max-w-3xl" className="py-10 sm:py-12 lg:py-14">
        <div className="space-y-12">

          {doc.sections.map((section) => (
            <LessonSection
              key={section.heading}
              id={slugify(section.heading)}
              title={section.heading}
            >
              <ContentBlocks blocks={section.blocks} />
            </LessonSection>
          ))}

          <div>
            <h2 className="text-lg font-bold">Related policies</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {others.map((entry) => (
                <li key={entry.slug}>
                  <Link
                    href={`/${entry.slug}`}
                    className="inline-flex h-9 items-center rounded-full border bg-surface px-4 text-sm font-semibold transition-colors hover:border-primary/60 hover:text-primary"
                  >
                    {entry.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
    </>
  );
}