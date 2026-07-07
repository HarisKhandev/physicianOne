import { Accordion } from '@/components/ui/Accordion';
import { SectionWrapper } from '@/components/public/SectionWrapper';
import { ScrollReveal } from '@/components/public/animations/ScrollReveal';

export function FAQSection({ faq }) {
  return (
    <SectionWrapper
      id="faq"
      eyebrow="Common Questions"
      title="Frequently Asked Questions"
      subtitle="Quick answers to help you prepare for your visit."
      variant="muted"
      align="center"
      glow
    >
      <ScrollReveal y={20}>
        <div className="mx-auto max-w-3xl">
          <Accordion
            items={faq}
            className="rounded-2xl border border-border/60 bg-card/80 p-2 shadow-sm backdrop-blur-sm"
          />
        </div>
      </ScrollReveal>
    </SectionWrapper>
  );
}
