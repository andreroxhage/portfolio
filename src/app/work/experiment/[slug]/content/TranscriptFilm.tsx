'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { useVideo } from '@/app/hooks/useVideo';
import { useReducedMotion } from '@/app/hooks/useReducedMotion';
import { cn } from '@/lib/utils';

const focusRing =
  'outline-none focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring';
const control = cn(
  'flex size-11 items-center justify-center rounded-full bg-surface-dark/60 text-surface-dark-foreground backdrop-blur-md transition-colors hover:bg-surface-dark/80',
  focusRing
);

// The launch film: a seamless loop with sound. It autoplays muted (browsers
// allow nothing else) and the sound button unmutes it without a restart.
// Pause is there because it moves for longer than 5 s (WCAG 2.2.2). With
// reduced motion it does not autoplay: the poster shows until Play.
export function TranscriptFilm({
  videoIdentifier,
  poster,
  alt,
}: {
  /** Row in project_videos, streamed from R2 via /api/videos */
  videoIdentifier: string;
  poster: string;
  alt: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const reducedMotion = useReducedMotion();
  const { video_url: src } = useVideo(videoIdentifier);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(false);

  // useReducedMotion reads the real value in an effect, so start or stop
  // playback here rather than with the autoPlay attribute.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) {
      return;
    }
    if (reducedMotion) {
      video.pause();
    } else {
      video.play().catch(() => {});
    }
  }, [reducedMotion, src]);

  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) {
      return;
    }
    video.muted = !video.muted;
    setMuted(video.muted);
    if (!video.muted && video.paused) {
      video.play().catch(() => {});
    }
  };

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) {
      return;
    }
    if (video.paused) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  };

  return (
    <figure
      aria-label={alt}
      className="relative w-full overflow-hidden rounded-[20px] corner-squircle surface-lock-dark border border-foreground/10 bg-surface-dark aspect-video"
    >
      <Image
        src={poster}
        alt=""
        fill
        priority
        sizes="(max-width: 1440px) 100vw, 1440px"
        className="object-cover"
      />
      {src && (
        <video
          ref={videoRef}
          src={src}
          muted
          loop
          playsInline
          preload={reducedMotion ? 'none' : 'auto'}
          poster={poster}
          aria-hidden
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          className="absolute inset-0 size-full object-cover"
        />
      )}
      <div className="absolute bottom-4 right-4 flex gap-2">
        <button
          type="button"
          onClick={togglePlay}
          disabled={!src}
          aria-label={playing ? 'Pause film' : 'Play film'}
          className={control}
        >
          {playing ? <Pause size={18} /> : <Play size={18} />}
        </button>
        <button
          type="button"
          onClick={toggleSound}
          disabled={!src}
          aria-label="Sound"
          aria-pressed={!muted}
          className={control}
        >
          {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
        </button>
      </div>
    </figure>
  );
}
