'use client';

import Image from 'next/image';
import { MapPin, Phone, Clock, Briefcase, Calendar, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { SectionWrapper } from '@/components/public/SectionWrapper';
import { ScrollReveal } from '@/components/public/animations/ScrollReveal';

export function HospitalsSection({ hospitals }) {
  return (
    <SectionWrapper
      id="hospitals"
      eyebrow="Affiliations & Institutions"
      title="Clinical & Academic Practice"
      subtitle="Dr. Mohsin Masud's professional affiliations from his CV — Mayo Hospital for clinical practice and Rashid Latif Medical College for teaching and academic leadership."
      variant="muted"
      glow
      wide
    >
      <ScrollReveal y={20}>
        <div className="mb-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 rounded-2xl border border-border/50 bg-card/60 px-6 py-5 backdrop-blur-sm sm:px-10">
          <p className="text-xs font-semibold uppercase tracking-editorial text-muted-foreground">
            Trusted at
          </p>
          {hospitals.map((hospital) => (
            <span
              key={hospital.id}
              className="font-display text-lg tracking-tight text-foreground/80 sm:text-xl"
            >
              {hospital.name.split(',')[0]}
            </span>
          ))}
        </div>
      </ScrollReveal>

      <div className="grid gap-8 lg:grid-cols-2">
        {hospitals.map((hospital, index) => (
          <ScrollReveal key={hospital.id} delay={index * 0.1} y={24}>
            <Card variant="luxury" hover="lift" className="group h-full overflow-hidden rounded-2xl">
              <div className="relative aspect-[16/9] overflow-hidden">
                <Image
                  src={hospital.image.src}
                  alt={hospital.image.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-950/80 via-primary-950/25 to-transparent" />
                <div className="absolute left-5 top-5">
                  {hospital.affiliationType && (
                    <Badge className="bg-primary-foreground/95 text-primary backdrop-blur-sm">
                      {hospital.affiliationType}
                    </Badge>
                  )}
                </div>
                <div className="absolute bottom-5 left-5 right-5">
                  <p className="text-[10px] font-semibold uppercase tracking-editorial text-primary-foreground/70">
                    {String(index + 1).padStart(2, '0')} · Affiliation
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-normal text-primary-foreground">
                    {hospital.name}
                  </h3>
                  <p className="mt-1.5 flex items-center gap-1.5 text-sm text-primary-foreground/85">
                    <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {hospital.location}
                  </p>
                </div>
              </div>
              <CardContent className="p-6 sm:p-7">
                {hospital.role && (
                  <p className="flex items-start gap-2 text-sm font-medium text-foreground">
                    <Briefcase className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    {hospital.role}
                  </p>
                )}
                {hospital.period && (
                  <p className="mt-2.5 flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4 shrink-0" aria-hidden="true" />
                    {hospital.period}
                  </p>
                )}
                {hospital.description && (
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    {hospital.description}
                  </p>
                )}
                <p className="mt-3 text-sm text-muted-foreground">{hospital.address}</p>
                <div className="mt-4 flex flex-wrap items-center gap-4 text-sm">
                  <a
                    href={`tel:${hospital.phone.replace(/\s/g, '')}`}
                    className="flex items-center gap-1.5 text-primary hover:underline"
                  >
                    <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                    {hospital.phone}
                  </a>
                  {hospital.hours && (
                    <p className="flex items-center gap-1.5 text-muted-foreground">
                      <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
                      {hospital.hours}
                    </p>
                  )}
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {hospital.departments.map((dept) => (
                    <Badge key={dept} variant="outline">
                      {dept}
                    </Badge>
                  ))}
                </div>
                <Link
                  href="#contact"
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:gap-2.5"
                >
                  Book at this location
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </CardContent>
            </Card>
          </ScrollReveal>
        ))}
      </div>
    </SectionWrapper>
  );
}
