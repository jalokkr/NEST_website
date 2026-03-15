import Image from 'next/image';
import Link from 'next/link';
import { format } from 'date-fns';
import { newsData } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export const metadata = {
  title: 'Startup News | NESTech Hub',
  description: 'The latest news, updates, and success stories from startups and innovators within the NESTech cluster.',
};

export default function NewsPage() {
  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary">
            Startup News Portal
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Discover the latest breakthroughs and success stories from the innovators at NESTech Hub.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {newsData.map((article) => {
            const newsImage = PlaceHolderImages.find(img => img.id === article.imageId);
            return (
              <Link href={`/news/${article.slug}`} key={article.slug} className="group">
                <Card className="overflow-hidden h-full flex flex-col transition-shadow duration-300 hover:shadow-xl">
                  {newsImage && (
                    <div className="relative h-56 w-full">
                      <Image
                        src={newsImage.imageUrl}
                        alt={newsImage.description}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                        data-ai-hint={newsImage.imageHint}
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                    </div>
                  )}
                  <CardHeader>
                    <CardTitle className="font-headline text-xl group-hover:text-primary transition-colors duration-300">{article.title}</CardTitle>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground pt-2">
                      <Badge variant="secondary">{article.category}</Badge>
                      <span>{format(new Date(article.date), 'MMMM d, yyyy')}</span>
                    </div>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <p className="text-muted-foreground line-clamp-4">{article.summary}</p>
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
