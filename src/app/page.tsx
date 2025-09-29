import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { newsArticles, citizenServices, departments } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Icon } from '@/lib/icons.tsx';

function Hero() {
  const heroImage = PlaceHolderImages.find((p) => p.id === 'hero');

  return (
    <section className="relative h-[60vh] min-h-[400px] w-full">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative z-10 flex h-full flex-col items-center justify-center p-4 text-center text-white">
        <h1 className="text-4xl font-bold tracking-tight text-primary md:text-6xl">Welcome to MahaGov Connect</h1>
        <p className="mt-4 max-w-2xl text-lg text-background md:text-xl">
          Your one-stop portal for all Maharashtra Government services, news, and information.
        </p>
        <Button asChild size="lg" className="mt-8 bg-primary text-primary-foreground hover:bg-primary/90">
          <Link href="/services">Explore Citizen Services</Link>
        </Button>
      </div>
    </section>
  );
}

function NewsSection() {
  return (
    <section className="py-12 lg:py-20">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-accent">Latest News & Announcements</h2>
          <p className="mt-2 text-lg text-muted-foreground">Stay updated with the latest happenings.</p>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {newsArticles.map((article) => (
            <Card key={article.id} className="flex flex-col">
              <CardHeader>
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Icon name="Tag" className="h-4 w-4" />
                    <span>{article.category}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Icon name="Calendar" className="h-4 w-4" />
                    <span>{article.date}</span>
                  </div>
                </div>
                <CardTitle className="pt-2">{article.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground">{article.excerpt}</p>
              </CardContent>
              <div className="p-6 pt-0">
                <Button variant="link" className="h-auto p-0 text-primary">
                  Read More <Icon name="ChevronRight" className="ml-1 h-4 w-4" />
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section className="bg-secondary py-12 lg:py-20">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-accent">Citizen Services</h2>
          <p className="mt-2 text-lg text-muted-foreground">Access essential government services online.</p>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3">
          {citizenServices.slice(0, 6).map((service) => (
            <Link href={service.href} key={service.id}>
              <Card className="h-full text-center transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg">
                <CardContent className="pt-6">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Icon name={service.iconName} className="h-8 w-8" />
                  </div>
                  <h3 className="text-lg font-semibold">{service.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{service.description}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Button asChild size="lg">
            <Link href="/services">View All Services</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

function DepartmentsPreview() {
  return (
    <section className="py-12 lg:py-20">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-accent">Government Departments</h2>
          <p className="mt-2 text-lg text-muted-foreground">Find information about various state departments.</p>
        </div>
        <div className="grid grid-cols-2 gap-6 text-center sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {departments.slice(0, 6).map((dept) => (
            <Link href="/departments" key={dept.id}>
              <div className="group">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border-2 border-primary/20 bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon name={dept.iconName} className="h-10 w-10" />
                </div>
                <p className="mt-3 text-sm font-medium">{dept.name}</p>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Button asChild size="lg" variant="outline">
            <Link href="/departments">Explore All Departments</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <NewsSection />
      <ServicesSection />
      <DepartmentsPreview />
    </>
  );
}
