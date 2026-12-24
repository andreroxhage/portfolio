'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { FILM, HERO, LINKS, MEDIA } from '../content';
import { useSetLight } from '../light/LightStage';
import styles from './Film.module.css';

/**
 * How much light the film gives from each second on: all of it, and the coral
 * of the Stop button. The plate around it follows (light/scenes/hero.ts).
 */
const GLOW: readonly (readonly [at: number, film: number, coral: number])[] = [
  [0, 1, 1],
  [9, 0.75, 0.8],
  [12, 0.6, 0],
  [13, 0.35, 0],
  [20, 0.55, 0],
  [24, 0.35, 0],
  [29, 0.75, 0],
  [33, 0.15, 0],
];

/** The film loads and starts by itself only for those who haven't asked for less */
const calm = () =>
  matchMedia('(prefers-reduced-motion: reduce)').matches ||
  matchMedia('(prefers-reduced-data: reduce)').matches ||
  Boolean(
    (navigator as Navigator & { connection?: { saveData?: boolean } })
      .connection?.saveData
  );

// The film plays once in the first screen, without sound, and rests on the
// picture it began with. The picture is there from the start and the file loads
// after the page, so nothing waits for it.
export function Film({ className }: { className: string }) {
  const frame = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const picture = useRef<HTMLImageElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  /** The visitor has pressed something, so it no longer starts by itself */
  const chosen = useRef(false);
  /** It should play whenever it can be seen */
  const [on, setOn] = useState(false);
  const [seen, setSeen] = useState(false);
  /** The film shows, not the picture */
  const [shown, setShown] = useState(false);
  const [sound, setSound] = useState(false);
  const [line, setLine] = useState('');
  /** The picture has not arrived, so there is nothing to give light yet */
  const [waiting, setWaiting] = useState(false);
  const [broken, setBroken] = useState(false);
  /** A film that fails says so only to those who asked for it */
  const [asked, setAsked] = useState(false);
  const [full, setFull] = useState(false);
  /** Full screen was used, so its film stays: closing can fade, and it goes on from there */
  const [opened, setOpened] = useState(false);
  const [failed, setFailed] = useState(false);
  const setLight = useSetLight();

  const glow = useCallback(
    (time: number) => {
      const [, film, coral] = GLOW.findLast(([at]) => time >= at) ?? GLOW[0];
      setLight('film', film);
      setLight('coral', coral);
    },
    [setLight]
  );

  useEffect(() => {
    if (picture.current && !picture.current.complete) {
      setWaiting(true);
      setLight('film', 0);
      setLight('coral', 0);
    } else {
      glow(0);
    }
    const look = new IntersectionObserver(
      ([entry]) => setSeen(entry.intersectionRatio >= 0.25),
      { threshold: [0, 0.25] }
    );
    if (frame.current) {
      look.observe(frame.current);
    }
    let timer: ReturnType<typeof setTimeout>;
    const start = () => {
      timer = setTimeout(() => {
        if (!chosen.current) {
          setOn(true);
        }
      }, 600);
    };
    if (!calm()) {
      if (document.readyState === 'complete') {
        start();
      } else {
        window.addEventListener('load', start, { once: true });
      }
    }
    return () => {
      look.disconnect();
      clearTimeout(timer);
      window.removeEventListener('load', start);
    };
  }, [glow, setLight]);

  const playing = on && seen && !full;
  useEffect(() => {
    const film = video.current;
    if (!film) {
      return;
    }
    if (!playing) {
      film.pause();
      return;
    }
    if (!film.src || film.error) {
      const small = matchMedia('(max-width: 767px)').matches;
      film.src = `${MEDIA}/${small ? 'film-phone' : 'film'}.mp4#t=${FILM.from}`;
    } else if (film.ended) {
      film.currentTime = FILM.from;
    }
    film.play().catch((error: DOMException) => {
      // Stopped again before it began is fine. Not allowed, or no file, is not.
      if (error.name !== 'AbortError') {
        setOn(false);
        setBroken(true);
      }
    });
  }, [playing]);

  // React leaves `muted` out of the markup, so it is set here
  useEffect(() => {
    if (video.current) {
      video.current.muted = !sound;
    }
  }, [sound]);

  const press = () => {
    chosen.current = true;
    setAsked(true);
    setBroken(false);
  };

  const open = () => {
    chosen.current = true;
    setFailed(false);
    flushSync(() => {
      setOpened(true);
      setFull(true);
    });
    dialog.current?.showModal();
    // Inside the click: iOS plays nothing with sound otherwise. With the focus on
    // the film, Space pauses it.
    const film = dialog.current?.querySelector('video');
    film?.focus();
    film?.play().catch(() => {});
  };

  return (
    <div className={className}>
      <div
        ref={frame}
        className={styles.picture}
        data-light="machine"
        data-shown={shown}
        data-waiting={waiting}
      >
        <video
          ref={video}
          aria-label={FILM.label}
          aria-hidden={!shown}
          muted
          playsInline
          disablePictureInPicture
          preload="none"
          onPlaying={() => {
            setShown(true);
            setWaiting(false);
            setBroken(false);
          }}
          onTimeUpdate={event => {
            const film = event.currentTarget;
            if (!film.ended) {
              glow(film.currentTime);
            }
          }}
          onPause={() => {
            // Stopped from outside the page, such as a media key
            if (playing && !document.hidden && !video.current?.ended) {
              setOn(false);
            }
          }}
          onEnded={() => {
            setOn(false);
            setShown(false);
            glow(0);
          }}
          onError={() => {
            setBroken(true);
            setOn(false);
            setShown(false);
            glow(0);
          }}
        >
          <track
            kind="captions"
            srcLang="en"
            label="English"
            src={`${MEDIA}/film.vtt`}
            ref={element => {
              if (element && element.track.mode !== 'hidden') {
                element.track.mode = 'hidden';
                element.track.oncuechange = () => {
                  const cue = element.track.activeCues?.[0];
                  setLine(cue ? (cue as VTTCue).text : '');
                };
              }
            }}
          />
        </video>
        <Image
          ref={picture}
          src={`${MEDIA}/film-start.webp`}
          alt={shown ? '' : HERO.machine}
          width={1920}
          height={1080}
          sizes="(max-width: 999px) 100vw, 59vw"
          priority
          onLoad={() => {
            setWaiting(false);
            glow(video.current?.currentTime ?? 0);
          }}
          onError={() => {
            setWaiting(false);
            glow(video.current?.currentTime ?? 0);
          }}
        />
      </div>
      <div className={styles.controls}>
        <button
          type="button"
          aria-label={on ? FILM.pause : FILM.play}
          onClick={() => {
            press();
            setOn(!on);
          }}
        >
          <svg aria-hidden viewBox="0 0 20 20" data-on={!on}>
            <path className={styles.solid} d="M6.5 4v12l9.5-6z" />
          </svg>
          <svg aria-hidden viewBox="0 0 20 20" data-on={on}>
            <path d="M7 5.4v9.2M13 5.4v9.2" style={{ strokeWidth: 3 }} />
          </svg>
        </button>
        <button
          type="button"
          aria-label={
            sound ? FILM.soundOff : on ? FILM.soundOn : FILM.playSound
          }
          onClick={() => {
            press();
            setSound(!sound);
            // Sound on a film at rest means: play it
            if (!sound) {
              setOn(true);
            }
          }}
        >
          <svg aria-hidden viewBox="0 0 20 20" data-on={!sound}>
            <path d="M3 7.8v4.4h2.8L9.5 15.5v-11L5.8 7.8zM13 8l4 4M17 8l-4 4" />
          </svg>
          <svg aria-hidden viewBox="0 0 20 20" data-on={sound}>
            <path d="M3 7.8v4.4h2.8L9.5 15.5v-11L5.8 7.8zM12.5 7.5a3.5 3.5 0 0 1 0 5M14.8 5.2a6.8 6.8 0 0 1 0 9.6" />
          </svg>
        </button>
        <button type="button" aria-label={FILM.full} onClick={open}>
          <svg aria-hidden viewBox="0 0 20 20" data-on>
            <path d="M12 3.5h4.5V8M16.5 3.5l-5 5M8 16.5H3.5V12M3.5 16.5l5-5" />
          </svg>
        </button>
        <p>{sound && playing && line}</p>
        <p role="status">{broken && asked ? FILM.failed : null}</p>
      </div>
      <dialog
        ref={dialog}
        className={styles.full}
        aria-label={FILM.label}
        onClose={event => {
          const film = event.currentTarget.querySelector('video');
          // Paused or seen to the end: the small one does not start again behind
          if (film?.paused) {
            setOn(false);
          }
          film?.pause();
          setFull(false);
        }}
      >
        {opened && !failed && (
          <video
            src={`${MEDIA}/film.mp4`}
            controls
            playsInline
            onError={event => {
              // The film goes away, and the focus was on it
              event.currentTarget
                .closest('dialog')
                ?.querySelector('button')
                ?.focus();
              setFailed(true);
            }}
          >
            <track
              kind="captions"
              srcLang="en"
              label="English"
              src={`${MEDIA}/film.vtt`}
              default
            />
          </video>
        )}
        {/* Always there, so a screen reader hears what changes in it */}
        <div role="status" className={failed ? undefined : 'sr-only'}>
          {failed && (
            <>
              {FILM.failed}{' '}
              <a className="tl-text-link" href={LINKS.story}>
                {FILM.elsewhere}
              </a>
            </>
          )}
        </div>
        <button
          type="button"
          className="tl-button tl-button-dark"
          onClick={() => dialog.current?.close()}
        >
          {FILM.close}
        </button>
      </dialog>
    </div>
  );
}
