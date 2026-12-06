import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { HeroChart } from "./hero-chart";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b bg-[radial-gradient(60%_50%_at_75%_15%,rgb(15_185_177/0.12),transparent)]">
      <Container className="grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:py-28">
        <div>
          <Badge>Financial Market Education</Badge>
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            Understand the Markets. Build Your Trading Knowledge.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            From financial market fundamentals to advanced trading concepts,
            TRAZOX gives you a structured learning environment to understand,
            explore and develop your financial-market knowledge.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/learn" size="lg">
              Start Learning
            </ButtonLink>
            <ButtonLink href="#learning-paths" size="lg" variant="secondary">
              Explore Learning Paths
            </ButtonLink>
          </div>
        </div>

        <HeroChart />
      </Container>
    </section>
  );
}