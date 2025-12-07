'use client';

import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { getContentById } from '@/lib/data';
import MediaPlayer from '@/components/media-player';
import { Button } from '@/components/ui/button';
import { useEffect, useState } from 'react';
import type { Content } from '@/lib/data';

export default function WatchPage({ params }: { params: { id: string } }) {
  const [content, setContent] = useState<Content | null | undefined>(undefined);

  useEffect(() => {
    const loadContent = async () => {
      // A função getContentById pode precisar ser assíncrona se buscar dados
      // diretamente do Firestore no futuro.
      await Promise.resolve();
      const fetchedContent = getContentById(params.id);
      setContent(fetchedContent);
    };

    loadContent();
  }, [params.id]);


  if (content === undefined) {
    return (
      <div className="w-screen h-screen bg-black flex items-center justify-center text-white">
        Carregando...
      </div>
    );
  }

  if (!content) {
    notFound();
  }

  return (
    <div className="w-screen h-screen bg-black flex items-center justify-center relative">
      <Button asChild variant="ghost" className="absolute top-4 left-4 z-10 text-white hover:bg-white/20 hover:text-white">
        <Link href="/browse">
          <ArrowLeft className="mr-2 h-6 w-6" />
          Voltar
        </Link>
      </Button>
      <MediaPlayer content={content} />
    </div>
  );
}
