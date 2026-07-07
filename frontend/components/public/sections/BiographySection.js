import { SectionWrapper } from '@/components/public/SectionWrapper';
import { ScrollReveal } from '@/components/public/animations/ScrollReveal';

export function BiographySection({ doctor }) {
  const paragraphs = doctor.bio.long.split('\n\n');

  return (
    <SectionWrapper
      id="biography"
      eyebrow="Professional Journey"
      title="Biography"
      subtitle="A distinguished career dedicated to advancing cardiovascular medicine."
      variant="muted"
    >
      <ScrollReveal>
        <div className="prose prose-lg max-w-none text-muted-foreground">
          {paragraphs.map((paragraph, index) => (
            <p key={index} className="mb-5 leading-relaxed last:mb-0">
              {paragraph}
            </p>
          ))}
        </div>
      </ScrollReveal>
    </SectionWrapper>
  );
}
