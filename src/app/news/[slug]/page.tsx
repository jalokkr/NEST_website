import { notFound } from 'next/navigation';
import Image from 'next/image';
import { format } from 'date-fns';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { newsData } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

type NewsArticlePageProps = {
  params: {
    slug: string;
  };
};

export async function generateStaticParams() {
  return newsData.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }: NewsArticlePageProps) {
  const article = newsData.find(p => p.slug === params.slug);

  if (!article) {
    return {
      title: 'Article Not Found',
    };
  }

  return {
    title: `${article.title} | NESTech Hub`,
    description: article.summary,
  };
}


export default function NewsArticlePage({ params }: NewsArticlePageProps) {
  const article = newsData.find(p => p.slug === params.slug);

  if (!article) {
    notFound();
  }

  const newsImage = PlaceHolderImages.find(img => img.id === article.imageId);

  return (
    <article className="bg-grid-fade pb-16 pt-24 md:pb-20 md:pt-28">
      <div className="container max-w-4xl">
        <Link href="/news" className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline">
          <ArrowLeft className="h-4 w-4" />
          Back to News
        </Link>

        <header className="mb-10 rounded-2xl border border-border/70 bg-background/90 p-6 shadow-sm backdrop-blur reveal-up md:p-8">
          <div className="mb-4 flex items-center gap-4 text-sm text-muted-foreground">
            <Badge variant="outline">{article.category}</Badge>
            <time dateTime={article.date}>
              {format(new Date(article.date), 'MMMM d, yyyy')}
            </time>
          </div>
          <h1 className="font-headline text-3xl md:text-5xl font-bold text-primary leading-tight">
            {article.title}
          </h1>
        </header>

        {newsImage && (
          <div className="relative mb-12 h-64 w-full overflow-hidden rounded-2xl border border-border/60 md:h-96 reveal-up reveal-delay-1">
            <Image
              src={newsImage.imageUrl}
              alt={newsImage.description}
              fill
              className="object-cover"
              data-ai-hint={newsImage.imageHint}
              priority
            />
          </div>
        )}

        <div className="prose prose-lg mx-auto max-w-none rounded-2xl border border-border/70 bg-background/95 p-6 text-foreground/90 shadow-sm dark:prose-invert md:p-10 reveal-up reveal-delay-2">
          <p className="lead text-xl text-muted-foreground mb-8">{article.summary}</p>
          <Separator className="my-8" />
          {article.content.map((paragraph, index) => (
            <p key={index} className="mb-6">{paragraph}</p>
          ))}
        </div>
      </div>
    </article>
  );
}
