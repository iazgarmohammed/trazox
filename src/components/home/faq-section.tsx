import { FaqAccordion } from "@/components/ui/faq-accordion";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { faqs } from "@/content/faqs";

export function FaqSection() {
  return (
    <Section id="faq" className="border-t" containerClassName="max-w-4xl">
      <SectionHeading
        eyebrow="FAQ"
        title="Frequently Asked Questions"
        align="center"
      />
      <div className="mt-12 [&_summary]:!text-white [&_details>div]:!text-white/85 [&_summary_svg]:!text-white/70">
        <FaqAccordion items={faqs} />
      </div>
    </Section>
  );
}