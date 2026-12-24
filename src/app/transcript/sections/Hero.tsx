import Image from 'next/image';
import { HERO, LINKS, MEDIA } from '../content';
import { Download } from '../parts/Download';
import { Film } from '../parts/Film';
import styles from './Hero.module.css';

export function Hero() {
  return (
    <section className={styles.hero} data-scene="hero">
      <header className={styles.bar}>
        <a href="#top" className={styles.brand}>
          <Image src={`${MEDIA}/icon.webp`} alt="" width={34} height={34} />
          Transcript
        </a>
        <a href={LINKS.repo}>GitHub</a>
      </header>
      <div className={styles.lead}>
        <h1>{HERO.title}</h1>
        <p>{HERO.text}</p>
        <Download />
      </div>
      <Film className={styles.film} />
    </section>
  );
}
