import { Award } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/Card';
import { SectionWrapper } from '@/components/public/SectionWrapper';
import { ScrollReveal } from '@/components/public/animations/ScrollReveal';

export function AwardsSection({ awards }) {
  return (
    <SectionWrapper id="awards" eyebrow="Recognition" title="Awards & Honors">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {awards.map((item, index) => (
          <ScrollReveal key={item.id} delay={index * 0.05}>
            <Card className="h-full transition-all hover:-translate-y-1 hover:shadow-md">
              <CardContent className="flex gap-4 p-6">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-warning-muted text-warning">
                  <Award className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{item.issuer}</p>
                  <p className="mt-2 text-xs font-semibold text-primary">{item.year}</p>
                </div>
              </CardContent>
            </Card>
          </ScrollReveal>
        ))}
      </div>
    </SectionWrapper>
  );
}
