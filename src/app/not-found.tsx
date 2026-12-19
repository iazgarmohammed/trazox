import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button";
import { Section } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <Section containerClassName="max-w-2xl text-center" className="py-24 sm:py-32">
      <p className="text-sm font-semibold tracking-widest text-primary uppercase">Error 404</p>
      <h1 className="mt-4 text-4xl font-bold tracking-tight text-balance sm:text-5xl">
        We could not find that page.
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-muted">
        The address may be mistyped, or the page may not be published yet. Lessons and
        articles appear only after they have been written and reviewed.
      </p>
      <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <ButtonLink href="/learn" size="lg">
          Browse the lessons
        </ButtonLink>
        <ButtonLink href="/search" size="lg" variant="secondary">
          Search TRAZOX
        </ButtonLink>
        <ButtonLink href="/" size="lg" variant="ghost">
          Go to the homepage
        </ButtonLink>
      </div>
    </Section>
  );
}