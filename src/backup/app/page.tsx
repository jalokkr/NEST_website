import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, BrainCircuit, Cpu, Leaf, Lightbulb, Recycle, Rss } from 'lucide-react';

import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Icons } from '@/components/icons';
import { newsData } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';

const coreComponents = [
  {
    title: 'Artificial Intelligence & Semiconductor Technology',
    description: 'Pioneering AI research and developing next-gen semiconductor solutions to drive technological advancement.',
    icon: <BrainCircuit className="size-8 text-primary" />,
    icon2: <Cpu className="size-8 text-primary" />,
    link: '#',
  },
  {
    title: 'Grassroots Technology Innovation',
    description: 'Empowering local innovators by providing resources and mentorship to develop sustainable, impactful technologies.',
    icon: <Lightbulb className="size-8 text-primary" />,
    icon2: <Leaf className="size-8 text-primary" />,
    link: '#',
  },
  {
    title: 'Bamboo-based Product Development & Skill Building',
    description: 'Harnessing the potential of bamboo for eco-friendly products while creating new employment opportunities.',
    icon: <Icons.bamboo className="size-8 text-primary" />,
    icon2: <Icons.bamboo className="size-8 text-primary" />,
    link: '#',
  },
  {
    title: 'Biodegradable Plastics & Solid Waste Management',
    description: 'Developing innovative solutions for biodegradable plastics and efficient solid waste management systems.',
    icon: <Recycle className="size-8 text-primary" />,
    icon2: <Recycle className="size-8 text-primary" />,
    link: '#',
  },
];

const latestNews = newsData.slice(0, 3);

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-home');

  return (
    <div className="flex flex-col">
      <section className="relative h-[60vh] min-h-[500px] w-full">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            data-ai-hint={heroImage.imageHint}
            priority
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background to-black/30" />
        <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-primary-foreground px-4">
          <h1 className="font-headline text-4xl md:text-6xl font-bold drop-shadow-md">
            Pioneering Progress in India's North East
          </h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl drop-shadow">
            Fostering innovation in science and technology to build a sustainable and prosperous future.
          </p>
          <Button asChild size="lg" className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90">
            <Link href="#about">
              Discover Our Mission <ArrowRight className="ml-2 size-5" />
            </Link>
          </Button>
        </div>
      </section>

      <section id="about" className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">About NESTech Hub</h2>
            <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
              The North Eastern Science and Technology Cluster (NESTech Hub) is a visionary initiative aimed at creating a vibrant ecosystem for science and technology in the North Eastern region of India. We focus on nurturing innovation, fostering entrepreneurship, and promoting sustainable development through our core technological pillars.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-secondary/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">Our Core Components</h2>
            <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
              We are driving progress across four key areas of technological and social importance.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {coreComponents.map((component) => (
              <Card key={component.title} className="flex flex-col transition-transform duration-300 hover:scale-105 hover:shadow-xl">
                <CardHeader>
                  <div className="flex items-center justify-center h-16 w-16 bg-primary/10 rounded-full mx-auto mb-4">
                    {component.icon}
                  </div>
                  <CardTitle className="font-headline text-xl text-center">{component.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <CardDescription className="text-center">{component.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-12">
             <h2 className="font-headline text-3xl md:text-4xl font-bold">Startup News</h2>
             <Button asChild variant="outline">
              <Link href="/news">
                View All <Rss className="ml-2 size-4" />
              </Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {latestNews.map(article => {
              const newsImage = PlaceHolderImages.find(img => img.id === article.imageId);
              return (
                <Link href={`/news/${article.slug}`} key={article.slug} className="group">
                  <Card className="overflow-hidden h-full flex flex-col transition-shadow duration-300 group-hover:shadow-xl">
                    {newsImage && (
                      <div className="relative h-48 w-full">
                        <Image
                          src={newsImage.imageUrl}
                          alt={newsImage.description}
                          fill
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                          data-ai-hint={newsImage.imageHint}
                        />
                      </div>
                    )}
                    <CardHeader>
                      <CardTitle className="font-headline text-lg group-hover:text-primary transition-colors duration-300">{article.title}</CardTitle>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground pt-2">
                        <Badge variant="secondary">{article.category}</Badge>
                        <span>{format(new Date(article.date), 'MMMM d, yyyy')}</span>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground line-clamp-3">{article.summary}</p>
                    </CardContent>
                  </Card>
                </Link>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
