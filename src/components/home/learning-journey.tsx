import { Activity, BookOpen, Target } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";

const steps = [
  {
    title: "Learn",
    icon: BookOpen,
    badge: null,
    description:
      "Build your understanding of financial markets through structured lessons, educational materials and practical explanations.",
  },
  {
    title: "Practice",
    icon: Activity,
    badge: "Simulator Coming Soon",
    description:
      "Prepare to apply your knowledge through our upcoming paper-trading simulator, designed around simulated market experiences.",
  },
  {
    title: "Master",
    icon: Target,
    badge: null,
    description:
      "Develop market awareness, understand risk and build a disciplined approach to financial learning.",
  },
];

export function LearningJourney() {
  return (
    <Section className="border-y bg-surface/40">
      <SectionHeading
        eyebrow="The TRAZOX Learning Journey"
        title="Learn. Practice. Master."
        align="center"
      />
      <ol className="mt-12 grid gap-6 md:grid-cols-3">
        {steps.map((step, index) => (
          <li
            key={step.title}
            className="rounded-2xl border bg-surface p-6 transition-colors hover:border-primary/50 sm:p-8"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <step.icon aria-hidden="true" className="size-6" />
              </span>
              <span className="text-sm font-semibold text-white/70">
                0{index + 1}
              </span>
            </div>
            <h3 className="mt-6 text-xl font-bold tracking-wide uppercase">
              {step.title}
            </h3>
            <p className="mt-3 leading-relaxed text-white/80">
              {step.description}
            </p>
            {step.badge && (
              <Badge variant="outline" className="mt-5">
                {step.badge}
              </Badge>
            )}
          </li>
        ))}
      </ol>
    </Section>
  );
}