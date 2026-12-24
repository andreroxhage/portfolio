'use client';

import { useEffect, useState } from 'react';
import { DOWNLOAD, LINKS } from '../content';
import { useSetLight } from '../light/LightStage';
import styles from './Download.module.css';

// The button, what the Mac needs, and after a click the one thing macOS will
// ask about. `light` names the button for a scene.
export function Download({ light }: { light?: string }) {
  const [started, setStarted] = useState(false);
  const [touch, setTouch] = useState(false);
  const setLight = useSetLight();

  // The arrow answers a click on the button under it: `got` runs from 0 to 1 once
  useEffect(() => {
    if (light) {
      setLight('got', started ? 1 : 0);
    }
  }, [light, setLight, started]);

  return (
    <>
      <div className="tl-actions">
        <a
          className="tl-button"
          href={LINKS.download}
          data-light={light}
          onClick={() => {
            setTouch(matchMedia('(hover: none) and (pointer: coarse)').matches);
            setStarted(true);
          }}
        >
          <svg aria-hidden viewBox="0 0 18 18">
            <path d="M9 2.5v8.5M5.5 7.8 9 11.3l3.5-3.5M3 15h12" />
          </svg>
          {DOWNLOAD.button}
        </a>
      </div>
      {/* Only the note under the arrow needs dark ground: beside the lit plate in
          the hero it would show as a black box */}
      <p
        className={`tl-small ${styles.note}`}
        role="status"
        data-dim={light ? true : undefined}
      >
        {!started ? (
          DOWNLOAD.needs
        ) : (
          <span className={styles.answer}>
            {touch ? (
              DOWNLOAD.touch
            ) : (
              <>
                {DOWNLOAD.started}{' '}
                <a href={LINKS.install}>{DOWNLOAD.install}</a>
              </>
            )}
          </span>
        )}
      </p>
    </>
  );
}
