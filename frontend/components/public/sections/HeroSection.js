'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { MagneticButton } from '@/components/public/animations/MagneticButton';
import { AnimatedCounter } from '@/components/public/animations/AnimatedCounter';
import { ParallaxBackground } from '@/components/public/animations/ParallaxBackground';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const HERO_STATS = [
  { label: 'Years Experience', key: 'yearsExperience', suffix: '+' },
  { label: 'Patients Treated', key: 'patientsTreated', suffix: '+' },
  { label: 'Procedures', key: 'proceduresPerformed', suffix: '+' },
  { label: 'Hospital Affiliations', key: 'hospitalsAffiliated', suffix: '' },
];

export function HeroSection({ doctor }) {
  const reducedMotion = useReducedMotion();
  const { hero, name, title, tagline, stats, titles } = doctor;

  const fadeUp = reducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 28 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
      };

  const eyebrow = [titles?.[0], 'Lahore, Pakistan'].filter(Boolean).join(' · ');

  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="relative -mt-16 flex min-h-[100svh] flex-col overflow-hidden gradient-hero lg:-mt-20"
    >
      <ParallaxBackground className="absolute inset-0 -z-0">
        <Image
          src={hero.backgroundImage.src}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-20 mix-blend-overlay"
          aria-hidden="true"
        />
      </ParallaxBackground>

      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_20%_0%,rgba(255,255,255,0.12),transparent_50%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-32 top-1/4 h-96 w-96 rounded-full bg-accent-400/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-24 bottom-1/4 h-72 w-72 rounded-full bg-secondary-400/10 blur-3xl"
        aria-hidden="true"
      />

      <Container className="relative z-10 flex flex-1 flex-col justify-center pt-28 pb-8 lg:pt-36 lg:pb-12">
        <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div className="max-w-2xl">
            <motion.p
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: 0.08 }}
              className="text-eyebrow mb-5 text-primary-foreground/65"
            >
              {eyebrow}
            </motion.p>

            <motion.p
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: 0.12 }}
              className="mb-3 text-sm font-medium tracking-wide text-accent-300 sm:text-base"
            >
              {title}
            </motion.p>

            <motion.h1
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: 0.18 }}
              className="font-display text-[clamp(2.75rem,6vw+0.5rem,5rem)] font-normal leading-[1.05] tracking-tight text-primary-foreground"
            >
              {name.split(' ').slice(0, 2).join(' ')}
              <span className="block text-primary-foreground/90">
                {name.split(' ').slice(2).join(' ')}
              </span>
            </motion.h1>

            <motion.p
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: 0.28 }}
              className="mt-7 max-w-xl text-lg leading-relaxed text-primary-foreground/85 sm:text-xl sm:leading-relaxed"
            >
              {tagline}
              <span className="mt-2 block text-base text-primary-foreground/70 sm:text-lg">
                {doctor.bio?.short?.split('—')[0]?.trim() || doctor.bio?.short}
              </span>
            </motion.p>

            <motion.div
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: 0.38 }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <MagneticButton>
                <Link
                  href={hero.primaryCta.href}
                  className="inline-flex h-12 items-center gap-2.5 rounded-full bg-primary-foreground px-8 text-base font-semibold text-primary shadow-luxury transition-transform hover:scale-[1.02] sm:h-13 sm:px-9"
                >
                  {hero.primaryCta.label}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </MagneticButton>
              <Link
                href={hero.secondaryCta.href}
                className="inline-flex h-12 items-center rounded-full border border-primary-foreground/30 bg-primary-foreground/5 px-8 text-base font-medium text-primary-foreground backdrop-blur-sm transition-colors hover:border-primary-foreground/50 hover:bg-primary-foreground/10 sm:h-13"
              >
                {hero.secondaryCta.label}
              </Link>
            </motion.div>

            <motion.p
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: 0.45 }}
              className="mt-6"
            >
              <Link
                href="#about"
                className="group inline-flex items-center gap-2 text-sm font-medium text-primary-foreground/70 transition-colors hover:text-primary-foreground"
              >
                Learn about Dr. Masud
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            </motion.p>
          </div>

          <motion.div
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.32 }}
            className="relative mx-auto w-full max-w-md lg:max-w-none"
          >
            <div
              className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-primary-foreground/20 via-transparent to-accent-400/20 blur-2xl"
              aria-hidden="true"
            />
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-luxury ring-1 ring-primary-foreground/20">
              <Image
                src={doctor.portrait.src}
                alt={doctor.portrait.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-950/60 via-transparent to-transparent" />
            </div>
          </motion.div>
        </div>
      </Container>

      <div className="relative z-10 border-t border-primary-foreground/10 bg-primary-950/40 backdrop-blur-md">
        <Container className="py-6 sm:py-8">
          <dl className="grid grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-8">
            {HERO_STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <dt className="text-stat-label text-primary-foreground/55">{stat.label}</dt>
                <dd className="mt-1.5 font-display text-3xl font-normal tracking-tight text-primary-foreground sm:text-4xl">
                  <AnimatedCounter value={stats[stat.key]} suffix={stat.suffix} />
                </dd>
              </motion.div>
            ))}
          </dl>
        </Container>
      </div>

      <motion.a
        href="#about"
        initial={reducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="absolute bottom-28 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-2 text-primary-foreground/50 transition-colors hover:text-primary-foreground/80 lg:bottom-32 lg:flex"
        aria-label="Scroll to about section"
      >
        <span className="text-[10px] font-semibold uppercase tracking-editorial">Scroll</span>
        <ChevronDown className="h-4 w-4 animate-bounce" aria-hidden="true" />
      </motion.a>
    </section>
  );
}
