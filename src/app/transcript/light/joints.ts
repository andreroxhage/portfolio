// Where one scene hands the light to the next. Both sides get the same point,
// in page space, so scenes built apart still join up.
import type { Point, Rect } from './types';
import { center, gutters, mix } from './shapes';

/** Everything measured, in page space */
type Rects = Record<string, Rect>;

export function joints(
  r: Rects,
  sections: Rect[],
  width: number,
  phone: boolean
): Point[] {
  const box = (name: string) => {
    if (!r[name]) {
      throw new Error(`light/joints.ts needs data-light="${name}" on the page`);
    }
    return r[name];
  };
  const x = (name: string) => center(box(name))[0];
  const { left, right } = gutters(width);
  const margin = box('questions').x + 26;
  // The free room beside the title in Projects
  const middle = center(sections[3])[0];
  // One for each pair of neighbours, in the order of SCENES
  const xs = phone
    ? [width / 2, width / 2, width / 2, left, left, right, left, x('arrow')]
    : [
        x('who'),
        x('who'),
        mix(x('named'), middle, 0.3),
        mix(x('mac'), middle, 0.5),
        x('mac') + 60,
        mix(x('ai'), x('anon'), 0.4),
        margin,
        x('arrow'),
      ];
  const m = box('machine');
  const arrow = box('arrow');
  return [
    // It starts at the foot of the machine
    [m.x + m.w * 0.55, m.y + m.h * 0.9],
    // and changes hands halfway between two sections
    ...xs.map((at, i): Point => {
      const above = sections[i].y + sections[i].h;
      return [at, (above + sections[i + 1].y) / 2];
    }),
    // until it lands under the arrow
    [x('arrow'), arrow.y + arrow.h],
  ];
}
