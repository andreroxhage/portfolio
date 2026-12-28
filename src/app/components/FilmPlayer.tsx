'use client';

import { useEffect, useRef, useState } from 'react';
import type {
  FocusEvent,
  KeyboardEvent,
  MouseEvent,
  PointerEvent,
} from 'react';
import Image from 'next/image';
import {
  IconPlayerPause,
  IconPlayerPlay,
  IconVolume,
  IconVolumeOff,
} from '@tabler/icons-react';
import { useVideo } from '@/app/hooks/useVideo';
import { useReducedMotion } from '@/app/hooks/useReducedMotion';
import { cn } from '@/lib/utils';

const focusRing =
  'outline-none focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring';
const control = cn(
  'flex items-center justify-center rounded-full bg-surface-dark/60 text-surface-dark-foreground backdrop-blur-md transition-colors hover:bg-surface-dark/80',
  focusRing
);

// How long the controls stay after a tap on a touch screen.
const TOUCH_REVEAL_MS = 3000;

// A film has exactly one source.
type FilmSource =
  | {
      /** Row in project_videos, streamed from R2 via /api/videos */
      videoIdentifier: string;
      videoSrc?: never;
    }
  | {
      /** Path of a film in public/ */
      videoSrc: string;
      videoIdentifier?: never;
    };

// The film at the top of an experiment page: a seamless loop. It autoplays
// muted (browsers allow nothing else) and the sound button unmutes it without
// a restart. A film with no sound track passes `sound={false}` and gets no
// sound button.
// Pause is there because it moves for longer than 5 s (WCAG 2.2.2). With
// reduced motion it does not autoplay: the poster shows until Play.
// The controls sit in the middle and show, over a dimmed film, on hover, on
// keyboard focus, on a tap (touch screens) and whenever the film is paused.
// A click on the film itself also pauses or plays it.
export function FilmPlayer({
  videoIdentifier,
  videoSrc,
  poster,
  alt,
  sound = true,
  className,
}: FilmSource & {
  poster: string;
  alt: string;
  sound?: boolean;
  className?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const reducedMotion = useReducedMotion();
  const { video_url: fetchedSrc } = useVideo(videoIdentifier ?? '');
  // useReducedMotion reads the real value in an effect. Wait for this first
  // effect too, so a reduced-motion visitor never starts the film's download.
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const src = ready ? (videoSrc ?? fetchedSrc) : '';
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [tapped, setTapped] = useState(false);
  const tapTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const lastPointer = useRef('mouse');
  const shown = !playing || hovered || focused || tapped;

  useEffect(() => () => clearTimeout(tapTimer.current), []);

  const onPointerDown = (event: PointerEvent) => {
    lastPointer.current = event.pointerType;
    setFocused(false);
  };

  // A click on a button focuses it too. Only keyboard focus keeps the controls
  // on, or they would stay after the pointer leaves.
  const onFocus = (event: FocusEvent) => {
    setFocused(event.target.matches(':focus-visible'));
  };

  // A key press after a click shows them again. A shortcut like Cmd+Tab does
  // not.
  const onKeyDown = (event: KeyboardEvent) => {
    if (!event.metaKey && !event.ctrlKey && !event.altKey) {
      setFocused(true);
    }
  };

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

  // A click anywhere on the film pauses or plays it. The buttons handle
  // their own clicks. On a touch screen every tap keeps the controls on for a
  // while, and the first tap only shows them: hidden buttons take no clicks.
  const onFigureClick = (event: MouseEvent) => {
    if (lastPointer.current !== 'mouse') {
      setTapped(true);
      clearTimeout(tapTimer.current);
      tapTimer.current = setTimeout(() => setTapped(false), TOUCH_REVEAL_MS);
      if (!shown) {
        return;
      }
    }
    if ((event.target as Element).closest('button')) {
      return;
    }
    togglePlay();
  };

  return (
    <figure
      aria-label={alt}
      onPointerEnter={e => e.pointerType === 'mouse' && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onPointerDown={onPointerDown}
      onClick={onFigureClick}
      onFocus={onFocus}
      onKeyDown={onKeyDown}
      onBlur={e => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setFocused(false);
        }
      }}
      className={cn(
        'relative w-full overflow-hidden rounded-[20px] corner-squircle surface-lock-dark border border-foreground/10 bg-surface-dark aspect-video',
        className
      )}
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
      <div
        aria-hidden
        className={cn(
          'pointer-events-none absolute inset-0 bg-surface-dark/50',
          !reducedMotion && 'transition-opacity duration-300',
          shown ? 'opacity-100' : 'opacity-0'
        )}
      />
      <div
        className={cn(
          'absolute inset-0 flex items-center justify-center gap-4',
          !reducedMotion && 'transition-opacity duration-300',
          shown ? 'opacity-100' : 'pointer-events-none opacity-0'
        )}
      >
        <button
          type="button"
          onClick={togglePlay}
          disabled={!src}
          aria-label={playing ? 'Pause film' : 'Play film'}
          className={cn(control, 'size-16 md:size-20')}
        >
          {playing ? (
            <IconPlayerPause aria-hidden className="size-7 md:size-8" />
          ) : (
            <IconPlayerPlay aria-hidden className="ml-1 size-7 md:size-8" />
          )}
        </button>
        {sound && (
          <button
            type="button"
            onClick={toggleSound}
            disabled={!src}
            aria-label="Sound"
            aria-pressed={!muted}
            className={cn(control, 'size-12 md:size-14')}
          >
            {muted ? (
              <IconVolumeOff aria-hidden className="size-5 md:size-6" />
            ) : (
              <IconVolume aria-hidden className="size-5 md:size-6" />
            )}
          </button>
        )}
      </div>
    </figure>
  );
}
