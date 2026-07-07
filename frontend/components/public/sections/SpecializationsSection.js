import { Badge } from '@/components/ui/Badge';
import { Card, CardContent } from '@/components/ui/Card';
import { SectionWrapper } from '@/components/public/SectionWrapper';
import { ScrollReveal } from '@/components/public/animations/ScrollReveal';

export function SpecializationsSection({ specializations }) {
  return (
    <SectionWrapper
      id="specializations"
      eyebrow="Clinical Expertise"
      title="Specializations"
      subtitle="Expert care in diabetology, gastroenterology, and internal medicine across Lahore hospitals."
    >
      <div className="mb-8 flex flex-wrap gap-2">
        {specializations.map((item) => (
          <Badge key={item.id} variant="primary" className="px-3 py-1 text-sm">
            {item.name}
          </Badge>
        ))}
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {specializations.map((item, index) => (
          <ScrollReveal key={item.id} delay={index * 0.05}>
            <Card className="h-full transition-all hover:-translate-y-1 hover:shadow-md">
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground">{item.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </CardContent>
            </Card>
          </ScrollReveal>
        ))}
      </div>
    </SectionWrapper>
  );
}
