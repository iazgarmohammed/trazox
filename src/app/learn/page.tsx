
import type { Metadata } from "next";
import { LevelCard } from "@/components/learn/level-card";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { learningLevels } from "@/lib/learning-levels";

export const metadata: Metadata = {
  title: "Learn",
  description:
    "Five structured learning levels covering financial market foundations, technical analysis, futures and options, strategy and risk management, and specialised trading disciplines.",
  alternates: { canonical: "/learn" },
};

export default function LearnPage() {
  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Learn" }]}
        eyebrow="Learn"
        title="Structured Learning Paths for Financial Markets"
        description="Five levels, from market foundations to specialised trading disciplines. Start at the beginning, or jump to the level that matches your experience."
      />
      <Section>
        <ol className="space-y-5">
          {learningLevels.map((level, index) => (
            <li key={level.slug}>
              <LevelCard level={level} number={index + 1} />
            </li>
          ))}
        </ol>
      </Section>
    </>
  );
}
