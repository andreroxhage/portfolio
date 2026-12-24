import type { CSSProperties } from 'react';
import { DEMO } from '../content';
import { Copy, Part } from '../parts/Part';
import { TICKS } from './ticks';
import styles from './NameThemOnce.module.css';

function Speaker({ voice, talks }: { voice: 1 | 2; talks: number }) {
  const { who } = DEMO.turns[voice - 1];
  return (
    <div className={styles.speaker} data-voice={voice}>
      <div className={styles.row}>
        <span className={styles.field}>
          <span className="sr-only">{who}</span>
          <span className={styles.before} aria-hidden>
            Speaker {voice}
          </span>
          <span
            className={styles.typed}
            style={{ '--letters': who.length } as CSSProperties}
            aria-hidden
          >
            {[...who].map((letter, i) => (
              <i key={i} style={{ '--i': i } as CSSProperties}>
                {letter}
              </i>
            ))}
          </span>
        </span>
        <span className={`tl-raised ${styles.play}`} aria-hidden>
          <svg viewBox="0 0 16 16">
            <path d="M4.5 2.6v10.8c0 .4.4.6.7.4l8.3-5.4c.3-.2.3-.6 0-.8L5.2 2.2c-.3-.2-.7 0-.7.4z" />
          </svg>
        </span>
      </div>
      <div className={styles.row}>
        <span className={styles.ticks} data-light={`ticks${voice}`} aria-hidden>
          {[...TICKS].map((t, i) => (
            <i
              key={i}
              style={{ '--i': i } as CSSProperties}
              data-on={(t === '1') === (voice === 1) || undefined}
            />
          ))}
        </span>
        <span className="tl-quiet">Talks {talks} %</span>
      </div>
    </div>
  );
}

export function NameThemOnce() {
  return (
    <section
      className={`tl-section ${styles.section}`}
      data-side="left"
      data-scene="named"
    >
      <Copy of="named" />
      <Part light="named" className={styles.partNamed}>
        <p className={styles.partTitle}>
          Speakers <span className="tl-quiet">2</span>
        </p>
        <Speaker voice={1} talks={32} />
        <Speaker voice={2} talks={68} />
      </Part>
    </section>
  );
}
