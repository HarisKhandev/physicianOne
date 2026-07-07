'use client';

import Link from 'next/link';
import { SectionWrapper } from '@/components/public/SectionWrapper';
import { ScrollReveal } from '@/components/public/animations/ScrollReveal';
import { Button } from '@/components/ui/Button';
import { PlayCircle, HelpCircle, ArrowRight, GraduationCap } from 'lucide-react';

export function MedicalEducationSection({ videos }) {
  const featured = (videos || []).slice(0, 3);

  return (
    <SectionWrapper id="education" variant="muted" glow>
      <div className="grid items-start gap-14 lg:grid-cols-2 lg:gap-20">
        <ScrollReveal>
          <div>
            <p className="text-eyebrow mb-4 text-primary">Medical Education</p>
            <h2 className="font-display text-3xl font-normal tracking-tight sm:text-4xl lg:text-[2.85rem] lg:leading-[1.12]">
              Training the next generation
              <span className="block text-primary">of physicians.</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Structured medical education for students and trainees — aligned with Dr. Masud&apos;s
              teaching at Rashid Latif Medical College and FCPS preparation.
            </p>

            <div className="mt-10 space-y-4">
              <div className="flex items-start gap-4 rounded-2xl border border-border/60 bg-card/80 p-5 backdrop-blur-sm">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <HelpCircle className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-medium">MCQ Platform</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Practice exams with instant feedback for FCPS and undergraduate trainees.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4 rounded-2xl border border-border/60 bg-card/80 p-5 backdrop-blur-sm">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <PlayCircle className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-medium">Video Lectures</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Diabetes, gastroenterology & internal medicine — structured for clinical learning.
                  </p>
                </div>
              </div>
            </div>

            <Button asChild variant="outline" size="lg" className="mt-8 rounded-full">
              <Link href="/login">
                Student Login
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="space-y-4">
            <div className="mb-6 flex items-center gap-3">
              <GraduationCap className="h-5 w-5 text-primary" aria-hidden="true" />
              <p className="text-sm font-semibold uppercase tracking-editorial text-muted-foreground">
                Featured Lectures
              </p>
            </div>
            {featured.map((video, index) => (
              <article
                key={video.id}
                className="card-hover-lift group relative overflow-hidden rounded-2xl border border-border/60 bg-card p-6 shadow-sm"
              >
                <p className="font-display text-3xl text-primary/15 transition-colors group-hover:text-primary/25">
                  {String(index + 1).padStart(2, '0')}
                </p>
                <div className="mt-3 flex items-start gap-4">
                  <PlayCircle className="mt-0.5 h-8 w-8 shrink-0 text-primary" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-lg font-normal tracking-tight">{video.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground line-clamp-2">
                      {video.description}
                    </p>
                    <p className="mt-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      {video.duration}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </SectionWrapper>
  );
}
