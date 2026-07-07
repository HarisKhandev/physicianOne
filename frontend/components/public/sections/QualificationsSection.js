import { GraduationCap } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/Card';
import { SectionWrapper } from '@/components/public/SectionWrapper';
import { ScrollReveal } from '@/components/public/animations/ScrollReveal';

export function QualificationsSection({ qualifications }) {
  return (
    <SectionWrapper
      id="qualifications"
      eyebrow="Credentials"
      title="Qualifications"
      subtitle="Advanced training from Pakistan's premier medical institutions and international fellowship programmes."
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {qualifications.map((item, index) => (
          <ScrollReveal key={item.id} delay={index * 0.05}>
            <Card className="h-full transition-shadow hover:shadow-md">
              <CardContent className="flex gap-4 p-6">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{item.institution}</p>
                  <p className="mt-2 text-xs font-medium text-primary">{item.year}</p>
                </div>
              </CardContent>
            </Card>
          </ScrollReveal>
        ))}
      </div>
    </SectionWrapper>
  );
}
