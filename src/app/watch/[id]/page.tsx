import { notFound, redirect } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { getContentById } from '@/lib/data';
import VideoPlayer from '@/components/video-player';
import { Button } from '@/components/ui/button';

export default function WatchPage({ params }: { params: { id: string } }) {
  const content = getContentById(params.id);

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
      <VideoPlayer src={content.videoUrl} contentId={content.id} />
    </div>
  );
}
