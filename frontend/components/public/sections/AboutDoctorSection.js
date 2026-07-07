'use client';

import Image from 'next/image';
import { SectionWrapper } from '@/components/public/SectionWrapper';
import { ScrollReveal } from '@/components/public/animations/ScrollReveal';
import { cn } from '@/lib/utils/cn';

export function AboutDoctorSection({ doctor }) {
  return (
    <SectionWrapper id="about" glow className="bg-background">
      <div className="grid items-start gap-14 lg:grid-cols-2 lg:gap-20">
        <ScrollReveal>
          <div>
            <p className="text-eyebrow mb-4 text-primary">Our Philosophy</p>
            <h2 className="font-display text-3xl font-normal tracking-tight sm:text-4xl lg:text-[2.85rem] lg:leading-[1.12]">
              Compassionate care,
              <span className="block text-primary">amplified by expertise.</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground sm:text-xl">
              {doctor.bio.long.split('\n\n')[0]}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-3 rounded-2xl border border-border/60 bg-muted/30 p-6 backdrop-blur-sm">
              <div className="text-center">
                <p className="font-display text-2xl text-foreground">Clinical</p>
                <p className="text-xs text-muted-foreground">Excellence</p>
              </div>
              <span className="text-2xl font-light text-primary/40" aria-hidden="true">+</span>
              <div className="text-center">
                <p className="font-display text-2xl text-foreground">Medical</p>
                <p className="text-xs text-muted-foreground">Education</p>
              </div>
              <span className="text-2xl font-light text-primary/40" aria-hidden="true">=</span>
              <div className="text-center">
                <p className="font-display text-2xl text-primary">Trusted Care</p>
                <p className="text-xs text-muted-foreground">For every patient</p>
              </div>
            </div>

            {doctor.medicalInterests?.length > 0 && (
              <div className="mt-10">
                <h3 className="text-eyebrow text-muted-foreground">Research Interests</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {doctor.medicalInterests.map((interest) => (
                    <li
                      key={interest}
                      className="rounded-full border border-border/60 bg-card/80 px-4 py-1.5 text-sm backdrop-blur-sm transition-colors hover:border-primary/25 hover:bg-primary/5"
                    >
                      {interest}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="space-y-6">
            <div className="relative">
              <div
                className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-primary/15 via-transparent to-accent/10 blur-xl"
                aria-hidden="true"
              />
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-luxury ring-1 ring-border/40">
                <Image
                  src={doctor.portrait.src}
                  alt={doctor.portrait.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {doctor.qualifications.slice(0, 4).map((q, i) => (
                <div
                  key={q.id}
                  className={cn(
                    'glass-card card-hover-lift rounded-2xl p-5 shadow-glass',
                    i === 0 && 'sm:col-span-2',
                  )}
                >
                  <p className="text-[10px] font-semibold uppercase tracking-editorial text-primary">
                    {String(i + 1).padStart(2, '0')}
                  </p>
                  <p className="mt-2 font-medium leading-snug">{q.title}</p>
                  <p className="mt-1.5 text-xs text-muted-foreground">
                    {q.institution} · {q.year}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </SectionWrapper>
  );
}
