import Image from 'next/image';
import {
  Activity,
  FlaskConical,
  GraduationCap,
  HeartPulse,
  MessageCircle,
  ShieldCheck,
  Stethoscope,
  Users,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/Card';
import { SectionWrapper } from '@/components/public/SectionWrapper';
import { ScrollReveal } from '@/components/public/animations/ScrollReveal';

const ICON_MAP = {
  'heart-pulse': HeartPulse,
  activity: Activity,
  stethoscope: Stethoscope,
  'shield-check': ShieldCheck,
  'graduation-cap': GraduationCap,
  'message-circle': MessageCircle,
  users: Users,
  'flask-conical': FlaskConical,
};

export function ServicesSection({ services }) {
  return (
    <SectionWrapper
      id="services"
      eyebrow="Areas of Expertise"
      title="Clinical & Academic Expertise"
      subtitle="Core competencies from Dr. Mohsin Masud's professional profile — spanning internal medicine, gastroenterology, ICU care, medical education, and clinical research."
      glow
      wide
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service, index) => {
          const Icon = ICON_MAP[service.icon] ?? HeartPulse;
          const num = String(index + 1).padStart(2, '0');

          return (
            <ScrollReveal key={service.id} delay={index * 0.06} y={20}>
              <Card
                variant="glass"
                hover="lift"
                className="group relative h-full overflow-hidden rounded-2xl"
              >
                <div className="relative aspect-[3/2] overflow-hidden">
                  <Image
                    src={service.image.src}
                    alt={service.image.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
                  <span className="absolute left-4 top-4 font-display text-3xl text-primary/25 transition-colors group-hover:text-primary/40">
                    {num}
                  </span>
                </div>
                <CardContent className="p-5 sm:p-6">
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary/15 to-accent/10 text-primary shadow-sm">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-lg font-normal leading-snug tracking-tight">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            </ScrollReveal>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
