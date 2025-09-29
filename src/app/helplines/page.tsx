import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { helplines } from '@/lib/data';
import { Icon } from '@/lib/icons.tsx';

export default function HelplinesPage() {
  return (
    <div className="bg-background">
      <div className="container mx-auto max-w-7xl px-4 py-12">
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-accent">Important Helplines</h1>
          <p className="mt-2 text-lg text-muted-foreground">Directory of emergency and important contact numbers.</p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {helplines.map((helpline) => (
            <Card key={helpline.id} className="bg-card text-center">
              <CardHeader>
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Icon name={helpline.iconName} className="h-8 w-8" />
                </div>
              </CardHeader>
              <CardContent>
                <CardTitle>{helpline.service}</CardTitle>
                <p className="mt-2 text-2xl font-bold tracking-wider text-accent">{helpline.number}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
