
import { simulatorFeatureIcons } from "@/components/simulator/feature-icons";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { simulatorFeatures } from "@/content/simulator";

export function SimulatorPreview() {
  return (
    <Section id="simulator-preview">
      <div className="rounded-2xl border bg-surface p-6 sm:p-10 lg:p-12">
        <div className="max-w-3xl">
          <Badge>Coming Soon</Badge>

          <h2 className="mt-5 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Your Learning. Your Practice Environment.
          </h2>

          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            We are developing a planned paper-trading simulator so learners can
            practise order mechanics, exit planning, and trade logging with
            virtual capital after studying the lessons.
          </p>
        </div>

        <h3 className="mt-10 text-sm font-semibold tracking-widest text-primary uppercase">
          Planned features (in development)
        </h3>

        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {simulatorFeatures.map((feature) => {
            const Icon = simulatorFeatureIcons[feature.id];

            return (
              <li
                key={feature.id}
                className="flex flex-col rounded-xl border bg-charcoal/70 p-4"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon aria-hidden="true" className="size-4" />
                  </span>

                  <span className="text-base font-semibold leading-snug text-foreground">
                    {feature.label}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {feature.description}
                </p>
              </li>
            );
          })}
        </ul>

        <div className="mt-8">
  <ButtonLink href="/simulator" size="lg" variant="primary">
    Explore Upcoming Features
  </ButtonLink>
</div>
      </div>
    </Section>
  );
}
