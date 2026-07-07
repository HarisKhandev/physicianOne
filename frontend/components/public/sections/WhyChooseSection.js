'use client';

import { SectionWrapper } from '@/components/public/SectionWrapper';
import { ScrollReveal } from '@/components/public/animations/ScrollReveal';

const REASONS = [
  {
    title: 'Extensive Clinical Experience',
    description:
      'Eight years as Senior Registrar at Mayo Hospital, Lahore — managing complex acute and chronic conditions with independent clinical decision-making.',
  },
  {
    title: 'Evidence-Based Medicine',
    description:
      'FCPS (Internal Medicine) from CPSP, combining international guidelines with practical care for Pakistani patients.',
  },
  {
    title: 'Clear Communication',
    description:
      'Explains diagnoses and treatment plans in Urdu, English, and Punjabi — patients and families leave informed and confident.',
  },
  {
    title: 'Gastroenterology & ICU Expertise',
    description:
      'Skilled in endoscopy, biopsies, emergency care, and intensive care management alongside internal medicine.',
  },
  {
    title: 'Medical Education Leader',
    description:
      'Associate Professor at Rashid Latif Medical College — certified UHS supervisor training the next generation of physicians.',
  },
  {
    title: 'Active Clinical Researcher',
    description:
      '12+ peer-reviewed publications in diabetes, COVID-19, gastroenterology, and hepatology with ongoing research pipeline.',
  },
];

export function WhyChooseSection() {
  return (
    <SectionWrapper
      id="why-choose"
      eyebrow="Why Choose"
      title="A physician patients can trust."
      subtitle="From complex internal medicine to compassionate bedside care — Dr. Masud brings depth, clarity, and dedication to every consultation."
      variant="muted"
      glow
      wide
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {REASONS.map((reason, index) => (
          <ScrollReveal key={reason.title} delay={index * 0.06} y={20}>
            <article className="card-hover-lift group relative h-full overflow-hidden rounded-2xl border border-border/60 bg-card/80 p-6 backdrop-blur-sm sm:p-7">
              <div
                className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-primary/5 transition-transform duration-500 group-hover:scale-150"
                aria-hidden="true"
              />
              <p className="font-display text-4xl text-primary/20 transition-colors group-hover:text-primary/30">
                {String(index + 1).padStart(2, '0')}
              </p>
              <h3 className="mt-3 font-display text-xl font-normal tracking-tight">{reason.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{reason.description}</p>
            </article>
          </ScrollReveal>
        ))}
      </div>
    </SectionWrapper>
  );
}
