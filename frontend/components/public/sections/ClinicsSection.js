import Image from 'next/image';
import { MapPin, Mail, Phone } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/Card';
import { SectionWrapper } from '@/components/public/SectionWrapper';
import { ScrollReveal } from '@/components/public/animations/ScrollReveal';

export function ClinicsSection({ clinics }) {
  return (
    <SectionWrapper id="clinics" eyebrow="Private Practice" title="Clinic Locations">
      <div className="grid gap-6 lg:grid-cols-2">
        {clinics.map((clinic, index) => (
          <ScrollReveal key={clinic.id} delay={index * 0.05}>
            <Card className="overflow-hidden transition-all hover:shadow-lg">
              <div className="grid sm:grid-cols-2">
                <div className="relative min-h-[200px] sm:min-h-full">
                  <Image
                    src={clinic.image.src}
                    alt={clinic.image.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <CardContent className="flex flex-col justify-center p-6">
                  <h3 className="text-lg font-semibold text-foreground">{clinic.name}</h3>
                  <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                    {clinic.location}
                  </p>
                  <p className="mt-3 text-sm text-muted-foreground">{clinic.address}</p>
                  <p className="mt-2 flex items-center gap-1.5 text-sm">
                    <Phone className="h-4 w-4 text-primary" aria-hidden="true" />
                    {clinic.phone}
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 text-sm">
                    <Mail className="h-4 w-4 text-primary" aria-hidden="true" />
                    {clinic.email}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {clinic.facilities.map((facility) => (
                      <li
                        key={facility}
                        className="rounded-md bg-accent px-2 py-1 text-xs font-medium text-accent-foreground"
                      >
                        {facility}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </div>
            </Card>
          </ScrollReveal>
        ))}
      </div>
    </SectionWrapper>
  );
}
