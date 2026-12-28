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
  IconMaximize,
  IconMinimize,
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
  'flex size-11 items-center justify-center rounded-full bg-surface-dark/60 text-surface-dark-foreground backdrop-blur-md transition-colors hover:bg-surface-dark/80',
  focusRing
);

// How long the controls stay after the pointer stops, and after a tap on a
// touch screen.
const POINTER_REVEAL_MS = 2000;
const TOUCH_REVEAL_MS = 3000;

// iPhone Safari cannot show an element in full screen, only a video, in its own
// player.
type IPhoneVideo = HTMLVideoElement & {
  webkitSupportsFullscreen?: boolean;
  webkitEnterFullscreen?: () => void;
};

// The film at the top of a project page: a seamless loop. It autoplays
// muted (browsers allow nothing else) and the sound button unmutes it without
// a restart. A film with no sound track passes `sound={false}` and gets no
// sound button.
// Pause is there because it moves for longer than 5 s (WCAG 2.2.2). With
// reduced motion it does not autoplay: the poster shows until Play.
// The controls sit along the bottom, full screen in the right corner and the
// rest in the left, and never dim the film. They show
// while the pointer moves over it, on keyboard focus, on a tap (touch screens)
// and whenever the film is stopped, but not while it loads: a visitor who
// arrives from a link sees the film first.
// A click on the film itself also pauses or plays it.
export function FilmPlayer({
  videoIdentifier,
  poster,
  alt,
  sound = true,
  className,
}: {
  /** Row in project_videos, streamed from R2 via /api/videos */
  videoIdentifier: string;
  poster: string;
  alt: string;
  sound?: boolean;
  className?: string;
}) {
  const figureRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const reducedMotion = useReducedMotion();
  const { video_url: fetchedSrc } = useVideo(videoIdentifier);
  // useReducedMotion reads the real value in an effect. Wait for this first
  // effect too, so a reduced-motion visitor never starts the film's download.
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const src = ready ? fetchedSrc : '';
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(false);
  // Paused, or the browser refused to autoplay it. Not the same as !playing,
  // which is also true while the film loads.
  const [stopped, setStopped] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [focused, setFocused] = useState(false);
  const [canFullscreen, setCanFullscreen] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const controlsRef = useRef<HTMLDivElement>(null);
  const revealTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const lastPointer = useRef('mouse');
  const shown = stopped || (reducedMotion && !playing) || revealed || focused;

  useEffect(() => () => clearTimeout(revealTimer.current), []);

  useEffect(() => {
    // Esc also leaves full screen, so follow the document, not the button.
    const onChange = () =>
      setFullscreen(
        !!figureRef.current && document.fullscreenElement === figureRef.current
      );
    if (document.fullscreenEnabled) {
      setCanFullscreen(true);
    }
    document.addEventListener('fullscreenchange', onChange);
    return () => document.removeEventListener('fullscreenchange', onChange);
  }, []);

  const reveal = (ms: number) => {
    setRevealed(true);
    clearTimeout(revealTimer.current);
    revealTimer.current = setTimeout(() => {
      // They stay while the mouse rests on one of them. A touch screen keeps
      // :hover after a tap, so it does not count there.
      const resting =
        lastPointer.current === 'mouse' &&
        controlsRef.current?.matches(':hover');
      if (!resting) {
        setRevealed(false);
      }
    }, ms);
  };

  const onPointerMove = (event: PointerEvent) => {
    if (event.pointerType === 'mouse') {
      lastPointer.current = 'mouse';
      reveal(POINTER_REVEAL_MS);
    }
  };

  const onPointerLeave = (event: PointerEvent) => {
    if (event.pointerType === 'mouse') {
      clearTimeout(revealTimer.current);
      setRevealed(false);
    }
  };

  const onPointerDown = (event: PointerEvent) => {
    lastPointer.current = event.pointerType;
    setFocused(false);
    if (event.pointerType === 'mouse') {
      reveal(POINTER_REVEAL_MS);
    }
  };

  const play = (video: HTMLVideoElement) => {
    video.play().catch((error: DOMException) => {
      // A new source also rejects (AbortError), but the film still starts.
      if (error.name === 'NotAllowedError') {
        setStopped(true);
      }
    });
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
      play(video);
    }
  }, [reducedMotion, src]);

  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) {
      return;
    }
    video.muted = !video.muted;
    if (!video.muted && video.paused) {
      play(video);
    }
  };

  const toggleFullscreen = () => {
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else if (document.fullscreenEnabled) {
      figureRef.current?.requestFullscreen().catch(() => {});
    } else {
      (videoRef.current as IPhoneVideo | null)?.webkitEnterFullscreen?.();
    }
  };

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) {
      return;
    }
    if (video.paused) {
      play(video);
    } else {
      video.pause();
    }
  };

  // A click anywhere on the film pauses or plays it. The buttons handle
  // their own clicks. On a touch screen every tap keeps the controls on for a
  // while, and the first tap only shows them: hidden buttons take no clicks.
  const onFigureClick = (event: MouseEvent) => {
    if (lastPointer.current !== 'mouse') {
      reveal(TOUCH_REVEAL_MS);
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
      ref={figureRef}
      aria-label={alt}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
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
        className,
        fullscreen && 'aspect-auto rounded-none border-0',
        fullscreen && !shown && 'cursor-none'
      )}
    >
      <Image
        src={poster}
        alt=""
        fill
        priority
        sizes="(max-width: 1440px) 100vw, 1440px"
        className={fullscreen ? 'object-contain' : 'object-cover'}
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
          onPlay={() => {
            setPlaying(true);
            setStopped(false);
          }}
          onPause={() => {
            setPlaying(false);
            setStopped(true);
          }}
          onVolumeChange={e => setMuted(e.currentTarget.muted)}
          onLoadedMetadata={e => {
            // The iPhone answers this only once it knows the film.
            if ((e.currentTarget as IPhoneVideo).webkitSupportsFullscreen) {
              setCanFullscreen(true);
            }
          }}
          className={cn(
            'absolute inset-0 size-full',
            fullscreen ? 'object-contain' : 'object-cover'
          )}
        />
      )}
      <div
        ref={controlsRef}
        className={cn(
          // Only the buttons take the pointer: the row between them is film.
          'pointer-events-none absolute inset-x-3 bottom-3 flex items-center gap-2 md:inset-x-4 md:bottom-4',
          !reducedMotion && 'transition-opacity duration-300',
          shown ? 'opacity-100 *:pointer-events-auto' : 'opacity-0'
        )}
      >
        <button
          type="button"
          onClick={togglePlay}
          disabled={!src}
          aria-label={playing ? 'Pause film' : 'Play film'}
          className={control}
        >
          {playing ? (
            <IconPlayerPause aria-hidden className="size-5" />
          ) : (
            <IconPlayerPlay aria-hidden className="ml-0.5 size-5" />
          )}
        </button>
        {sound && (
          <button
            type="button"
            onClick={toggleSound}
            disabled={!src}
            aria-label="Sound"
            aria-pressed={!muted}
            className={control}
          >
            {muted ? (
              <IconVolumeOff aria-hidden className="size-5" />
            ) : (
              <IconVolume aria-hidden className="size-5" />
            )}
          </button>
        )}
        {canFullscreen && (
          <button
            type="button"
            onClick={toggleFullscreen}
            disabled={!src}
            aria-label={fullscreen ? 'Exit full screen' : 'Full screen'}
            className={cn(control, 'ml-auto')}
          >
            {fullscreen ? (
              <IconMinimize aria-hidden className="size-5" />
            ) : (
              <IconMaximize aria-hidden className="size-5" />
            )}
          </button>
        )}
      </div>
    </figure>
  );
}
