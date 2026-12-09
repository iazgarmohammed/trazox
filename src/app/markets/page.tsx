import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Callout } from "@/components/ui/callout";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { marketGroups } from "@/content/markets-plan";
import { getMarketCards } from "@/lib/markets";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Markets",
  description:
    "Educational overviews of the Indian equity market, NSE, BSE, NIFTY 50, SENSEX, BANK NIFTY and the equity, futures, options, commodity and currency markets.",
  alternates: { canonical: "/markets" },
};

const cardClass = "flex h-full flex-col rounded-2xl border bg-surface p-6";

export default function MarketsPage() {
  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Markets" }]}
        eyebrow="Markets"
        title="Understand the Markets"
        description="Educational overviews of how each market works, the terms you will meet and the lessons that explain them in depth."
      />
      <Section className="py-10 sm:py-12 lg:py-14">
        <Callout title="Education only, with no live data" className="mb-12">
          These pages explain how markets work. They show no live prices, index levels or
          market data, and a page appears here as a link only after it has been written and
          reviewed.
        </Callout>

        <div className="space-y-14">
          {marketGroups.map((group) => (
            <section key={group.slug} aria-labelledby={`group-${group.slug}`}>
              <h2 id={`group-${group.slug}`} className="text-2xl font-bold">
                {group.label}
              </h2>
              <p className="mt-2 max-w-2xl text-muted">{group.description}</p>
              <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {getMarketCards(group.slug).map((market) => {
                  const body = (
                    <>
                      <div className="flex items-start justify-between gap-3">
                        <h3
                          className={cn(
                            "text-lg font-bold",
                            !market.published && "text-muted",
                          )}
                        >
                          {market.title}
                        </h3>
                        {!market.published && (
                          <Badge variant="outline" className="shrink-0">
                            Coming soon
                          </Badge>
                        )}
                      </div>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                        {market.summary}
                      </p>
                      {market.published && (
                        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold">
                          Read overview
                          <ArrowRight
                            aria-hidden="true"
                            className="size-4 transition-transform group-hover:translate-x-1"
                          />
                        </span>
                      )}
                    </>
                  );
                  return (
                    <li key={market.slug}>
                      {market.published ? (
                        <Link
                          href={`/markets/${market.slug}`}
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
            </section>
          ))}
        </div>
      </Section>
    </>
  );
}