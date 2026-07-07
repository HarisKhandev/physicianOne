import Image from 'next/image';
import { SectionWrapper } from '@/components/public/SectionWrapper';
import { ScrollReveal } from '@/components/public/animations/ScrollReveal';
import { Badge } from '@/components/ui/Badge';

export function DoctorIntroSection({ doctor }) {
  const specialties = doctor.medicalSpecialty ?? [];

  return (
    <SectionWrapper
      id="about"
      eyebrow="About the Doctor"
      title={`Meet ${doctor.name}`}
      subtitle={doctor.bio.short}
      className="gradient-mesh"
    >
      <ScrollReveal>
        <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
          <div className="relative order-2 lg:order-1">
            <div
              className="absolute -left-4 -top-4 -z-10 hidden h-full w-full rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 lg:block"
              aria-hidden="true"
            />
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-luxury ring-1 ring-border-subtle">
              <Image
                src={doctor.portrait.src}
                alt={doctor.portrait.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
            </div>
            <div
              className="absolute -bottom-5 -right-4 rounded-2xl glass-card p-5 shadow-glass sm:-right-8"
              aria-hidden="true"
            >
              <p className="font-display text-3xl font-semibold text-primary">{doctor.stats.yearsExperience}+</p>
              <p className="text-caption text-muted-foreground">Years of Excellence</p>
            </div>
          </div>
          <div className="order-1 space-y-6 lg:order-2">
            <p className="text-body-lg text-muted-foreground">
              Leading interventional cardiologist serving patients across Pakistan&apos;s premier
              tertiary care institutions — combining clinical precision with compassionate care.
            </p>
            <div className="flex flex-wrap gap-2">
              {specialties.map((spec) => (
                <Badge key={spec} variant="primary">
                  {spec}
                </Badge>
              ))}
            </div>
            <div className="space-y-4 border-l-2 border-primary/20 pl-6 text-base leading-relaxed text-muted-foreground">
              {doctor.bio.short.split('. ').map((sentence, i, arr) => (
                <p key={i}>
                  {sentence}
                  {i < arr.length - 1 ? '.' : ''}
                </p>
              ))}
            </div>
          </div>
        </div>
      </ScrollReveal>
    </SectionWrapper>
  );
}
