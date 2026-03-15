import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, BrainCircuit, Cpu, Leaf, Lightbulb, Recycle, Rss, MapPin } from 'lucide-react';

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
      <section className="relative h-[70vh] min-h-[600px] w-full">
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
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        <div className="relative z-10 flex h-full flex-col items-center justify-center text-center px-4">
          <div className="mb-6">
            <Image
              src="/media/NEST-removebg-preview.png"
              alt="NESTech Hub Logo"
              width={120}
              height={120}
              className="mx-auto drop-shadow-2xl"
            />
          </div>
          <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl font-bold drop-shadow-lg text-primary">
            NESTech Hub
          </h1>
          <p className="mt-6 max-w-3xl text-xl md:text-2xl font-medium text-foreground/90">
            Pioneering Progress in India's North East
          </p>
          <p className="mt-3 max-w-2xl text-base md:text-lg text-muted-foreground">
            Fostering innovation in science and technology to build a sustainable and prosperous future.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-10">
            <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg">
              <Link href="#about">
                Discover Our Mission <ArrowRight className="ml-2 size-5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-2 shadow-lg">
              <Link href="/north-east-india">
                <MapPin className="mr-2 size-5" /> Explore the Region
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-gradient-to-b from-secondary/30 to-background border-y border-border">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h3 className="font-headline text-2xl md:text-3xl font-bold text-primary mb-6">Supported By</h3>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
            <div className="bg-card p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow">
              <Image
                src="/media/Ministry of Developmentof NORTH EASTERN Region.png"
                alt="Ministry of Development of North Eastern Region"
                width={200}
                height={80}
                className="object-contain"
              />
            </div>
            <div className="bg-card p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow">
              <Image
                src="/media/North Eastern Council.png"
                alt="North Eastern Council"
                width={200}
                height={80}
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">About Us</Badge>
              <h2 className="font-headline text-3xl md:text-5xl font-bold text-primary">NESTech Hub</h2>
              <div className="w-24 h-1 bg-gradient-to-r from-primary via-secondary to-accent mx-auto mt-4"></div>
            </div>
            <p className="mt-8 text-lg md:text-xl leading-relaxed text-center">
              The <span className="font-semibold text-primary">North Eastern Science and Technology Cluster (NESTech Hub)</span> is a visionary initiative aimed at creating a vibrant ecosystem for science and technology in the North Eastern region of India. We focus on nurturing innovation, fostering entrepreneurship, and promoting sustainable development through our core technological pillars.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-gradient-to-b from-secondary/20 to-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-secondary/10 text-secondary border-secondary/20">Our Focus Areas</Badge>
            <h2 className="font-headline text-3xl md:text-5xl font-bold text-primary">Core Components</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary via-secondary to-accent mx-auto mt-4"></div>
            <p className="mt-6 max-w-3xl mx-auto text-lg text-muted-foreground">
              Driving progress across four key areas of technological and social importance.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {coreComponents.map((component) => (
              <Card key={component.title} className="flex flex-col transition-all duration-300 hover:scale-105 hover:shadow-2xl border-2 hover:border-primary/30 bg-gradient-to-br from-card to-card/50">
                <CardHeader>
                  <div className="flex items-center justify-center h-20 w-20 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl mx-auto mb-4 shadow-lg">
                    {component.icon}
                  </div>
                  <CardTitle className="font-headline text-lg text-center leading-tight">{component.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <CardDescription className="text-center leading-relaxed">{component.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-12 gap-4">
            <div>
              <Badge className="mb-4 bg-accent/10 text-accent border-accent/20">Latest Updates</Badge>
              <h2 className="font-headline text-3xl md:text-5xl font-bold text-primary">Startup News</h2>
              <div className="w-24 h-1 bg-gradient-to-r from-primary via-secondary to-accent mt-4"></div>
            </div>
            <Button asChild variant="outline" size="lg" className="border-2">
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
                  <Card className="overflow-hidden h-full flex flex-col transition-all duration-300 group-hover:shadow-2xl group-hover:-translate-y-1 border-2 group-hover:border-primary/30">
                    {newsImage && (
                      <div className="relative h-56 w-full overflow-hidden">
                        <Image
                          src={newsImage.imageUrl}
                          alt={newsImage.description}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-110"
                          data-ai-hint={newsImage.imageHint}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      </div>
                    )}
                    <CardHeader>
                      <CardTitle className="font-headline text-xl group-hover:text-primary transition-colors duration-300 leading-tight">{article.title}</CardTitle>
                      <div className="flex items-center gap-3 text-sm text-muted-foreground pt-2">
                        <Badge variant="secondary" className="font-medium">{article.category}</Badge>
                        <span>{format(new Date(article.date), 'MMM d, yyyy')}</span>
                      </div>
                    </CardHeader>
                    <CardContent className="flex-grow">
                      <p className="text-muted-foreground line-clamp-3 leading-relaxed">{article.summary}</p>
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
