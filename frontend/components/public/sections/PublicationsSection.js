import { ExternalLink } from 'lucide-react';
import { SectionWrapper } from '@/components/public/SectionWrapper';
import { ScrollReveal } from '@/components/public/animations/ScrollReveal';

export function PublicationsSection({ publications }) {
  return (
    <SectionWrapper
      id="publications"
      eyebrow="Research"
      title="Publications"
      subtitle="Peer-reviewed contributions advancing cardiovascular medicine."
      variant="muted"
    >
      <ol className="space-y-4">
        {publications.map((pub, index) => (
          <ScrollReveal key={pub.id} delay={index * 0.05}>
            <li className="rounded-xl border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md">
              <h3 className="font-semibold leading-snug text-foreground">{pub.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {pub.authors} · <em>{pub.journal}</em> ({pub.year})
              </p>
              <a
                href={`https://doi.org/${pub.doi}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
              >
                DOI: {pub.doi}
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </li>
          </ScrollReveal>
        ))}
      </ol>
    </SectionWrapper>
  );
}
