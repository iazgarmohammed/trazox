import { FaqSection } from "@/components/home/faq-section";
import { FeaturedLessons } from "@/components/home/featured-lessons";
import { FinalCta } from "@/components/home/final-cta";
import { Hero } from "@/components/home/hero";
import { Introduction } from "@/components/home/introduction";
import { LatestArticles } from "@/components/home/latest-articles";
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
      <FeaturedLessons />
      <WhyTrazox />
      <SimulatorPreview />
      <LatestArticles />
      <FaqSection />
      <FinalCta />
    </>
  );
}