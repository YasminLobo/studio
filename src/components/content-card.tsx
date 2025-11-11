import Image from 'next/image';
import Link from 'next/link';
import type { Content } from '@/lib/data';
import { getImageById } from '@/lib/data';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { PlayCircle } from 'lucide-react';

interface ContentCardProps {
  content: Content;
  className?: string;
}

export function ContentCard({ content, className }: ContentCardProps) {
  const { imageUrl, imageHint } = getImageById(content.coverId);

  return (
    <Link href={`/title/${content.id}`} className="block group">
      <Card className={cn("overflow-hidden border-0 bg-card transition-transform duration-300 ease-in-out group-hover:scale-105", className)}>
        <CardContent className="p-0 relative">
          <Image
            src={imageUrl}
            alt={`Capa de ${content.title}`}
            width={800}
            height={450}
            className="aspect-video object-cover w-full h-full"
            data-ai-hint={imageHint}
          />
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/50 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
             <PlayCircle className="w-12 h-12 text-white/80" />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
