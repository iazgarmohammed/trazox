import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { getSimulatorFeatures } from "@/lib/simulator";
import { simulatorFeatureIcons } from "./feature-icons";

export function FeatureGrid() {
  const features = getSimulatorFeatures();

  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {features.map((feature) => {
        const Icon = simulatorFeatureIcons[feature.id];
        return (
          <li
            key={feature.id}
            className="flex h-full flex-col rounded-2xl border bg-surface p-6"
          >
            <div className="flex items-start justify-between gap-3">
              <span className="inline-flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon aria-hidden="true" className="size-5" />
              </span>
              <Badge variant="outline">Planned</Badge>
            </div>
            <h3 className="mt-5 text-lg font-bold">{feature.label}</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
              {feature.description}
            </p>
            {feature.learn && (
              <Link
                href={feature.learn.href}
                className="group mt-5 inline-flex items-start gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary-hover"
              >
                <span>Learn first: {feature.learn.title}</span>
                <ArrowRight
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 transition-transform group-hover:translate-x-1"
                />
              </Link>
            )}
          </li>
        );
      })}
    </ul>
  );
}