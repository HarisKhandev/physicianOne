import { SectionWrapper } from '@/components/public/SectionWrapper';
import { ScrollReveal } from '@/components/public/animations/ScrollReveal';

export function MapSection({ contact }) {
  const { map } = contact;

  return (
    <SectionWrapper id="map" eyebrow="Find Us" title="Location" variant="muted">
      <ScrollReveal>
        <div className="overflow-hidden rounded-2xl border border-border shadow-lg">
          <div className="relative aspect-[21/9] min-h-[280px] w-full bg-muted">
            <iframe
              src={map.embedUrl}
              title="Clinic location map"
              className="absolute inset-0 h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
        <p className="mt-4 text-center text-sm text-muted-foreground">{contact.address}</p>
      </ScrollReveal>
    </SectionWrapper>
  );
}
