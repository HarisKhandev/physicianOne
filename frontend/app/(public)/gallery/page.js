import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { getGallery } from '@/lib/content';

export const metadata = {
  title: 'Gallery',
  description: 'Photos from our cardiac care facilities, team, and community outreach programs.',
};

export default function GalleryPage() {
  const gallery = getGallery();

  return (
    <div className="pt-16 py-12 sm:pt-20 sm:py-16">
      <Container>
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to home
        </Link>
        <header className="mb-10 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">Our Practice</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Gallery</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Facilities, team, and community programs at a glance.
          </p>
        </header>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {gallery.map((item) => (
            <figure key={item.id} className="group relative aspect-[4/3] overflow-hidden rounded-xl">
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
          ))}
        </div>
      </Container>
    </div>
  );
}
