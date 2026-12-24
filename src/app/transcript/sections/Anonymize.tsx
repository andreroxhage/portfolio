import { DEMO } from '../content';
import { Copy, Icon, Part } from '../parts/Part';
import styles from './Anonymize.module.css';

/**
 * A name and its label share one place, as wide as the longest. Keep names at
 * the end of a line of text: then the shorter one leaves no gap.
 */
function Name({
  is,
  label,
  voice,
}: {
  is: string;
  label: string;
  voice?: 1 | 2;
}) {
  return (
    <span className={styles.slot} data-voice={voice} data-mark>
      <span className={styles.name}>{is}</span>
      <span className={styles.label}>{label}</span>
    </span>
  );
}

function Page() {
  return (
    <>
      <p className={styles.docTitle}>
        Release plan for <Name is="Fennmark" label="Company A" />
      </p>
      <p className={styles.docBar}>
        <span className="tl-line tl-quiet">
          <Icon name="redacted" />
          Anonymized
        </span>
        <span className={styles.link}>Show Original</span>
      </p>
      <p className="tl-quiet tl-strong">Action Items</p>
      <ul className={styles.bullets}>
        <li>
          Get the crash logs from{' '}
          <Name is="Marcus." label="Person B." voice={2} />
        </li>
        <li>
          By Thursday, send the test build to{' '}
          <Name is="Lena." label="Person A." voice={1} />
        </li>
      </ul>
    </>
  );
}

// The light reads the page from the top. Above it the names are labels, below it
// they are still names. Each layer is the whole page and shows its own part of
// it, so the line breaks always agree.
export function Anonymize() {
  return (
    <section
      className={`tl-section ${styles.section}`}
      data-side="right"
      data-scene="anonymize"
    >
      <div className={styles.lines} data-light="lines" aria-hidden />
      <Copy of="anonymize" />
      <Part light="anon" className={styles.sheet}>
        <p className="sr-only select-none">{DEMO.anonymized}</p>
        <div className={styles.beam} aria-hidden />
        <div className={styles.copy}>
          <Page />
        </div>
        <div className={styles.original} aria-hidden>
          <Page />
        </div>
        <div className={styles.savedBar} aria-hidden>
          <Page />
        </div>
      </Part>
    </section>
  );
}
