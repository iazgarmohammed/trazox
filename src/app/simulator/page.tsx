import type { Metadata } from "next";
import { FeatureGrid } from "@/components/simulator/feature-grid";
import { SimulatorPreviews } from "@/components/simulator/preview-art";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { ContentBlocks } from "@/components/learn/content-renderer";
import { simulatorComparison, simulatorFaqs } from "@/content/simulator";

export const metadata: Metadata = {
  title: "Paper Trading Simulator (Coming Soon)",
  description:
    "TRAZOX is developing a paper-trading simulator for practising with virtual capital. It is not available yet. See what is planned and what to learn first.",
  alternates: { canonical: "/simulator" },
};

export default function SimulatorPage() {
  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Simulator" }]}
        eyebrow="Simulator"
        title="Practice Without Putting Your Capital at Risk."
        description="We are developing a dedicated paper-trading environment where learners can explore market strategies using virtual capital and build practical market understanding."
      >
        <div className="flex flex-wrap items-center gap-3">
          <Badge>Coming Soon</Badge>
          <span className="text-sm text-muted">In development. Not available yet.</span>
        </div>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/learn" size="lg">
            Start Learning
          </ButtonLink>
          <ButtonLink href="#planned-features" size="lg" variant="secondary">
            See Planned Features
          </ButtonLink>
        </div>
      </PageHeader>

      <Section id="planned-features" className="border-t">
        <SectionHeading
          eyebrow="Planned features"
          title="What We Are Planning to Build."
          description="Every feature below is planned, not available. Where a matching lesson exists, the link shows what to learn first."
        />
        <div className="mt-12">
          <FeatureGrid />
        </div>
      </Section>

      <Section className="border-y bg-surface/40">
        <SectionHeading
          eyebrow="Concept illustrations"
          title="A Rough Idea of the Layout."
          description="These drawings are simplified concepts with no real or sample data. The finished product may look and work differently."
        />
        <div className="mt-12">
          <SimulatorPreviews />
        </div>
      </Section>

      <Section containerClassName="max-w-4xl">
        <SectionHeading
          eyebrow="Be realistic"
          title="What Practice Can and Cannot Teach."
          description="A simulator is a useful place to test a plan and see how orders and risk limits behave. It is not the same as real trading."
        />
        
        <div className="mt-10 space-y-6">
          <ContentBlocks blocks={[simulatorComparison]} />
        </div>
      </Section>

      <Section id="faq" containerClassName="max-w-4xl" className="border-t">
        <SectionHeading eyebrow="FAQ" title="Questions About the Simulator" align="center" />
        <div className="mt-12">
          <FaqAccordion items={simulatorFaqs} />
        </div>
      </Section>

      <Section className="pt-0 sm:pt-0 lg:pt-0">
        <div className="rounded-3xl border bg-[radial-gradient(70%_100%_at_50%_0%,rgb(15_185_177/0.14),transparent)] bg-surface px-6 py-14 text-center sm:px-10 sm:py-16">
          <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            While You Wait, Learn the Concepts.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            The lessons already cover what the simulator is planned to use. You can work
            through them without an account or any money.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ButtonLink href="/learn" size="lg">
              Start Learning
            </ButtonLink>
            <ButtonLink href="/resources/articles" size="lg" variant="secondary">
              Read Articles
            </ButtonLink>
            <ButtonLink href="/resources/glossary" size="lg" variant="secondary">
              Browse the Glossary
            </ButtonLink>
          </div>
        </div>
      </Section>
    </>
  );
}