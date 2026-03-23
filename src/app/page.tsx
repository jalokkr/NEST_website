'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ArrowRight, BrainCircuit, Cpu, Leaf, Lightbulb, Recycle, Rss, MapPin, Rocket, Users, FlaskConical } from 'lucide-react';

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

const heroImages = [
  {
    src: '/media/Chemical-Spraying-for-better-Efficacy_a5-750x420-DqE1eNGE-3b484ab3-4753-44b3-80a4-3100c32e5edf.png',
    alt: 'Agricultural drone spraying over lush North-East landscape',
  },
  {
    src: '/media/NEST_Innovation-ecc2479b-c03d-4a97-a0c8-466582fe9a33.png',
    alt: 'Innovation showcase with technology and research from NESTech Hub',
  },
  {
    src: '/media/IMG_3248-f903193f-956b-4c00-8188-e8c44bbfaf34.png',
    alt: 'Students demonstrating technology projects at NESTech Hub',
  },
  {
    src: '/media/image0052HKW-ac85ab7d-38ee-48b0-aa2d-c11dc574e947.png',
    alt: 'Drone and digital monitoring over green hills in the North-East',
  },
  {
    src: '/media/image006WMWV-629c485d-0df2-49ad-ad72-6c4a4eef5b01.png',
    alt: 'Researchers and innovators presenting sustainable polymer solutions',
  },
];

const impactStats = [
  { label: 'Active Innovation Programs', value: '12+', icon: Rocket },
  { label: 'Community Partners', value: '40+', icon: Users },
  { label: 'Research Pilots', value: '28+', icon: FlaskConical },
];

export default function Home() {
  const [activeHeroIndex, setActiveHeroIndex] = useState(0);

  useEffect(() => {
    if (heroImages.length <= 1) return;

    const interval = setInterval(() => {
      setActiveHeroIndex((prev) => (prev + 1) % heroImages.length);
    }, 9000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col">
      <section className="relative min-h-[70vh] w-full overflow-hidden">
        {/* Background using uploaded images with simple cross-fade rotation */}
        <div className="absolute inset-0">
          {heroImages.map((img, index) => (
            <Image
              key={img.src}
              src={img.src}
              alt={img.alt}
              fill
              priority={index === 0}
              className={`object-cover transition-opacity duration-1000 ease-out ${
                index === activeHeroIndex ? 'opacity-100' : 'opacity-0'
              }`}
            />
          ))}
        </div>

        {/* Strong but clean overlay for high-contrast hero */}
        <div className="absolute inset-0 bg-gradient-to-b from-[rgba(0,0,0,0.55)] to-[rgba(0,0,0,0.65)]" />

        <div className="relative z-10">
          <div className="container">
            <div className="grid min-h-[70vh] grid-cols-1 items-center justify-items-center py-12 md:py-16">
              <div className="max-w-3xl text-center">
                <div className="flex w-full items-center gap-4">
                  <Image
                    src="/media/NEST-removebg-preview.png"
                    alt="NESTech Hub Logo"
                    width={64}
                    height={64}
                    className="h-14 w-14 object-contain"
                  />
                  <div className="flex min-w-0 flex-1 flex-col items-center">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-200">
                      North Eastern Science and Technology Cluster
                    </p>
                    <div className="mt-2 h-px w-full max-w-[520px] bg-white/35" />
                  </div>
                  <Image
                    src="/media/iitg-logo.png"
                    alt="IIT Guwahati Logo"
                    width={64}
                    height={64}
                    className="h-14 w-14 object-contain"
                  />
                </div>

                <h1 className="mt-8 font-headline text-[clamp(2.8rem,5.6vw,4.2rem)] font-black leading-[1.12] text-white">
                  NESTech Hub
                </h1>

                <p className="mt-5 text-base font-medium leading-relaxed text-slate-100 md:text-lg">
                  Driving Innovation Across India’s North-East Frontier
                </p>

                <p className="mt-4 max-w-2xl mx-auto text-sm leading-relaxed text-slate-200 md:text-base">
                  Empowering breakthroughs in AI, space tech, and sustainable innovation—building the future from the
                  Northeast.
                </p>

                <div className="mt-10 w-full max-w-3xl">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="flex justify-center sm:justify-start">
                      <Button
                        asChild
                        size="lg"
                        className="w-full rounded-md bg-primary px-8 text-primary-foreground hover:bg-primary/90 sm:w-auto"
                      >
                        <Link href="#about">
                          Explore Innovation <ArrowRight className="ml-2 size-5" />
                        </Link>
                      </Button>
                    </div>
                    <div className="flex justify-center sm:justify-end">
                      <Button
                        asChild
                        size="lg"
                        variant="outline"
                        className="w-full rounded-md border-slate-200 bg-transparent px-8 text-slate-100 hover:bg-slate-100/10 hover:text-white sm:w-auto"
                      >
                        <Link href="/north-east-india">
                          <MapPin className="mr-2 size-5" />
                          View Projects
                        </Link>
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="mt-10 border-t border-border pt-6 text-sm text-white">
                  Focus areas: AI & semiconductors · Space tech · Grassroots innovation · Sustainable manufacturing
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-secondary py-12 md:py-16">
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

      <section className="bg-grid-fade py-10 md:py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {impactStats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <Card
                  key={stat.label}
                  className={`lift-card border-border/70 bg-background/95 reveal-up ${
                    index === 1 ? 'reveal-delay-1' : index === 2 ? 'reveal-delay-2' : ''
                  }`}
                >
                  <CardContent className="flex items-center gap-3 p-5">
                    <div className="rounded-lg bg-primary/10 p-2.5">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-xl font-bold text-primary">{stat.value}</p>
                      <p className="text-sm text-muted-foreground">{stat.label}</p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section id="about" className="bg-card py-16 md:py-24 reveal-up">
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

      <section className="bg-secondary py-16 md:py-24 reveal-up reveal-delay-1">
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
      
      <section className="bg-card py-16 md:py-24 reveal-up reveal-delay-2">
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
