import Image from 'next/image';
import { Camera, Images } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export const metadata = {
  title: 'Gallery | NESTech Hub',
  description: 'Explore the culture of North East India and the innovative projects at NESTech Hub.',
};

export default function GalleryPage() {
  const galleryImages = PlaceHolderImages.filter(img => img.id.startsWith('gallery-'));

  return (
    <div className="bg-grid-fade">
      <div className="container pb-16 pt-24 md:pb-20 md:pt-28">
        <div className="hero-glow relative overflow-hidden rounded-2xl border border-border/70 bg-background/90 px-6 py-10 text-center shadow-sm backdrop-blur md:px-10 reveal-up">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
            <Camera className="h-3.5 w-3.5" />
            Visual Archive
          </div>
          <h1 className="mt-4 font-headline text-4xl font-bold text-primary md:text-5xl">Our Gallery</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            A visual journey through the vibrant culture of North East India and the groundbreaking innovations at NESTech Hub.
          </p>
          <Badge variant="outline" className="mt-5 bg-background/80">
            <Images className="mr-1.5 h-3.5 w-3.5" />
            {galleryImages.length} moments captured
          </Badge>
        </div>
        
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {galleryImages.map((image) => (
            <Card key={image.id} className="lift-card group overflow-hidden border-border/70 bg-background/95 reveal-up">
              <CardContent className="p-0">
                <div className="relative h-64 w-full overflow-hidden">
                  <Image
                    src={image.imageUrl}
                    alt={image.description}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    data-ai-hint={image.imageHint}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <p className="absolute bottom-0 left-0 right-0 translate-y-2 p-3 text-xs font-medium text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    {image.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
