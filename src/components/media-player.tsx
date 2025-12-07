
'use client';

import React, { useEffect, useRef } from 'react';
import type { Content } from '@/lib/data';

interface MediaPlayerProps {
  content: Content;
}

const MediaPlayer: React.FC<MediaPlayerProps> = ({ content }) => {
  const { id: contentId, contentUrl } = content;
  const audioRef = useRef<HTMLAudioElement>(null);
  const progressInterval = useRef<NodeJS.Timeout | null>(null);
  
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    // Carregar progresso salvo
    const savedProgress = localStorage.getItem(`progress_${contentId}`);
    if (savedProgress) {
        audio.currentTime = parseFloat(savedProgress);
    }
    
    // Tocar áudio
    audio.src = contentUrl;
    audio.play().catch(e => console.error("Erro ao tentar tocar áudio:", e));

    // Salvar progresso periodicamente
    const saveProgress = () => {
        if(audio.currentTime > 0 && !audio.ended) {
            localStorage.setItem(`progress_${contentId}`, audio.currentTime.toString());
        }
    }
    
    progressInterval.current = setInterval(saveProgress, 5000);

    // Limpar progresso ao terminar
    const handleEnd = () => {
        localStorage.removeItem(`progress_${contentId}`);
        if(progressInterval.current) {
            clearInterval(progressInterval.current);
        }
    }

    audio.addEventListener('ended', handleEnd);

    // Limpeza ao desmontar o componente
    return () => {
      if (progressInterval.current) {
        clearInterval(progressInterval.current);
      }
      if (audio) {
        audio.removeEventListener('ended', handleEnd);
      }
    };
  }, [contentId, contentUrl]);


  return (
      <div className="w-full max-w-2xl p-8 bg-card rounded-lg shadow-lg flex flex-col items-center gap-4">
        <h2 className="text-2xl font-bold text-primary-foreground">{content.title}</h2>
         <audio
            ref={audioRef}
            controls
            className="w-full"
        >
            <source src={contentUrl} type="audio/mpeg" />
            Seu navegador não suporta o elemento de áudio.
        </audio>
        <p className="text-muted-foreground">{content.description}</p>
      </div>
  )
};

export default MediaPlayer;
