'use client';

import { DOWNLOAD, LINKS, QUESTIONS } from '../content';
import styles from './Questions.module.css';

/** The list slides up when an answer above closes. This stops the question that was
    pressed at the top of the screen, until the list stands still or the reader
    moves the page. */
function keepInView(question: HTMLElement) {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const end = performance.now() + (still ? 0 : 340);
  const hands = new AbortController();
  for (const move of ['wheel', 'touchmove', 'keydown']) {
    window.addEventListener(move, () => hands.abort(), {
      passive: true,
      signal: hands.signal,
    });
  }
  const step = () => {
    if (hands.signal.aborted) {
      return;
    }
    const over = question.getBoundingClientRect().top - 24;
    if (over < 0) {
      window.scrollBy({ top: over, behavior: 'instant' });
    }
    if (performance.now() < end) {
      requestAnimationFrame(step);
    } else {
      hands.abort();
    }
  };
  requestAnimationFrame(step);
}

export function Questions() {
  return (
    <section
      className={styles.questions}
      data-scene="questions"
      data-light="questions"
    >
      <h2>Questions</h2>
      <div data-dim>
        {QUESTIONS.map(({ q, a, install }, i) => (
          // One name: opening a question closes the one that was open
          <details key={q} name="questions" open={i === 0}>
            <summary
              onClick={({ currentTarget }) => {
                // Closing one moves nothing above it
                if (!currentTarget.closest('details')?.open) {
                  keepInView(currentTarget);
                }
              }}
            >
              {q}
              <svg aria-hidden viewBox="0 0 18 18">
                <path d="M9 3v12M3 9h12" />
              </svg>
            </summary>
            <p>
              {a}
              {install && (
                <>
                  {' '}
                  <a className="tl-text-link" href={LINKS.install}>
                    {DOWNLOAD.install}
                  </a>
                </>
              )}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
