import Link from 'next/link';
import { ArrowRight, Phone } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { MagneticButton } from '@/components/public/animations/MagneticButton';
import { ScrollReveal } from '@/components/public/animations/ScrollReveal';

export function AppointmentCTASection({ contact }) {
  const cta = contact.appointmentCta ?? contact.appointment;

  return (
    <section id="appointment" aria-labelledby="appointment-heading" className="py-16 sm:py-24">
      <Container>
        <ScrollReveal>
          <div className="relative overflow-hidden rounded-3xl gradient-hero px-8 py-14 text-center shadow-2xl sm:px-14 sm:py-18">
            <div
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(255,255,255,0.15),transparent_45%),radial-gradient(circle_at_80%_70%,rgba(34,211,238,0.12),transparent_40%)]"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/5 blur-3xl"
              aria-hidden="true"
            />
            <h2
              id="appointment-heading"
              className="relative font-display text-3xl font-normal tracking-tight text-primary-foreground sm:text-4xl"
            >
              {cta.title}
            </h2>
            <p className="relative mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-primary-foreground/85">
              {cta.description}
            </p>
            <div className="relative mt-10 flex flex-wrap items-center justify-center gap-4">
              <MagneticButton>
                <Link
                  href={cta.primaryHref}
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-8 text-base font-semibold text-primary shadow-lg transition-all hover:scale-[1.02] hover:shadow-xl"
                >
                  {cta.primaryLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </MagneticButton>
              <Link
                href={cta.secondaryHref}
                className="inline-flex h-12 items-center gap-2 rounded-full border border-white/35 bg-white/5 px-8 text-base font-medium text-primary-foreground backdrop-blur-sm transition-colors hover:bg-white/15"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                {cta.secondaryLabel}
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
