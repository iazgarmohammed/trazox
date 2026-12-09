import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Info,
  Library,
  Newspaper,
  Search,
  type LucideIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { publishedArticles } from "@/lib/articles";
import { publishedGlossary } from "@/lib/glossary";
import { publishedGuides } from "@/lib/guides";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Articles, a searchable glossary and guides that support the TRAZOX lessons on stock markets, technical analysis, options and risk.",
  alternates: { canonical: "/resources" },
};

type Resource = {
  title: string;
  description: string;
  icon: LucideIcon;
  status: string;
  /** Omit for resources that are not live yet. */
  href?: string;
};

function countLabel(count: number, singular: string, plural: string) {
  if (count === 0) return `No ${plural} published yet`;
  return `${count} ${count === 1 ? singular : plural}`;
}

export default function ResourcesPage() {
  const resources: Resource[] = [
    {
      title: "Articles",
      description:
        "Short explainers that answer one question at a time, with links to the full lessons.",
      icon: Newspaper,
      status: countLabel(publishedArticles.length, "article", "articles"),
      href: "/resources/articles",
    },
    {
      title: "Glossary",
      description:
        "Plain-language definitions of market and trading terms, each with a hypothetical example.",
      icon: BookOpen,
      status: countLabel(publishedGlossary.length, "term", "terms"),
      href: "/resources/glossary",
    },
    {
      title: "Trading Guides",
      description:
        "Structured guides that bring several lessons together into one reading path.",
      icon: Library,
      status: countLabel(publishedGuides.length, "guide", "guides"),
      href: "/resources/guides",
    },
    {
      title: "FAQs",
      description:
        "Answers to common questions about TRAZOX and what it currently offers.",
      icon: Info,
      status: "Coming soon",
    },
  ];

  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Resources" }]}
        eyebrow="Resources"
        title="Resources to Support Your Learning"
        description="Look something up, read a short explainer or search across everything on TRAZOX."
      >
        <ButtonLink href="/search" variant="secondary">
          <Search aria-hidden="true" className="size-4" />
          Search TRAZOX
        </ButtonLink>
      </PageHeader>

      <Section className="py-10 sm:py-12 lg:py-14">
        <ul className="grid gap-6 sm:grid-cols-2">
          {resources.map((resource) => {
            const Icon = resource.icon;
            const body = (
              <>
                <span className="inline-flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon aria-hidden="true" className="size-6" />
                </span>
                <h2 className="mt-6 text-xl font-bold">{resource.title}</h2>
                <p className="mt-2 flex-1 leading-relaxed text-muted">
                  {resource.description}
                </p>
                <div className="mt-6 flex items-center justify-between border-t pt-4 text-sm">
                  {resource.href ? (
                    <>
                      <span className="text-muted">{resource.status}</span>
                      <span className="inline-flex items-center gap-1.5 font-semibold">
                        Open
                        <ArrowRight
                          aria-hidden="true"
                          className="size-4 transition-transform group-hover:translate-x-1"
                        />
                      </span>
                    </>
                  ) : (
                    <Badge variant="outline">{resource.status}</Badge>
                  )}
                </div>
              </>
            );

            const cardClass = "flex h-full flex-col rounded-2xl border bg-surface p-6 sm:p-8";

            return (
              <li key={resource.title}>
                {resource.href ? (
                  <Link
                    href={resource.href}
                    className={cn(
                      cardClass,
                      "group transition-colors hover:border-primary/50 hover:bg-surface-hover",
                    )}
                  >
                    {body}
                  </Link>
                ) : (
                  <div className={cardClass}>{body}</div>
                )}
              </li>
            );
          })}
        </ul>
      </Section>
    </>
  );
}