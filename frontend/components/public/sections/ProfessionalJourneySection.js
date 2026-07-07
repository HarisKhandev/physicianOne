'use client';

import { useMemo, useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import {
  Award,
  Briefcase,
  GraduationCap,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { SectionWrapper } from '@/components/public/SectionWrapper';
import { ScrollReveal } from '@/components/public/animations/ScrollReveal';
import { cn } from '@/lib/utils/cn';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const KIND_CONFIG = {
  career: {
    label: 'Career',
    icon: Briefcase,
    gradient: 'from-sky-500/15 via-sky-500/5 to-transparent',
    ring: 'ring-sky-500/20',
    iconBg: 'bg-sky-500/15 text-sky-600 dark:text-sky-400',
    badge: 'bg-sky-500/10 text-sky-700 dark:text-sky-300',
    dot: 'bg-sky-500 shadow-[0_0_10px_rgba(14,165,233,0.45)]',
  },
  education: {
    label: 'Education',
    icon: GraduationCap,
    gradient: 'from-emerald-500/15 via-emerald-500/5 to-transparent',
    ring: 'ring-emerald-500/20',
    iconBg: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400',
    badge: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
    dot: 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.45)]',
  },
  award: {
    label: 'Certification',
    icon: Award,
    gradient: 'from-amber-500/15 via-amber-500/5 to-transparent',
    ring: 'ring-amber-500/20',
    iconBg: 'bg-amber-500/15 text-amber-600 dark:text-amber-400',
    badge: 'bg-amber-500/10 text-amber-700 dark:text-amber-300',
    dot: 'bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.45)]',
  },
};

const FILTERS = [
  { id: 'all', label: 'Highlights' },
  { id: 'career', label: 'Career' },
  { id: 'education', label: 'Education' },
  { id: 'award', label: 'Certifications' },
];

/**
 * Landing-page curation — full data stays in doctor.json for dashboard/CV use.
 * Only postgraduate degrees, senior career roles, and nationally recognized certs.
 */
const LANDING_HIGHLIGHT_IDS = {
  career: new Set(['e1', 'e2', 'e3', 'e4']),
  education: new Set(['d1', 'd2', 'd3']),
  award: new Set(['a1', 'a2', 'q1']),
};

const CERT_DESCRIPTIONS = {
  a1: 'UHS-certified supervisor for postgraduate MD Medicine training programmes.',
  a2: 'Authorized to teach and certify Basic Life Support to healthcare professionals.',
  q1: 'Current certification in Basic Life Support and Advanced Cardiovascular Life Support.',
};

function getSortYear(period) {
  if (!period) return 0;
  if (/present|current|active/i.test(period)) return 3000;
  const years = period.match(/\d{4}/g);
  if (!years) return 0;
  return Math.max(...years.map(Number));
}

function formatPeriod(year) {
  return /current/i.test(year) ? 'Active' : year;
}

function buildFullTimeline(doctor) {
  const awardTitles = new Set(
    (doctor.awards || []).map((a) => a.title.toLowerCase()),
  );

  const awardItems = [
    ...(doctor.awards || []).map((a) => ({
      id: a.id,
      title: a.title,
      organization: a.issuer,
      period: formatPeriod(a.year),
      description: CERT_DESCRIPTIONS[a.id] || 'Professional certification & recognition',
      kind: 'award',
    })),
    ...(doctor.qualifications || [])
      .filter((q) => !awardTitles.has(q.title.toLowerCase()))
      .map((q) => ({
        id: q.id,
        title: q.title,
        organization: q.institution,
        period: formatPeriod(q.year),
        description: CERT_DESCRIPTIONS[q.id] || 'Professional certification & recognition',
        kind: 'award',
      })),
  ];

  return [
    ...(doctor.experience || []).map((e) => ({ ...e, kind: 'career', title: e.role })),
    ...awardItems,
    ...(doctor.degrees || []).map((d) => ({
      id: d.id,
      title: d.degree,
      organization: d.institution,
      period: d.year,
      description: d.field,
      kind: 'education',
    })),
  ].sort((a, b) => getSortYear(b.period) - getSortYear(a.period));
}

function curateForLanding(items) {
  return items.filter((item) => {
    const allowed = LANDING_HIGHLIGHT_IDS[item.kind];
    return allowed?.has(item.id);
  });
}

function TimelineCard({ item, index, reducedMotion }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-40px 0px' });
  const config = KIND_CONFIG[item.kind];
  const Icon = config.icon;

  return (
    <motion.li
      ref={ref}
      layout
      initial={reducedMotion ? false : { opacity: 0, y: 24 }}
      animate={
        isInView
          ? { opacity: 1, y: 0 }
          : reducedMotion
            ? { opacity: 1, y: 0 }
            : { opacity: 0, y: 24 }
      }
      exit={{ opacity: 0, y: -8 }}
      transition={{
        duration: reducedMotion ? 0 : 0.45,
        delay: reducedMotion ? 0 : Math.min(index * 0.04, 0.32),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="relative pl-10 sm:pl-12"
    >
      <motion.span
        initial={reducedMotion ? false : { scale: 0 }}
        animate={isInView ? { scale: 1 } : {}}
        transition={{ type: 'spring', stiffness: 320, damping: 22, delay: reducedMotion ? 0 : index * 0.04 + 0.05 }}
        className={cn(
          'absolute left-0 top-6 z-10 h-3.5 w-3.5 -translate-x-1/2 rounded-full ring-4 ring-background',
          config.dot,
        )}
        aria-hidden="true"
      />

      <article
        className={cn(
          'relative overflow-hidden rounded-2xl border bg-card/95 p-5 shadow-sm backdrop-blur-sm transition-all duration-300 sm:p-6',
          'hover:-translate-y-0.5 hover:shadow-md hover:shadow-primary/5',
          config.ring,
          'ring-1 ring-inset',
        )}
      >
        <div
          className={cn(
            'pointer-events-none absolute inset-0 bg-gradient-to-br opacity-70',
            config.gradient,
          )}
          aria-hidden="true"
        />

        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-5">
          <div
            className={cn(
              'flex h-11 w-11 shrink-0 items-center justify-center rounded-xl',
              config.iconBg,
            )}
          >
            <Icon className="h-5 w-5" aria-hidden="true" />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className={cn('rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider', config.badge)}>
                {config.label}
              </span>
              <span className="rounded-full border border-border/60 bg-background/80 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                {item.period}
              </span>
            </div>

            <h3 className="mt-2.5 font-display text-lg font-normal leading-snug tracking-tight text-foreground sm:text-xl">
              {item.title}
            </h3>

            <p className="mt-1.5 flex items-start gap-1.5 text-sm text-muted-foreground">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 opacity-70" aria-hidden="true" />
              <span>{item.organization}</span>
            </p>

            {item.description && (
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground/90">
                {item.description}
              </p>
            )}
          </div>
        </div>
      </article>
    </motion.li>
  );
}

export function ProfessionalJourneySection({ doctor }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const reducedMotion = useReducedMotion();
  const timelineRef = useRef(null);
  const timelineInView = useInView(timelineRef, { once: true, margin: '-80px' });

  const timeline = useMemo(
    () => curateForLanding(buildFullTimeline(doctor)),
    [doctor],
  );

  const filtered = useMemo(
    () => (activeFilter === 'all' ? timeline : timeline.filter((item) => item.kind === activeFilter)),
    [timeline, activeFilter],
  );

  const counts = useMemo(
    () => ({
      career: timeline.filter((i) => i.kind === 'career').length,
      education: timeline.filter((i) => i.kind === 'education').length,
      award: timeline.filter((i) => i.kind === 'award').length,
    }),
    [timeline],
  );

  const stats = [
    { value: `${doctor.stats?.yearsExperience || 17}+`, label: 'Years Experience' },
    { value: `${counts.education}`, label: 'Postgraduate Degrees' },
    { value: `${counts.career}`, label: 'Senior Roles' },
    { value: `${counts.award}`, label: 'Key Certifications' },
  ];

  return (
    <SectionWrapper
      id="journey"
      eyebrow="Professional Journey"
      title="Clinical & Academic Milestones"
      subtitle="From MBBS at King Edward Medical University through FCPS fellowship and Mayo Hospital — to Associate Professor at Rashid Latif Medical College."
      variant="muted"
      align="center"
      glow
      containerClassName="relative max-w-4xl"
    >
      <div className="relative">

        <ScrollReveal delay={0.08} y={20}>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="glass-card rounded-2xl px-4 py-4 text-center shadow-glass sm:px-5 sm:py-5"
              >
                <p className="font-display text-2xl font-normal tracking-tight text-foreground sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-[10px] font-medium uppercase tracking-wider text-muted-foreground sm:text-xs">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.12} y={16}>
          <div
            className="mt-10 flex flex-wrap justify-center gap-2"
            role="tablist"
            aria-label="Filter journey milestones"
          >
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter.id;
              const count = filter.id === 'all'
                ? timeline.length
                : counts[filter.id] ?? 0;

              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter.id)}
                  className={cn(
                    'relative overflow-hidden rounded-full px-4 py-2 text-sm font-medium transition-colors',
                    isActive
                      ? 'text-primary-foreground'
                      : 'border border-border/60 bg-background/60 text-muted-foreground hover:border-primary/30 hover:text-foreground',
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="journey-filter-pill"
                      className="absolute inset-0 bg-primary"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">
                    {filter.label}
                    <span className="ml-1.5 opacity-70">({count})</span>
                  </span>
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.16} y={16}>
          <div className="mt-8 flex items-start gap-3 rounded-2xl border border-primary/15 bg-primary/5 p-4 sm:p-5">
            <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
            <p className="text-sm leading-relaxed text-muted-foreground">
              {doctor.futurePlans || 'Committed to advancing internal medicine and medical education.'}
            </p>
          </div>
        </ScrollReveal>

        <div ref={timelineRef} className="relative mt-12">
          <motion.div
            className="pointer-events-none absolute bottom-4 left-0 top-4 w-px origin-top bg-border/80"
            initial={reducedMotion ? false : { scaleY: 0 }}
            animate={timelineInView ? { scaleY: 1 } : {}}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
          />

          <AnimatePresence mode="popLayout">
            <motion.ol
              key={activeFilter}
              className="relative space-y-5"
              initial={reducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              {filtered.map((item, index) => (
                <TimelineCard
                  key={item.id}
                  item={item}
                  index={index}
                  reducedMotion={reducedMotion}
                />
              ))}
            </motion.ol>
          </AnimatePresence>

          {filtered.length === 0 && (
            <p className="py-12 text-center text-sm text-muted-foreground">
              No milestones in this category.
            </p>
          )}
        </div>
      </div>
    </SectionWrapper>
  );
}
