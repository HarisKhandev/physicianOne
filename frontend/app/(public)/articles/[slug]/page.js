import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Clock } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { getArticleBySlug, getArticles } from '@/lib/content';

export async function generateStaticParams() {
  return getArticles().map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: 'Article Not Found' };

  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      images: [{ url: article.image.src, alt: article.image.alt }],
      type: 'article',
      publishedTime: article.publishedAt,
    },
  };
}

export default async function ArticleDetailPage({ params }) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  return (
    <article className="pt-16 py-12 sm:pt-20 sm:py-16">
      <Container className="max-w-3xl">
        <Link
          href="/articles"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          All articles
        </Link>

        <header>
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">
            {article.category}
          </span>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{article.title}</h1>
          <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <span>By {article.author}</span>
            <span>{article.publishedAt}</span>
            <span className="flex items-center gap-1">
              <Clock className="h-4 w-4" aria-hidden="true" />
              {article.readTime}
            </span>
          </div>
        </header>

        <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-xl">
          <Image
            src={article.image.src}
            alt={article.image.alt}
            fill
            sizes="(max-width: 768px) 100vw, 768px"
            className="object-cover"
            priority
          />
        </div>

        <div className="prose prose-lg mt-10 max-w-none text-muted-foreground">
          <p className="text-xl leading-relaxed text-foreground">{article.excerpt}</p>
          <p className="mt-6 leading-relaxed">
            This article provides general health information for educational purposes. It is not a
            substitute for professional medical advice, diagnosis, or treatment. Always consult your
            cardiologist or qualified healthcare provider regarding your specific condition.
          </p>
          <p className="mt-4 leading-relaxed">
            Full article content will be managed through the CMS in a future phase. For personalized
            guidance, please book a consultation using the appointment section on our homepage.
          </p>
        </div>
      </Container>
    </article>
  );
}
