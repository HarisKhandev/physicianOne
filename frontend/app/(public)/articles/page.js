import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, Clock } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { getArticles, getDoctor } from '@/lib/content';

export const metadata = {
  title: 'Medical Articles',
  description: 'Evidence-based patient education articles on heart health and cardiovascular care.',
};

export default function ArticlesPage() {
  const articles = getArticles();
  const doctor = getDoctor();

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
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">Patient Education</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Medical Articles</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Health information written by {doctor.name} for patients and families.
          </p>
        </header>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <article
              key={article.id}
              className="group overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative aspect-[16/10]">
                <Image
                  src={article.image.src}
                  alt={article.image.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="object-cover transition-transform group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                  {article.category}
                </span>
                <h2 className="mt-2 text-lg font-semibold">
                  <Link href={`/articles/${article.slug}`} className="hover:text-primary">
                    {article.title}
                  </Link>
                </h2>
                <p className="mt-2 text-sm text-muted-foreground line-clamp-3">{article.excerpt}</p>
                <div className="mt-4 flex items-center gap-3 text-xs text-muted-foreground">
                  <span>{article.publishedAt}</span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" aria-hidden="true" />
                    {article.readTime}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </div>
  );
}
