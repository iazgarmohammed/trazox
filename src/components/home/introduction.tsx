import { ButtonLink } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";

export function Introduction() {
  return (
    <Section className="relative z-10 bg-charcoal" containerClassName="grid gap-10 lg:grid-cols-2 lg:gap-16">
      <SectionHeading title="A Better Way to Understand Financial Markets." />
      <div className="space-y-5 text-base leading-relaxed text-white/85 sm:text-lg">
        <p>
          Financial markets can seem complicated when you are just getting
          started. Information is often scattered across different websites,
          videos and educational resources.
        </p>
        <p>
          TRAZOX brings financial-market concepts together through structured
          lessons, educational resources and a progressive learning experience.
        </p>
        <p>
          Whether you are starting from zero or exploring advanced derivatives,
          your learning journey starts here.
        </p>
        <div className="pt-2">
          <ButtonLink href="/about" variant="secondary">
            Explore TRAZOX
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}