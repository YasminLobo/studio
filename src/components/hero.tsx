import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Play, Info } from 'lucide-react';
import type { Content } from '@/lib/data';
import { getImageById } from '@/lib/data';

interface HeroProps {
  content: Content;
}

export function Hero({ content }: HeroProps) {
  const { imageUrl, imageHint } = getImageById(content.coverId);

  return (
    <div className="relative h-[56.25vw] min-h-[400px] max-h-[80vh] w-full">
      <Image
        src={imageUrl}
        alt={`Cena de ${content.title}`}
        fill
        className="object-cover"
        priority
        data-ai-hint={imageHint}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-background/50 to-transparent" />
      <div className="absolute bottom-0 left-0 p-4 md:p-8 lg:p-12 w-full md:w-2/3 lg:w-1/2">
        <div className="space-y-4">
          <h1 className="text-4xl md:text-6xl font-headline font-bold text-white drop-shadow-lg">
            {content.title}
          </h1>
          <p className="text-sm md:text-base text-white/90 drop-shadow-md line-clamp-3">
            {content.description}
          </p>
          <div className="flex items-center gap-4">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              <Link href={`/watch/${content.id}`}>
                <Play className="mr-2 h-6 w-6" />
                Assistir
              </Link>
            </Button>
            <Button asChild size="lg" variant="secondary" className="bg-white/20 hover:bg-white/10 text-white backdrop-blur-sm">
              <Link href={`/title/${content.id}`}>
                <Info className="mr-2 h-6 w-6" />
                Mais Informações
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
