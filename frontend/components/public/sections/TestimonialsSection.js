'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/Card';
import { SectionWrapper } from '@/components/public/SectionWrapper';
import { ScrollReveal } from '@/components/public/animations/ScrollReveal';
import { cn } from '@/lib/utils/cn';

export function TestimonialsSection({ testimonials }) {
  const [active, setActive] = useState(0);
  const current = testimonials[active];

  function goPrev() {
    setActive((i) => (i === 0 ? testimonials.length - 1 : i - 1));
  }

  function goNext() {
    setActive((i) => (i === testimonials.length - 1 ? 0 : i + 1));
  }

  return (
    <SectionWrapper
      id="testimonials"
      eyebrow="Patient Stories"
      title="Voices of Trust"
      subtitle="Trusted by families across Lahore and Punjab for compassionate internal medicine and diabetes care."
      align="center"
      glow
    >
      <ScrollReveal y={24}>
        <div className="relative mx-auto max-w-4xl">
          <div
            className="pointer-events-none absolute -inset-8 rounded-3xl bg-gradient-to-br from-primary/8 via-transparent to-accent/8 blur-2xl"
            aria-hidden="true"
          />

          <Card variant="luxury" className="relative overflow-hidden rounded-2xl shadow-luxury">
            <div
              className="pointer-events-none absolute right-0 top-0 h-40 w-40 bg-[radial-gradient(circle_at_top_right,rgba(31,79,143,0.08),transparent_70%)]"
              aria-hidden="true"
            />
            <CardContent className="p-8 sm:p-12 lg:p-14">
              <div className="flex items-center justify-center gap-1 sm:justify-start" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={cn(
                      'h-4 w-4',
                      i < (current.rating || 5) ? 'fill-warning text-warning' : 'text-border',
                    )}
                  />
                ))}
              </div>

              <Quote className="mt-6 h-8 w-8 text-primary/20 sm:h-10 sm:w-10" aria-hidden="true" />

              <blockquote className="mt-4 font-display text-2xl font-normal leading-relaxed tracking-tight text-foreground sm:text-3xl sm:leading-snug">
                &ldquo;{current.text}&rdquo;
              </blockquote>

              <div className="mt-10 flex flex-col gap-8 border-t border-border/60 pt-8 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                  <div className="relative h-14 w-14 overflow-hidden rounded-full ring-2 ring-primary/20 ring-offset-2 ring-offset-card">
                    <Image
                      src={current.image.src}
                      alt={current.image.alt}
                      fill
                      sizes="56px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{current.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {current.location} · {current.procedure}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex gap-1.5" role="tablist" aria-label="Testimonial navigation">
                    {testimonials.map((_, i) => (
                      <button
                        key={i}
                        type="button"
                        role="tab"
                        aria-selected={i === active}
                        onClick={() => setActive(i)}
                        className={cn(
                          'h-2 rounded-full transition-all',
                          i === active ? 'w-8 bg-primary' : 'w-2 bg-border hover:bg-muted-foreground/50',
                        )}
                        aria-label={`Go to testimonial ${i + 1}`}
                      />
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={goPrev}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card transition-all hover:border-primary/30 hover:bg-primary/5 hover:shadow-sm"
                      aria-label="Previous testimonial"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card transition-all hover:border-primary/30 hover:bg-primary/5 hover:shadow-sm"
                      aria-label="Next testimonial"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {testimonials.map((t, i) => (
              <button
                key={t.id ?? i}
                type="button"
                onClick={() => setActive(i)}
                className={cn(
                  'rounded-full border px-4 py-2 text-sm transition-all',
                  i === active
                    ? 'border-primary/30 bg-primary/10 font-medium text-primary'
                    : 'border-border/60 bg-card/60 text-muted-foreground hover:border-primary/20',
                )}
              >
                {t.name.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>
      </ScrollReveal>
    </SectionWrapper>
  );
}
