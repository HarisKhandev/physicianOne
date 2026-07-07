import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Clock } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/Card';
import { SectionWrapper } from '@/components/public/SectionWrapper';
import { ScrollReveal } from '@/components/public/animations/ScrollReveal';

export function ArticlesSection({ articles }) {
  const preview = articles.slice(0, 3);

  return (
    <SectionWrapper
      id="articles"
      eyebrow="Patient Education"
      title="Medical Articles"
      subtitle="Evidence-based health information written by Dr. Mohsin Masud for patients and families."
      glow
      wide
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {preview.map((article, index) => (
          <ScrollReveal key={article.id} delay={index * 0.06} y={20}>
            <Card
              variant="glass"
              hover="lift"
              className="group h-full overflow-hidden rounded-2xl"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={article.image.src}
                  alt={article.image.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
                <span className="absolute left-4 top-4 rounded-full bg-card/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-editorial text-primary backdrop-blur-sm">
                  {article.category}
                </span>
              </div>
              <CardContent className="p-6">
                <h3 className="font-display text-xl font-normal leading-snug tracking-tight">
                  <Link
                    href={`/articles/${article.slug}`}
                    className="transition-colors hover:text-primary"
                  >
                    {article.title}
                  </Link>
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground line-clamp-3">
                  {article.excerpt}
                </p>
                <div className="mt-5 flex items-center justify-between border-t border-border/50 pt-4 text-xs text-muted-foreground">
                  <span>{article.publishedAt}</span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" aria-hidden="true" />
                    {article.readTime}
                  </span>
                </div>
              </CardContent>
            </Card>
          </ScrollReveal>
        ))}
      </div>
      <ScrollReveal delay={0.15}>
        <div className="mt-12 text-center">
          <Link
            href="/articles"
            className="inline-flex h-12 items-center gap-2 rounded-full border border-border bg-card px-8 text-sm font-semibold text-foreground transition-all hover:border-primary/30 hover:bg-primary/5 hover:shadow-sm"
          >
            Read all articles
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </ScrollReveal>
    </SectionWrapper>
  );
}
