
import type { Metadata } from "next";
import Link from "next/link";
import { Check, X } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "TRAZOX makes financial-market education more accessible through structured, practical lessons. Read our mission, vision, values and what we do and do not offer.",
  alternates: { canonical: "/about" },
};

const values = [
  {
    title: "Accessibility",
    text: "Everything public on TRAZOX is free to read, with no registration. We use plain language and define terms when we first use them.",
  },
  {
    title: "Education",
    text: "We teach concepts in a sequence, with formulas, worked examples and quizzes, instead of tips and tricks.",
  },
  {
    title: "Transparency",
    text: "We say what we do not offer, label every example as hypothetical and describe the limits of every method we explain.",
  },
  {
    title: "Discipline",
    text: "We put risk, costs and process ahead of excitement about returns.",
  },
  {
    title: "Risk Awareness",
    text: "We explain potential losses, uncertainty and trade-offs so learners understand the risks involved before evaluating any trading strategy.",
  },
  {
    title: "Continuous Improvement",
    text: "Pages show when they were last updated, and we correct errors when readers point them out.",
  },
];

const offers = [
  "Structured written lessons across five learning levels",
  "Articles, a glossary, market overviews and reading guides",
  "Worked examples that use invented companies and numbers",
  "A paper-trading simulator, which is in development and not available yet",
];

const doesNot = [
  "Give investment advice, trading tips or research recommendations",
  "Act as a broker or hold your money or securities",
  "Claim SEBI registration, exchange approval or regulatory authorisation",
  "Promise or imply any return",
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
        eyebrow="About Us"
        title="Making Financial Market Education More Accessible."
        description="TRAZOX was envisioned to make financial-market learning more structured, accessible and practical."
      />

      <Section containerClassName="max-w-3xl" className="py-10 sm:py-12 lg:py-14">
        <div className="space-y-5 text-lg leading-8 text-foreground/80">
          <p>
            We believe that understanding financial markets requires more than isolated
            information. It requires a learning journey built around clear explanations,
            consistent education and practical understanding.
          </p>
          <p>
            TRAZOX aims to bring these experiences together through a connected financial
            education ecosystem.
          </p>
        </div>
      </Section>

      <Section className="border-y bg-surface/40" containerClassName="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border bg-surface p-6 sm:p-8">
          <p className="text-xs font-semibold tracking-widest text-primary uppercase">Mission</p>
          <p className="mt-4 text-xl leading-relaxed font-semibold">
            To make financial-market education accessible through structured, practical and
            easy-to-understand learning experiences.
          </p>
        </div>
        <div className="rounded-2xl border bg-surface p-6 sm:p-8">
          <p className="text-xs font-semibold tracking-widest text-primary uppercase">Vision</p>
          <p className="mt-4 text-xl leading-relaxed font-semibold">
            To build an integrated ecosystem where anyone can develop financial-market
            knowledge and understand trading concepts with confidence.
          </p>
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="Core values" title="What We Hold Ourselves To." />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((value, index) => (
            <li key={value.title} className="rounded-2xl border bg-surface p-6">
              <span className="text-sm font-semibold text-primary tabular-nums">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 text-lg font-bold">{value.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{value.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section className="border-y bg-surface/40">
        <SectionHeading
          eyebrow="Being clear"
          title="What TRAZOX Is, and Is Not."
          description="TRAZOX is an educational website. Knowing the limits matters as much as knowing the features."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border bg-surface p-6 sm:p-8">
            <h3 className="text-lg font-bold">What we offer today</h3>
            <ul className="mt-5 space-y-3">
              {offers.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed">
                  <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
                  <span className="text-foreground/80">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border bg-surface p-6 sm:p-8">
            <h3 className="text-lg font-bold">What we do not do</h3>
            <ul className="mt-5 space-y-3">
              {doesNot.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed">
                  <X aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-amber-400" />
                  <span className="text-foreground/80">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-6 text-sm text-muted">
          Read the{" "}
          <Link
            href="/educational-disclaimer"
            className="text-primary underline underline-offset-4 hover:text-primary-hover"
          >
            Educational Disclaimer
          </Link>{" "}
          and the{" "}
          <Link
            href="/risk-disclosure"
            className="text-primary underline underline-offset-4 hover:text-primary-hover"
          >
            Risk Disclosure
          </Link>
          .
        </p>
      </Section>

      <Section containerClassName="max-w-3xl">
        <SectionHeading
          eyebrow="Our content"
          title="How We Make Our Lessons."
          description="Each lesson explains one idea, uses invented companies and numbers, shows the arithmetic and states the limits and risks. A page is published only after it has been checked, and it shows the date it was last updated."
        />
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/learn" size="lg">
            Start Learning
          </ButtonLink>
          <ButtonLink href="/contact" size="lg" variant="secondary">
            Contact Us
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
