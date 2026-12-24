import { Copy } from '../parts/Part';
import styles from './OnYourMac.module.css';

export function OnYourMac() {
  return (
    <section
      className={`tl-section ${styles.section}`}
      data-side="left"
      data-scene="mac"
    >
      <Copy of="mac" />
      {/* The light draws a Mac with the transcripts on it as files: its screen in the
          inner box, the keyboard below. The picture is all there is: a part of the
          app on this screen would hide it. */}
      <div className={styles.mac} data-light="mac" aria-hidden>
        <div className={styles.screen} data-light="screen" />
      </div>
    </section>
  );
}
