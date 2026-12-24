'use client';

import { useEffect, useRef, useState } from 'react';
import { DEMO } from '../content';
import { useSetLight } from '../light/LightStage';
import { Copy, Icon, Part } from '../parts/Part';
import styles from './Projects.module.css';

const PROJECTS = [DEMO.project, DEMO.otherProject];

export function Projects() {
  const [open, setOpen] = useState(0);
  const setLight = useSetLight();
  const menu = useRef<HTMLFieldSetElement>(null);
  // A choice made before the scripts arrived holds
  useEffect(() => {
    const chosen = menu.current?.querySelector<HTMLInputElement>(':checked');
    if (chosen) {
      setOpen(PROJECTS.findIndex(name => name === chosen.value));
    }
  }, []);
  useEffect(() => setLight('project', open), [open, setLight]);

  return (
    <section className={`tl-section ${styles.projects}`} data-scene="projects">
      {/* The light draws a folder in each box. The menu below does the same as a
          click here, so this is only for the pointer. */}
      <div className={styles.folders} data-light="folders" aria-hidden>
        {PROJECTS.map((name, i) => (
          <div
            key={name}
            className={styles.folder}
            data-open={open === i}
            onClick={() => setOpen(i)}
          >
            <div className={styles.shape} data-light={`folder${i + 1}`} />
            <span>{name}</span>
          </div>
        ))}
      </div>
      <Copy of="projects" />
      <Part light="menu" className={styles.partMenu}>
        <div className={`tl-raised ${styles.key}`} aria-hidden>
          <Icon name="folder" />
          <span className={styles.chosen}>
            {PROJECTS.map((name, i) => (
              <span key={name} data-on={open === i}>
                {name}
              </span>
            ))}
          </span>
          <Icon name="updown" />
        </div>
        <fieldset ref={menu} className={styles.menu}>
          <legend className="sr-only">Project</legend>
          {PROJECTS.map((name, i) => (
            <label key={name}>
              <input
                type="radio"
                name="project"
                value={name}
                checked={open === i}
                onChange={() => setOpen(i)}
              />
              <Icon name="check" />
              {name}
            </label>
          ))}
          <p className={`tl-quiet ${styles.menuCut}`} aria-hidden>
            New Project…
          </p>
          <p className="tl-quiet" aria-hidden>
            Edit Projects…
          </p>
        </fieldset>
      </Part>
    </section>
  );
}
