"use client";

import React, { useEffect, useRef } from 'react';

// Make HLS available on the window object
declare global {
  interface Window {
    Hls: any;
  }
}

interface VideoPlayerProps {
  src: string;
  contentId: string;
}

const getYouTubeVideoId = (url: string): string | null => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
};


const VideoPlayer: React.FC<VideoPlayerProps> = ({ src, contentId }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const progressInterval = useRef<NodeJS.Timeout | null>(null);
  const isYouTube = src.includes('youtube.com') || src.includes('youtu.be');
  const youTubeVideoId = isYouTube ? getYouTubeVideoId(src) : null;

  useEffect(() => {
    const video = videoRef.current;
    if (!video || isYouTube) return; // Don't run this for YouTube videos

    const savedProgress = localStorage.getItem(`progress_${contentId}`);
    if (savedProgress) {
        video.currentTime = parseFloat(savedProgress);
    }

    if (window.Hls && window.Hls.isSupported()) {
      const hls = new window.Hls();
      hls.loadSource(src);
      hls.attachMedia(video);
      hls.on(window.Hls.Events.MANIFEST_PARSED, () => {
        video.play();
      });
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = src;
      video.addEventListener('loadedmetadata', () => {
        video.play();
      });
    }

    const saveProgress = () => {
        if(video.currentTime > 0 && !video.ended) {
            localStorage.setItem(`progress_${contentId}`, video.currentTime.toString());
        }
    }
    
    progressInterval.current = setInterval(saveProgress, 5000);

    const handleEnd = () => {
        localStorage.removeItem(`progress_${contentId}`);
        if(progressInterval.current) {
            clearInterval(progressInterval.current);
        }
    }

    video.addEventListener('ended', handleEnd);

    return () => {
      if (progressInterval.current) {
        clearInterval(progressInterval.current);
      }
      video.removeEventListener('ended', handleEnd);
      // Clean up HLS instance if necessary
    };
  }, [src, contentId, isYouTube]);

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

  return (
    <video
      ref={videoRef}
      controls
      className="w-full h-full"
    />
  );
};

export default VideoPlayer;
