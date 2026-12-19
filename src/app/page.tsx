import type { Metadata } from "next";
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
import { JsonLd } from "@/components/seo/json-ld";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const { email, social } = siteConfig.contact;
  const sameAs = social.instagram ? [`https://www.instagram.com/${social.instagram}`] : [];

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteConfig.url}/#organization`,
        name: siteConfig.name,
        url: siteConfig.url,
        description: siteConfig.description,
        email,
        ...(sameAs.length > 0 ? { sameAs } : {}),
      },
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        name: siteConfig.name,
        url: siteConfig.url,
        inLanguage: "en-IN",
        publisher: { "@id": `${siteConfig.url}/#organization` },
      },
    ],
  };

  return (
    <>
      <JsonLd data={structuredData} />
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