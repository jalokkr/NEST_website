import Image from 'next/image';
import Link from 'next/link';
import { format } from 'date-fns';
import { Newspaper, Sparkles } from 'lucide-react';
import { newsData } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export const metadata = {
  title: 'Startup News | NESTech Hub',
  description: 'The latest news, updates, and success stories from startups and innovators within the NESTech cluster.',
};

export default function NewsPage() {
  const categories = Array.from(new Set(newsData.map((article) => article.category)));

  return (
    <div className="bg-grid-fade">
      <div className="container pb-16 pt-24 md:pb-20 md:pt-28">
        <div className="hero-glow relative overflow-hidden rounded-2xl border border-border/70 bg-background/90 px-6 py-10 text-center shadow-sm backdrop-blur md:px-10 reveal-up">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
            <Newspaper className="h-3.5 w-3.5" />
            Newsroom
          </div>
          <h1 className="mt-4 font-headline text-4xl font-bold text-primary md:text-5xl">Startup News Portal</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Discover the latest breakthroughs and success stories from the innovators at NESTech Hub.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            {categories.map((category) => (
              <Badge key={category} variant="outline" className="bg-background/70">
                {category}
              </Badge>
            ))}
          </div>
        </div>
        
        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {newsData.map((article) => {
            const newsImage = PlaceHolderImages.find(img => img.id === article.imageId);
            return (
              <Link href={`/news/${article.slug}`} key={article.slug} className="group">
                <Card className="lift-card h-full overflow-hidden border-border/70 bg-background/95 reveal-up">
                  {newsImage && (
                    <div className="relative h-56 w-full overflow-hidden">
                      <Image
                        src={newsImage.imageUrl}
                        alt={newsImage.description}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        data-ai-hint={newsImage.imageHint}
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    </div>
                  )}
                  <CardHeader>
                    <CardTitle className="font-headline text-xl leading-tight transition-colors duration-300 group-hover:text-primary">
                      {article.title}
                    </CardTitle>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground pt-2">
                      <Badge variant="secondary">{article.category}</Badge>
                      <span>{format(new Date(article.date), 'MMMM d, yyyy')}</span>
                    </div>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <p className="text-muted-foreground line-clamp-4">{article.summary}</p>
                    <p className="mt-4 inline-flex items-center text-sm font-medium text-primary">
                      Read full story <Sparkles className="ml-1.5 h-3.5 w-3.5" />
                    </p>
                  </CardContent>
                </Card>
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  );
}
