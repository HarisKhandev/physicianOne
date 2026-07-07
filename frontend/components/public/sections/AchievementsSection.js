import { Award } from 'lucide-react';
import { SectionWrapper } from '@/components/public/SectionWrapper';
import { ScrollReveal } from '@/components/public/animations/ScrollReveal';
import { AnimatedCounter } from '@/components/public/animations/AnimatedCounter';

export function AchievementsSection({ achievements, stats }) {
  return (
    <SectionWrapper
      id="achievements"
      eyebrow="Impact & Recognition"
      title="Key Achievements"
      subtitle="A legacy of clinical excellence and academic leadership across Pakistan."
      variant="dark"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        {achievements.map((item, index) => (
          <ScrollReveal key={item.id} delay={index * 0.05}>
            <div className="group rounded-xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-md transition-all hover:border-white/20 hover:bg-white/[0.07]">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-accent-300">
                <Award className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-display text-lg font-semibold text-primary-foreground">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-primary-foreground/75">
                {item.description}
              </p>
            </div>
          </ScrollReveal>
        ))}
      </div>

      <ScrollReveal className="mt-12">
        <dl className="grid grid-cols-2 gap-6 rounded-2xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur-md sm:grid-cols-4">
          {[
            { label: 'Years of Practice', value: stats.yearsExperience, suffix: '+' },
            { label: 'Patients', value: stats.patientsTreated, suffix: '+' },
            { label: 'Procedures', value: stats.proceduresPerformed, suffix: '+' },
            { label: 'Publications', value: 120, suffix: '+' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <dt className="text-stat-label text-primary-foreground/55">{stat.label}</dt>
              <dd className="mt-2 font-display text-3xl font-semibold text-primary-foreground sm:text-4xl">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </ScrollReveal>
    </SectionWrapper>
  );
}
