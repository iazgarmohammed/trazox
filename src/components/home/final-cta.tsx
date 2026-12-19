import { ButtonLink } from "@/components/ui/button";
import { Section } from "@/components/ui/section";

export function FinalCta() {
  return (
    <Section className="pt-0 sm:pt-0 lg:pt-0">
      <div className="rounded-3xl border bg-[radial-gradient(70%_100%_at_50%_0%,rgb(15_185_177/0.14),transparent)] bg-surface px-6 py-14 text-center sm:px-10 sm:py-16">
        <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight text-balance sm:text-4xl">
          Your Market Learning Journey Starts Here.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
          Build your knowledge one concept at a time. Explore the world of
          financial markets with TRAZOX.
        </p>
        <div className="mt-8">
          <ButtonLink href="/learn" size="lg">
            Start Learning
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}