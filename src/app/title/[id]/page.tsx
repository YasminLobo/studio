'use client';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { getContentById } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Header } from '@/components/header';
import { Badge } from '@/components/ui/badge';
import { Play } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { Content } from '@/lib/data';

export default function TitlePage({ params }: { params: { id: string } }) {
  const [content, setContent] = useState<Content | null | undefined>(undefined);

  useEffect(() => {
    // A busca inicial de dados agora é mais segura
    const loadContent = async () => {
      // Mesmo que getContentById seja síncrono agora,
      // preparar para assincronicidade é uma boa prática.
      await Promise.resolve(); 
      const fetchedContent = getContentById(params.id);
      setContent(fetchedContent);
    };
    
    loadContent();
  }, [params.id]);

  if (content === undefined) {
    return <div>Carregando...</div>; // Estado inicial de carregamento
  }

  if (!content) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="relative h-[40vh] md:h-[50vh]">
        <Image
          src={content.coverImageUrl}
          alt={`Fundo de ${content.title}`}
          fill
          className="object-cover"
          data-ai-hint="custom video cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
      </div>

      <div className="container mx-auto px-4 md:px-6 -mt-32 md:-mt-48 relative z-10 pb-16">
        <div className="max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-headline font-bold text-white drop-shadow-lg">
            {content.title}
          </h1>
          <div className="flex items-center gap-4 mt-4">
            <Badge variant="outline" className="text-base">{content.ageRating}</Badge>
            <span className="text-muted-foreground">{content.year}</span>
            <span className="text-muted-foreground">{content.duration}</span>
          </div>
          <p className="mt-6 text-lg text-foreground/90">
            {content.description}
          </p>
          <Button asChild size="lg" className="mt-8 bg-primary hover:bg-primary/90 text-primary-foreground">
            <Link href={`/watch/${content.id}`}>
              <Play className="mr-2 h-6 w-6" />
              Assistir
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
