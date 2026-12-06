import { FaqSection } from "@/components/home/faq-section";
import { FinalCta } from "@/components/home/final-cta";
import { Hero } from "@/components/home/hero";
import { Introduction } from "@/components/home/introduction";
import { LearningJourney } from "@/components/home/learning-journey";
import { LearningPaths } from "@/components/home/learning-paths";
import { SimulatorPreview } from "@/components/home/simulator-preview";
import { WhyTrazox } from "@/components/home/why-trazox";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Introduction />
      <LearningJourney />
      <LearningPaths />
      <WhyTrazox />
      <SimulatorPreview />
      <FaqSection />
      <FinalCta />
    </>
  );
}