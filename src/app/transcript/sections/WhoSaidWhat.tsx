import type { CSSProperties } from 'react';
import { DEMO } from '../content';
import { Copy, Part } from '../parts/Part';
import styles from './WhoSaidWhat.module.css';

export function WhoSaidWhat() {
  return (
    <section
      className={`tl-section ${styles.section}`}
      data-side="right"
      data-scene="who"
    >
      <Copy of="who" />
      <Part light="who">
        <dl className={styles.turns}>
          {DEMO.turns.map(({ voice, who, time, text }) => (
            <div key={time}>
              <dt data-voice={voice}>
                {who}
                <span>{time}</span>
              </dt>
              <dd>
                {text.split(' ').map((word, i) => (
                  <span key={i} style={{ '--i': i } as CSSProperties}>
                    {word}{' '}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </Part>
    </section>
  );
}
