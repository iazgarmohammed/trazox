import {
  Activity,
  ArrowLeftRight,
  ChartCandlestick,
  Crosshair,
  Eye,
  FlaskConical,
  NotebookPen,
  Table,
  Wallet,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Section } from "@/components/ui/section";

const plannedFeatures = [
  { label: "Virtual trading capital", icon: Wallet },
  { label: "Simulated orders", icon: ArrowLeftRight },
  { label: "Market watch", icon: Eye },
  { label: "Candlestick charts", icon: ChartCandlestick },
  { label: "Options chain", icon: Table },
  { label: "Stop-loss and target management", icon: Crosshair },
  { label: "Trade journal", icon: NotebookPen },
  { label: "Performance analytics", icon: Activity },
  { label: "Strategy testing", icon: FlaskConical },
];

export function SimulatorPreview() {
  return (
    <Section>
      <div className="rounded-3xl border bg-surface p-6 sm:p-10 lg:p-14">
        <div className="max-w-3xl">
          <Badge>Coming Soon</Badge>
          <h2 className="mt-5 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Your Learning. Your Practice Environment.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            We are working on a dedicated paper-trading simulator that will help
            learners explore trading strategies in a simulated environment using
            virtual capital.
          </p>
        </div>

        <h3 className="mt-10 text-sm font-semibold tracking-widest text-muted uppercase">
          Planned features
        </h3>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {plannedFeatures.map((feature) => (
            <li
              key={feature.label}
              className="flex items-center gap-3 rounded-xl border bg-charcoal/60 px-4 py-3 text-sm font-medium"
            >
              <feature.icon
                aria-hidden="true"
                className="size-5 shrink-0 text-primary"
              />
              {feature.label}
            </li>
          ))}
        </ul>

        <p className="mt-6 text-sm text-muted">
          The simulator is in development. None of these features are available
          yet.
        </p>

        <div className="mt-8">
          <ButtonLink href="/simulator" size="lg">
            Explore Upcoming Features
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}