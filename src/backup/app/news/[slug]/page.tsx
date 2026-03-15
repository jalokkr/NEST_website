import { notFound } from 'next/navigation';
import Image from 'next/image';
import { format } from 'date-fns';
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
    <article className="bg-background py-16 md:py-24">
      <div className="container mx-auto px-4 max-w-4xl">
        <header className="mb-12">
          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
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
          <div className="relative w-full h-64 md:h-96 rounded-lg overflow-hidden mb-12">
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

        <div className="prose prose-lg dark:prose-invert max-w-none mx-auto text-foreground/90">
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
