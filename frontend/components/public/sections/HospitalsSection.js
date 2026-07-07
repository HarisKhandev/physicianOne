'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  MapPin,
  Phone,
  Clock,
  Briefcase,
  Calendar,
  ArrowRight,
  Building2,
  FlaskConical,
  Pill,
  HeartPulse,
  Car,
  BookOpen,
  Microscope,
  Siren,
  Stethoscope,
  Activity,
  GraduationCap,
  Layers,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { SectionWrapper } from '@/components/public/SectionWrapper';
import { ScrollReveal } from '@/components/public/animations/ScrollReveal';
import { cn } from '@/lib/utils/cn';

const FACILITY_ICONS = {
  '24/7 Emergency': Siren,
  'ICU & Critical Care': HeartPulse,
  'Endoscopy Suite': Stethoscope,
  Laboratory: FlaskConical,
  Radiology: Activity,
  'Blood Bank': HeartPulse,
  'Teaching Hospital': Building2,
  'Simulation Lab': Microscope,
  'Medical Library': BookOpen,
  'OSCE Centre': GraduationCap,
  'Research Wing': FlaskConical,
  'Student Clinic': Stethoscope,
  'OPD Clinics': Stethoscope,
  'Diagnostic Lab': FlaskConical,
  Pharmacy: Pill,
  Ultrasound: Activity,
  ECG: HeartPulse,
  Parking: Car,
  'Multi-specialty OPD': Layers,
  Emergency: Siren,
  'In-patient Wards': Building2,
};

function FacilityIcon({ name }) {
  const Icon = FACILITY_ICONS[name] ?? Building2;
  return <Icon className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />;
}

export function HospitalsSection({ hospitals }) {
  const [activeId, setActiveId] = useState(hospitals[0]?.id);
  const active = hospitals.find((h) => h.id === activeId) ?? hospitals[0];
  const activeIndex = hospitals.findIndex((h) => h.id === active?.id);

  return (
    <SectionWrapper
      id="hospitals"
      eyebrow="Affiliations & Institutions"
      title="Clinical & Academic Practice"
      subtitle="Four trusted institutions across Lahore — from tertiary care at Mayo Hospital and academic leadership at Rashid Latif Medical College to private consultant practice at Niazi Medical Center and Mid City Hospital."
      variant="muted"
      glow
      wide
    >
      <ScrollReveal y={20}>
        <div className="mb-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { label: 'Institutions', value: hospitals.length },
            { label: 'Clinical Sites', value: '3' },
            { label: 'Academic Role', value: '1' },
            { label: 'Years at Mayo', value: '14+' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-border/50 bg-card/70 px-4 py-4 text-center backdrop-blur-sm sm:px-5 sm:py-5"
            >
              <p className="font-display text-2xl font-normal text-primary sm:text-3xl">{stat.value}</p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-editorial text-muted-foreground">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </ScrollReveal>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,340px)_1fr] lg:gap-8">
        <ScrollReveal y={20} className="flex flex-col gap-3">
          <p className="mb-1 text-xs font-semibold uppercase tracking-editorial text-muted-foreground">
            Select institution
          </p>
          {hospitals.map((hospital, index) => {
            const isActive = hospital.id === active?.id;
            return (
              <button
                key={hospital.id}
                type="button"
                onClick={() => setActiveId(hospital.id)}
                className={cn(
                  'group relative flex w-full items-center gap-4 overflow-hidden rounded-2xl border p-3 text-left transition-all duration-300 sm:p-4',
                  isActive
                    ? 'border-primary/40 bg-primary/5 shadow-glow ring-1 ring-primary/20'
                    : 'border-border/60 bg-card/60 hover:border-primary/25 hover:bg-card/90',
                )}
              >
                <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-xl sm:h-[4.5rem] sm:w-24">
                  <Image
                    src={hospital.image.src}
                    alt=""
                    fill
                    sizes="96px"
                    className={cn(
                      'object-cover transition-transform duration-500',
                      isActive ? 'scale-105' : 'group-hover:scale-110',
                    )}
                  />
                  <div className="absolute inset-0 bg-primary-950/20" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] font-semibold uppercase tracking-editorial text-muted-foreground">
                    {String(index + 1).padStart(2, '0')} · {hospital.affiliationType}
                  </p>
                  <p className="mt-0.5 truncate font-display text-base font-normal tracking-tight sm:text-lg">
                    {hospital.name}
                  </p>
                  <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                    <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span className="truncate">{hospital.location}</span>
                  </p>
                </div>
                {isActive && (
                  <span className="absolute right-3 top-3 h-2 w-2 rounded-full bg-primary shadow-glow" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </ScrollReveal>

        {active && (
          <ScrollReveal key={active.id} y={24} delay={0.05}>
            <Card variant="luxury" className="overflow-hidden rounded-2xl">
              <div className="relative aspect-[16/10] overflow-hidden sm:aspect-[16/9]">
                <Image
                  src={active.image.src}
                  alt={active.image.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 65vw"
                  className="object-cover transition-transform duration-700"
                  priority={activeIndex === 0}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-950/90 via-primary-950/35 to-primary-950/10" />
                <div className="absolute left-5 top-5 flex flex-wrap gap-2 sm:left-7 sm:top-7">
                  <Badge className="bg-primary-foreground/95 text-primary backdrop-blur-sm">
                    {active.affiliationType}
                  </Badge>
                  {active.period && (
                    <Badge variant="outline" className="border-primary-foreground/30 bg-primary-950/40 text-primary-foreground backdrop-blur-sm">
                      {active.period}
                    </Badge>
                  )}
                </div>
                <div className="absolute bottom-5 left-5 right-5 sm:bottom-7 sm:left-7 sm:right-7">
                  <p className="text-[10px] font-semibold uppercase tracking-editorial text-primary-foreground/70">
                    {String(activeIndex + 1).padStart(2, '0')} · Practice Site
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-normal text-primary-foreground sm:text-3xl">
                    {active.name}
                  </h3>
                  <p className="mt-2 flex items-center gap-1.5 text-sm text-primary-foreground/85">
                    <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {active.location}
                  </p>
                </div>
              </div>

              <CardContent className="space-y-6 p-6 sm:p-8">
                <div className="grid gap-4 sm:grid-cols-2">
                  {active.role && (
                    <div className="flex items-start gap-3 rounded-xl border border-border/50 bg-muted/30 p-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <Briefcase className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-editorial text-muted-foreground">Role</p>
                        <p className="mt-1 text-sm font-medium leading-snug">{active.role}</p>
                      </div>
                    </div>
                  )}
                  {active.hours && (
                    <div className="flex items-start gap-3 rounded-xl border border-border/50 bg-muted/30 p-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <Clock className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-editorial text-muted-foreground">Hours</p>
                        <p className="mt-1 text-sm font-medium leading-snug">{active.hours}</p>
                      </div>
                    </div>
                  )}
                </div>

                {active.description && (
                  <p className="text-sm leading-relaxed text-muted-foreground">{active.description}</p>
                )}

                {active.facilities?.length > 0 && (
                  <div>
                    <p className="mb-3 text-xs font-semibold uppercase tracking-editorial text-muted-foreground">
                      Facilities & Services
                    </p>
                    <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                      {active.facilities.map((facility) => (
                        <div
                          key={facility}
                          className="flex items-center gap-2.5 rounded-xl border border-border/40 bg-card/80 px-3.5 py-3 text-sm transition-colors hover:border-primary/30 hover:bg-primary/5"
                        >
                          <FacilityIcon name={facility} />
                          <span className="font-medium">{facility}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <p className="mb-3 text-xs font-semibold uppercase tracking-editorial text-muted-foreground">
                    Departments
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {active.departments.map((dept) => (
                      <Badge key={dept} variant="outline">
                        {dept}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-4 border-t border-border/50 pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="space-y-2 text-sm">
                    <p className="text-muted-foreground">{active.address}</p>
                    <a
                      href={`tel:${active.phone.replace(/\s/g, '')}`}
                      className="inline-flex items-center gap-1.5 font-medium text-primary hover:underline"
                    >
                      <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                      {active.phone}
                    </a>
                    {active.period && (
                      <p className="flex items-center gap-1.5 text-muted-foreground">
                        <Calendar className="h-4 w-4 shrink-0" aria-hidden="true" />
                        {active.period}
                      </p>
                    )}
                  </div>
                  <Link
                    href="/patient/appointments/book"
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition-all hover:gap-3 hover:shadow-glow-lg"
                  >
                    Book at this location
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </CardContent>
            </Card>
          </ScrollReveal>
        )}
      </div>

      <ScrollReveal y={16} delay={0.1}>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 rounded-2xl border border-dashed border-border/60 bg-card/40 px-6 py-5 backdrop-blur-sm">
          <p className="text-xs font-semibold uppercase tracking-editorial text-muted-foreground">Also trusted at</p>
          {hospitals.map((hospital) => (
            <button
              key={`chip-${hospital.id}`}
              type="button"
              onClick={() => setActiveId(hospital.id)}
              className={cn(
                'font-display text-base tracking-tight transition-colors sm:text-lg',
                hospital.id === active?.id ? 'text-primary' : 'text-foreground/70 hover:text-primary',
              )}
            >
              {hospital.name.split(',')[0]}
            </button>
          ))}
        </div>
      </ScrollReveal>
    </SectionWrapper>
  );
}
