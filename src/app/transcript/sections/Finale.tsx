import { FINALE, FOOTER, LINKS } from '../content';
import { Download } from '../parts/Download';
import styles from './Finale.module.css';

export function Finale() {
  return (
    <section className={styles.get} data-scene="finale">
      <h2 data-dim>{FINALE.title}</h2>
      {/* The light draws the arrow here, and it lands on the button */}
      <div className={styles.arrow} data-light="arrow" aria-hidden />
      <div className={styles.download}>
        <Download light="download" />
      </div>
      <a className={styles.story} data-dim href={LINKS.story}>
        <strong>{FINALE.story}</strong>
        <span>{FINALE.storyText}</span>
      </a>
    </section>
  );
}

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div data-dim>
        <p>{FOOTER.made}</p>
        <p>{FOOTER.built}</p>
      </div>
      <nav aria-label="More" data-dim>
        <a href={LINKS.repo}>GitHub</a>
        <a href={LINKS.releases}>Release notes</a>
      </nav>
    </footer>
  );
}
