import Image from 'next/image';
import { Card } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function GalleryPage() {
  const galleryImages = PlaceHolderImages.filter(img => img.id.startsWith('gallery'));

  return (
    <div className="bg-secondary">
      <div className="container mx-auto max-w-7xl px-4 py-12">
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-accent">Image Gallery</h1>
          <p className="mt-2 text-lg text-muted-foreground">Showcasing the culture, development, and beauty of Maharashtra.</p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {galleryImages.map((image) => (
            <Card key={image.id} className="group overflow-hidden bg-card">
              <div className="relative aspect-[3/2]">
                <Image
                  src={image.imageUrl}
                  alt={image.description}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  data-ai-hint={image.imageHint}
                />
              </div>
              <div className="p-4">
                <p className="text-sm font-medium text-card-foreground">{image.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
