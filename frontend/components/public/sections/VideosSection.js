import Image from 'next/image';
import { Play } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/Card';
import { SectionWrapper } from '@/components/public/SectionWrapper';
import { ScrollReveal } from '@/components/public/animations/ScrollReveal';

export function VideosSection({ videos }) {
  return (
    <SectionWrapper
      id="videos"
      eyebrow="Video Library"
      title="Educational Videos"
      subtitle="Patient-friendly explanations of diabetes, gastroenterology, and common medical conditions."
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {videos.map((video, index) => (
          <ScrollReveal key={video.id} delay={index * 0.05}>
            <Card variant="glass" hover="lift" className="group overflow-hidden">
              <div className="relative aspect-video overflow-hidden bg-muted">
                <Image
                  src={video.thumbnail.src}
                  alt={video.thumbnail.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/30 transition-colors group-hover:bg-black/40">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/95 text-primary shadow-glow transition-transform group-hover:scale-105">
                    <Play className="h-6 w-6 fill-current" aria-hidden="true" />
                  </span>
                </div>
                <span className="absolute bottom-2 right-2 rounded bg-black/70 px-2 py-0.5 text-xs font-medium text-white">
                  {video.duration}
                </span>
              </div>
              <CardContent className="p-5">
                <h3 className="font-semibold text-foreground">{video.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{video.description}</p>
              </CardContent>
            </Card>
          </ScrollReveal>
        ))}
      </div>
    </SectionWrapper>
  );
}
