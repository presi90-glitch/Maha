import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { citizenServices } from '@/lib/data';
import { Icon } from '@/lib/icons.tsx';

export default function ServicesPage() {
  return (
    <div className="bg-background">
      <div className="container mx-auto max-w-7xl px-4 py-12">
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-accent">Citizen Services Portal</h1>
          <p className="mt-2 text-lg text-muted-foreground">Access a wide range of government services from one place.</p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {citizenServices.map((service) => (
            <Link href={service.href} key={service.id}>
              <Card className="h-full text-center bg-card transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg">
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
      </div>
    </div>
  );
}
