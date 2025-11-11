import type { Content } from '@/lib/data';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { ContentCard } from './content-card';

interface ContentCarouselProps {
  title: string;
  contents: Content[];
}

export function ContentCarousel({ title, contents }: ContentCarouselProps) {
  if (!contents || contents.length === 0) {
    return null;
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-headline font-bold">{title}</h2>
      <Carousel
        opts={{
          align: 'start',
          loop: true,
        }}
        className="w-full"
      >
        <CarouselContent>
          {contents.map((content) => (
            <CarouselItem key={content.id} className="basis-1/2 md:basis-1/3 lg:basis-1/5">
                <ContentCard content={content} />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="ml-14 hidden sm:flex" />
        <CarouselNext className="mr-14 hidden sm:flex" />
      </Carousel>
    </div>
  );
}
