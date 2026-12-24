'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  type ReactNode,
} from 'react';

type SetLight = (name: string, value: number) => void;
const LightContext = createContext<SetLight>(() => {});

/** For a section whose control changes the light. Scenes read it as state[name]. */
export const useSetLight = () => useContext(LightContext);

// The page's root and the light behind it. The light loads after the text, and
// draws only while something changes.
export function LightStage({ children }: { children: ReactNode }) {
  const host = useRef<HTMLDivElement>(null);
  const state = useRef<Record<string, number>>({});
  const wake = useRef<(() => void) | null>(null);

  const setLight = useCallback<SetLight>((name, value) => {
    if (state.current[name] === value) {
      return;
    }
    state.current[name] = value;
    wake.current?.();
  }, []);

  useEffect(() => {
    let stop: (() => void) | undefined;
    let gone = false;
    let retry: ReturnType<typeof setTimeout>;
    const load = (failed: () => void) =>
      import('./stage').then(({ startStage }) => {
        if (!gone && host.current) {
          const stage = startStage(host.current, state.current);
          stop = stage.stop;
          wake.current = stage.wake;
        }
      }, failed);
    // Sections whose boxes only hold light close them on data-off
    const giveUp = () => {
      if (host.current) {
        host.current.dataset.off = 'true';
      }
    };
    load(() => {
      if (!gone) {
        retry = setTimeout(() => load(giveUp), 2000);
      }
    });
    return () => {
      gone = true;
      clearTimeout(retry);
      wake.current = null;
      stop?.();
    };
  }, []);

  return (
    <div className="tl">
      <div ref={host} className="tl-light" aria-hidden />
      <LightContext value={setLight}>{children}</LightContext>
    </div>
  );
}
