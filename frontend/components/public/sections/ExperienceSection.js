import { SectionWrapper } from '@/components/public/SectionWrapper';
import { ScrollReveal } from '@/components/public/animations/ScrollReveal';

export function ExperienceSection({ experience }) {
  return (
    <SectionWrapper
      id="experience"
      eyebrow="Career Timeline"
      title="A Distinguished Journey"
      subtitle="From fellowship training to leading interventional programs across premier institutions."
      variant="muted"
    >
      <ol className="relative mx-auto max-w-3xl space-y-0">
        <div
          className="absolute bottom-0 left-[7px] top-2 w-px bg-gradient-to-b from-primary via-border to-transparent"
          aria-hidden="true"
        />
        {experience.map((item, index) => (
          <ScrollReveal key={item.id} delay={index * 0.08}>
            <li className="relative pb-12 pl-10 last:pb-0">
              <span
                className="absolute left-0 top-1.5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-primary bg-background shadow-[0_0_0_4px_var(--background)] ring-2 ring-primary/20"
                aria-hidden="true"
              >
                <span className="h-2 w-2 rounded-full bg-primary shadow-glow" />
              </span>
              <time className="text-xs font-semibold uppercase tracking-wider text-primary">
                {item.period}
              </time>
              <h3 className="mt-1 font-display text-xl font-semibold text-foreground">{item.role}</h3>
              <p className="text-sm font-medium text-muted-foreground">{item.organization}</p>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </li>
          </ScrollReveal>
        ))}
      </ol>
    </SectionWrapper>
  );
}
