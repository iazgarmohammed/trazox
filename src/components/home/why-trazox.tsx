import {
  Calculator,
  Lightbulb,
  Library,
  ListOrdered,
  Repeat,
  TrendingUp,
} from "lucide-react";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";

const features = [
  {
    title: "Structured Education",
    icon: ListOrdered,
    description: "Learn concepts in a progressive sequence.",
  },
  {
    title: "Beginner-Friendly Explanations",
    icon: Lightbulb,
    description:
      "Understand complex financial concepts through clear language.",
  },
  {
    title: "Practical Examples",
    icon: Calculator,
    description:
      "Learn with hypothetical numerical examples and illustrations.",
  },
  {
    title: "Comprehensive Resources",
    icon: Library,
    description: "Explore lessons, articles, guides and glossary terms.",
  },
  {
    title: "Progressive Learning",
    icon: TrendingUp,
    description:
      "Move from market fundamentals to advanced trading concepts.",
  },
  {
    title: "Continuous Learning",
    icon: Repeat,
    description:
      "Build knowledge consistently instead of relying on scattered information.",
  },
];

export function WhyTrazox() {
  return (
    <Section className="border-y bg-surface/40">
      <SectionHeading
        eyebrow="Why TRAZOX"
        title="Built Around the Way People Learn."
        align="center"
      />
      <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <li
            key={feature.title}
            className="rounded-2xl border bg-surface p-6 transition-colors hover:border-primary/50"
          >
            <span className="inline-flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <feature.icon aria-hidden="true" className="size-5" />
            </span>
            <h3 className="mt-5 text-lg font-bold">{feature.title}</h3>
            <p className="mt-2 leading-relaxed text-white/80">
              {feature.description}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}