// What the scenes with a drawing or a part share: they fit the holes, hold the light for a
// while, and let it go.
import type { Frame, Grid, Point, Rect } from '../types';
import { mix, ramp } from '../shapes';

/**
 * A box with its level edges in the middle of a hole, and its sides a quarter
 * past one, so every row lights one hole and not two halves.
 */
export function fit({ pitch, row }: Grid, { x, y, w, h }: Rect): Rect {
  const top = row(y);
  return {
    x: (Math.round(x / pitch - 0.25) + 0.25) * pitch,
    y: top,
    w: Math.round(w / pitch) * pitch,
    h: row(y + h) - top,
  };
}

/** How bright a drawing is: it dims while the head goes on from `foot` to `end` */
export const rest = ({ at, still }: Frame, foot: number, end: number) =>
  still ? 0.8 : mix(1, 0.6, ramp(at, foot, end));

/** The head comes out of a drawing softly, in the first pixels after `foot` */
export const emerge = ({ at, still }: Frame, foot: number) =>
  still ? 1 : ramp(at, foot - 10, foot + 70);

/** What is lit: from `enter` to the drawing, and on to `exit`, with no jump */
export function lit(
  at: number,
  enter: Point,
  drawing: Point,
  exit: Point,
  [arrive, leave]: readonly [number, number]
): Point {
  const a = ramp(at, enter[1], arrive);
  const b = ramp(at, leave, exit[1]);
  return [0, 1].map(i =>
    mix(mix(enter[i], drawing[i], a), exit[i], b)
  ) as unknown as Point;
}
