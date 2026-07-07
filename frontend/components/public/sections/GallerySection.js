import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SectionWrapper } from '@/components/public/SectionWrapper';
import { ScrollReveal } from '@/components/public/animations/ScrollReveal';

export function GallerySection({ gallery }) {
  const preview = gallery.slice(0, 6);

  return (
    <SectionWrapper
      id="gallery"
      eyebrow="Our Practice"
      title="Gallery"
      subtitle="A glimpse into our facilities, team, and community outreach."
      variant="muted"
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {preview.map((item, index) => (
          <ScrollReveal key={item.id} delay={index * 0.05}>
            <figure className="group relative aspect-[4/3] overflow-hidden rounded-xl">
              <Image
                src={item.image.src}
                alt={item.image.alt}
                fill
                sizes="(max-width: 640px) 100vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                <span className="text-xs font-medium uppercase tracking-wider text-white/70">
                  {item.category}
                </span>
                <p className="mt-1 font-medium text-white">{item.title}</p>
              </figcaption>
            </figure>
          </ScrollReveal>
        ))}
      </div>
      <div className="mt-8 text-center">
        <Link
          href="/gallery"
          className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
        >
          View full gallery
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </SectionWrapper>
  );
}
