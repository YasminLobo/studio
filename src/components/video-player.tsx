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

const VideoPlayer: React.FC<VideoPlayerProps> = ({ src, contentId }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const progressInterval = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const savedProgress = localStorage.getItem(`progress_${contentId}`);
    if (savedProgress) {
        video.currentTime = parseFloat(savedProgress);
    }

    if (window.Hls.isSupported()) {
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
  }, [src, contentId]);

  return (
    <video
      ref={videoRef}
      controls
      className="w-full h-full"
    />
  );
};

export default VideoPlayer;
