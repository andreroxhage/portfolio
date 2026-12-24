'use client';

import { useEffect, useRef, useState } from 'react';
import { CHOICES, DEMO } from '../content';
import { useSetLight } from '../light/LightStage';
import { Copy, Icon, Part } from '../parts/Part';
import styles from './AiApps.module.css';

export function AiApps() {
  const [reads, setReads] = useState(1);
  const setLight = useSetLight();
  const choice = useRef<HTMLFieldSetElement>(null);
  // The browser may hold another choice, made before the scripts arrived
  useEffect(() => {
    const radios = choice.current?.querySelectorAll('input');
    const made = [...(radios ?? [])].findIndex(radio => radio.checked);
    if (made >= 0) {
      setReads(made);
    }
  }, []);
  useEffect(() => setLight('reads', reads), [reads, setLight]);

  return (
    <section
      className={`tl-section ${styles.section}`}
      data-side="left"
      data-scene="ai"
    >
      <Copy of="ai" />
      <Part light="ai">
        <fieldset ref={choice}>
          <legend className="tl-quiet tl-strong">What AI apps can read</legend>
          <p className={`tl-line ${styles.choiceProject}`}>
            <Icon name="folder" />
            {DEMO.project}
          </p>
          <div className={styles.joined}>
            {CHOICES.map((label, i) => (
              <label key={label}>
                <input
                  type="radio"
                  name="ai-reads"
                  value={label}
                  checked={reads === i}
                  onChange={() => setReads(i)}
                />
                <span className="tl-raised" data-label={label}>
                  {label}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      </Part>
    </section>
  );
}
