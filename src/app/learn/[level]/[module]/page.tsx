import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LessonList } from "@/components/learn/lesson-list";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { getLevel, isLevelSlug } from "@/lib/learning-levels";
import {
  getLessonsForModule,
  getModuleInfo,
  getPublishedModuleParams,
} from "@/lib/lessons";

type PageProps = { params: Promise<{ level: string; module: string }> };

export const instant = false;

export function generateStaticParams() {
  const publishedModules = getPublishedModuleParams();
  if (publishedModules.length === 0) {
    return [
      {
        level: "beginner",
        module: "bid-ask-and-spread",
      },
    ];
  }

  return publishedModules;
}


export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { level: levelParam, module: moduleSlug } = await params;
  if (!isLevelSlug(levelParam)) return {};
  const info = getModuleInfo(levelParam, moduleSlug);
  if (!info) return {};
  const level = getLevel(levelParam);
  return {
    title: `${info.title}: ${level.label}`,
    description:
      info.description ??
      `Lessons in the ${info.title} module of the ${level.label} level on TRAZOX.`,
    alternates: { canonical: `/learn/${levelParam}/${moduleSlug}` },
  };
}

export default async function ModulePage({ params }: PageProps) {
  const { level: levelParam, module: moduleSlug } = await params;
  if (!isLevelSlug(levelParam)) notFound();

  const info = getModuleInfo(levelParam, moduleSlug);
  const moduleLessons = getLessonsForModule(levelParam, moduleSlug);
  if (!info || moduleLessons.length === 0) notFound();

  const level = getLevel(levelParam);

  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Learn", href: "/learn" },
          { label: level.label, href: level.href },
          { label: info.title },
        ]}
        eyebrow={`${level.label} · ${level.title}`}
        title={info.title}
        description={
          info.description ??
          `Lessons in this module, in the order they are meant to be read.`
        }
      />
      <Section containerClassName="max-w-4xl">
        <LessonList lessons={moduleLessons} />
      </Section>
    </>
  );
}