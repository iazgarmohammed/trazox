import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LevelFacts } from "@/components/learn/level-facts";
import { LevelNavigation } from "@/components/learn/level-navigation";
import { ModuleList } from "@/components/learn/module-list";
import { SpecialisationList } from "@/components/learn/specialisation-list";
import { Callout } from "@/components/ui/callout";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import {
  getAvailableModuleCount,
  getModuleSummaries,
  getPlannedModuleCount,
} from "@/lib/learning";
import {
  getLevel,
  getPublishedLessonCount,
  isLevelSlug,
  isModuleLevel,
  learningLevels,
  levelSlugs,
} from "@/lib/learning-levels";

type PageProps = { params: Promise<{ level: string }> };

export const instant = false;

export function generateStaticParams() {
  return levelSlugs.map((level) => ({ level }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { level: slug } = await params;
  if (!isLevelSlug(slug)) return {};
  const level = getLevel(slug);
  return {
    title: `${level.label}: ${level.title}`,
    description: level.description,
    alternates: { canonical: level.href },
  };
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs font-semibold tracking-widest text-muted uppercase">
        {label}
      </dt>
      <dd className="mt-1 text-2xl font-bold">{value}</dd>
    </div>
  );
}

export default async function LevelPage({ params }: PageProps) {
  const { level: slug } = await params;
  if (!isLevelSlug(slug)) notFound();

  const level = getLevel(slug);
  const position = learningLevels.findIndex((entry) => entry.slug === slug);
  const planned = getPlannedModuleCount(slug);
  const available = getAvailableModuleCount(slug);
  const lessonCount = getPublishedLessonCount(slug);
  const isPaths = slug === "specialisations";
  const showsDerivativesWarning = slug === "advanced" || isPaths;

  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Learn", href: "/learn" },
          { label: level.label },
        ]}
        eyebrow={`Level ${String(position + 1).padStart(2, "0")} · ${level.label}`}
        title={level.title}
        description={level.description}
      >
        <dl className="flex flex-wrap gap-x-12 gap-y-4">
          <Stat
            label={isPaths ? "Paths available" : "Modules available"}
            value={`${available} of ${planned}`}
          />
          <Stat label="Published lessons" value={String(lessonCount)} />
        </dl>
      </PageHeader>

      <Section>
        {showsDerivativesWarning && (
          <Callout
            tone="warning"
            title="Derivatives involve substantial risk"
            className="mb-8"
          >
            Futures and options are leveraged instruments. Losses can exceed the
            capital you put in, particularly with futures and with selling
            options. Everything here is educational and uses hypothetical
            examples.
          </Callout>
        )}

        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <LevelFacts level={level} />

          <div className="lg:col-start-1 lg:row-start-1">
            <h2 className="mb-5 text-2xl font-bold">
              {isPaths ? "Learning paths" : "Syllabus"}
            </h2>
            {isModuleLevel(slug) ? (
              <ModuleList modules={getModuleSummaries(slug)} />
            ) : (
              <SpecialisationList />
            )}
          </div>
        </div>

        <LevelNavigation
          previous={learningLevels[position - 1]}
          next={learningLevels[position + 1]}
        />
      </Section>
    </>
  );
}