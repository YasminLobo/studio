
'use client';

import React, { useEffect, useRef } from 'react';
import type { Content } from '@/lib/data';

// Make HLS available on the window object
declare global {
  interface Window {
    Hls: any;
  }
}

interface MediaPlayerProps {
  content: Content;
}

const getYouTubeVideoId = (url: string): string | null => {
  try {
    const urlObj = new URL(url);
    if (urlObj.hostname === 'youtu.be') {
      return urlObj.pathname.slice(1);
    }
    if (urlObj.hostname.includes('youtube.com') && urlObj.pathname.includes('watch')) {
      return urlObj.searchParams.get('v');
    }
    if (urlObj.hostname.includes('youtube.com') && urlObj.pathname.includes('embed')) {
      return urlObj.pathname.split('/')[2];
    }
  } catch (e) {
    console.error('Invalid URL for YouTube video', e);
  }
  return null;
};

const MediaPlayer: React.FC<MediaPlayerProps> = ({ content }) => {
  const { id: contentId, contentUrl, contentType } = content;
  const mediaRef = useRef<HTMLVideoElement & HTMLAudioElement>(null);
  const progressInterval = useRef<NodeJS.Timeout | null>(null);
  
  const isYouTube = contentType === 'video' && (contentUrl.includes('youtube.com') || contentUrl.includes('youtu.be'));
  const youTubeVideoId = isYouTube ? getYouTubeVideoId(contentUrl) : null;
  const isHls = contentType === 'video' && contentUrl.endsWith('.m3u8');
  const isAudio = contentType === 'audio';

  useEffect(() => {
    const media = mediaRef.current;
    if (!media || isYouTube) return;

    const savedProgress = localStorage.getItem(`progress_${contentId}`);
    if (savedProgress) {
        media.currentTime = parseFloat(savedProgress);
    }

    if (isHls && window.Hls && window.Hls.isSupported()) {
      const hls = new window.Hls();
      hls.loadSource(contentUrl);
      hls.attachMedia(media);
      hls.on(window.Hls.Events.MANIFEST_PARSED, () => {
        media.play().catch(e => console.error("Erro ao tentar tocar mídia HLS:", e));
      });
    } else if (media.canPlayType('application/vnd.apple.mpegurl')) {
      media.src = contentUrl;
      media.addEventListener('loadedmetadata', () => {
        media.play().catch(e => console.error("Erro ao tentar tocar mídia HLS (nativo):", e));
      });
    } else if (isAudio) {
        media.src = contentUrl;
        media.play().catch(e => console.error("Erro ao tentar tocar áudio:", e));
    }

    const saveProgress = () => {
        if(media.currentTime > 0 && !media.ended) {
            localStorage.setItem(`progress_${contentId}`, media.currentTime.toString());
        }
    }
    
    progressInterval.current = setInterval(saveProgress, 5000);

    const handleEnd = () => {
        localStorage.removeItem(`progress_${contentId}`);
        if(progressInterval.current) {
            clearInterval(progressInterval.current);
        }
    }

    media.addEventListener('ended', handleEnd);

    return () => {
      if (progressInterval.current) {
        clearInterval(progressInterval.current);
      }
      if (media) {
        media.removeEventListener('ended', handleEnd);
      }
    };
  }, [contentId, contentUrl, isYouTube, isHls, isAudio]);

  if (isYouTube && youTubeVideoId) {
    return (
        <div className="w-full h-full aspect-video">
            <iframe
                src={`https://www.youtube.com/embed/${youTubeVideoId}?autoplay=1&rel=0&showinfo=0&controls=1`}
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
            ></iframe>
        </div>
    )
  }

  if (isAudio) {
      return (
          <div className="w-full max-w-lg p-4 bg-gray-800 rounded-lg">
             <audio
                ref={mediaRef}
                controls
                className="w-full"
            >
                <source src={contentUrl} type="audio/mpeg" />
                Seu navegador não suporta o elemento de áudio.
            </audio>
          </div>
      )
  }

  // Fallback to video for HLS or other direct video links
  return (
    <video
      ref={mediaRef}
      controls
      autoPlay
      className="w-full h-full"
    />
  );
};

export default MediaPlayer;
