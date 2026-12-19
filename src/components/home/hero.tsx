
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { HeroChart } from "./hero-chart";

export function Hero() {
  return (
    <section className="relative flex min-h-[650px] items-center overflow-hidden border-b bg-charcoal lg:min-h-[720px]">

      {/* EXISTING FIXED BACKGROUND VIDEO - KEEP UNCHANGED */}
      <HeroChart />

      {/* SHOWCASE VIDEO - FULL HERO BACKGROUND ONLY */}
      <video
        className="absolute inset-0 z-0 h-full w-full object-cover"
        src="/videos/trazox-showcase.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        disablePictureInPicture
        aria-hidden="true"
      />

      {/* DARK OVERLAY */}
      <div
        className="absolute inset-0 z-[1] bg-charcoal/65"
        aria-hidden="true"
      />

      {/* LEFT-TO-RIGHT GRADIENT */}
      <div
        className="absolute inset-0 z-[1] bg-gradient-to-r from-charcoal via-charcoal/75 to-charcoal/30"
        aria-hidden="true"
      />

      {/* BOTTOM FADE */}
      <div
        className="absolute inset-x-0 bottom-0 z-[1] h-40 bg-gradient-to-t from-charcoal/80 to-transparent"
        aria-hidden="true"
      />

      {/* HERO CONTENT */}
      <Container className="relative z-10 py-20 sm:py-24">
        <div className="max-w-[650px]">

          <Badge>Financial Market Education</Badge>

          <h1 className="mt-6 max-w-[620px] text-3xl font-bold leading-tight tracking-tight text-white text-balance sm:text-5xl lg:text-[3.35rem]">
            Understand the Markets. Build Your Trading Knowledge.
          </h1>

          <p className="mt-5 max-w-[620px] text-base leading-relaxed text-white/80 sm:text-lg">
            Learn financial markets from the fundamentals to advanced concepts
            through structured lessons, practical explanations and organised
            learning paths.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/learn" size="lg">
              Start Learning
            </ButtonLink>

            <ButtonLink
              href="#learning-paths"
              size="lg"
              variant="secondary"
            >
              Explore Learning Paths
            </ButtonLink>
          </div>

        </div>
      </Container>
    </section>
  );
}
