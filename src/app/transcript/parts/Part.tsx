// Shared by every section. App parts are real HTML drawn in em, so a part can
// be any size. Look and words come from the app.
import type { ReactNode } from 'react';
import { SECTIONS } from '../content';

const paths = {
  folder:
    'M1.5 4.2c0-.9.6-1.5 1.5-1.5h2.7l1.5 1.7h5.8c.9 0 1.5.6 1.5 1.5v5.4c0 .9-.6 1.5-1.5 1.5H3c-.9 0-1.5-.6-1.5-1.5z',
  updown: 'M5 6 8 3l3 3M5 10l3 3 3-3',
  check: 'm3 8.5 3.2 3.2L13 4.5',
  redacted: 'M2 3.2h12M10 9.6h4M2 12.8h12',
};

export function Icon({ name }: { name: keyof typeof paths }) {
  return (
    <svg aria-hidden viewBox="0 0 16 16" className="tl-icon">
      <path d={paths[name]} />
      {name === 'redacted' && (
        <path d="M2.5 6.4h11M2.5 9.6h4" strokeWidth={2.4} />
      )}
    </svg>
  );
}

/** A section's title and text. The plate stays dark behind it. */
export function Copy({ of }: { of: keyof typeof SECTIONS }) {
  return (
    <div className="tl-copy" data-dim>
      <h2>{SECTIONS[of].title}</h2>
      <p>{SECTIONS[of].text}</p>
    </div>
  );
}

/** A part of the app: a face in the plate, dark until the light is near. */
export function Part({
  light,
  className = '',
  children,
}: {
  /** The name scenes find it by */
  light: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div data-light={light} data-part className={`tl-sheet ${className}`}>
      {children}
    </div>
  );
}
