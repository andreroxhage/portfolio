// The tools scenes draw with.
import type { Field, Frame, Point, Rect, Rgb } from './types';

export const WARM: Rgb = [245, 233, 213];
export const BLACK: Rgb = [0, 0, 0];
/** The app's own colours for the first and second speaker */
export const VOICE_1: Rgb = [143, 177, 238];
export const VOICE_2: Rgb = [217, 160, 102];

export const clamp = (x: number) => Math.min(1, Math.max(0, x));
export const smooth = (x: number) => {
  const t = clamp(x);
  return t * t * (3 - 2 * t);
};
export const ramp = (x: number, a: number, b: number) =>
  smooth((x - a) / (b - a));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const ink = ([r, g, b]: Rgb, alpha: number) =>
  `rgb(${r} ${g} ${b} / ${clamp(alpha).toFixed(3)})`;
export const hash = (n: number) => {
  const s = Math.sin(n * 127.1) * 43758.5453;
  return s - Math.floor(s);
};
export const center = (b: Rect): Point => [b.x + b.w / 2, b.y + b.h / 2];

// ---- lines

export interface Line {
  points: Point[];
  /** Distance from the start, per point */
  at: number[];
  length: number;
}

export function measure(points: Point[]): Line {
  const at = [0];
  for (let i = 1; i < points.length; i++) {
    at.push(
      at[i - 1] +
        Math.hypot(
          points[i][0] - points[i - 1][0],
          points[i][1] - points[i - 1][1]
        )
    );
  }
  return { points, at, length: at[at.length - 1] };
}

/** Straight runs with round corners */
export function route(stops: Point[], radius: number): Line {
  const out: Point[] = [stops[0]];
  for (let i = 1; i < stops.length - 1; i++) {
    const [a, b, c] = [stops[i - 1], stops[i], stops[i + 1]];
    const inLen = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const outLen = Math.hypot(c[0] - b[0], c[1] - b[1]) || 1;
    const r = Math.min(radius, inLen / 2, outLen / 2);
    const p: Point = [
      b[0] - ((b[0] - a[0]) / inLen) * r,
      b[1] - ((b[1] - a[1]) / inLen) * r,
    ];
    const q: Point = [
      b[0] + ((c[0] - b[0]) / outLen) * r,
      b[1] + ((c[1] - b[1]) / outLen) * r,
    ];
    for (let k = 0; k <= 10; k++) {
      const t = k / 10;
      out.push([
        mix(mix(p[0], b[0], t), mix(b[0], q[0], t), t),
        mix(mix(p[1], b[1], t), mix(b[1], q[1], t), t),
      ]);
    }
  }
  out.push(stops[stops.length - 1]);
  return measure(out);
}

/** A soft curve through every stop, always heading down */
export function flow(stops: Point[]): Line {
  const out: Point[] = [];
  for (let i = 0; i < stops.length - 1; i++) {
    const [a, b] = [stops[i], stops[i + 1]];
    for (let k = i ? 1 : 0; k <= 40; k++) {
      const t = k / 40;
      out.push([mix(a[0], b[0], smooth(t)), mix(a[1], b[1], t)]);
    }
  }
  return measure(out);
}

export function pointAt(line: Line, distance: number): Point {
  const d = Math.min(line.length, Math.max(0, distance));
  let i = 1;
  while (i < line.at.length - 1 && line.at[i] < d) {
    i++;
  }
  const span = line.at[i] - line.at[i - 1] || 1;
  const t = (d - line.at[i - 1]) / span;
  const [a, b] = [line.points[i - 1], line.points[i]];
  return [mix(a[0], b[0], t), mix(a[1], b[1], t)];
}

export function stroke(
  field: Field,
  line: Line,
  from: number,
  to: number,
  color: Rgb,
  alpha: number,
  width: number
) {
  if (to <= from || alpha < 0.01) {
    return;
  }
  field.beginPath();
  field.moveTo(...pointAt(line, from));
  for (let i = 0; i < line.points.length; i++) {
    if (line.at[i] > from && line.at[i] < to) {
      field.lineTo(...line.points[i]);
    }
  }
  field.lineTo(...pointAt(line, to));
  field.strokeStyle = ink(color, alpha);
  field.lineWidth = width;
  field.stroke();
}

export function glow(
  field: Field,
  x: number,
  y: number,
  rx: number,
  ry: number,
  color: Rgb,
  alpha: number
) {
  if (alpha < 0.005) {
    return;
  }
  field.save();
  field.translate(x, y);
  field.scale(rx, ry);
  const g = field.createRadialGradient(0, 0, 0, 0, 0, 1);
  for (let i = 0; i <= 6; i++) {
    g.addColorStop(i / 6, ink(color, alpha * (1 - i / 6) ** 2));
  }
  field.fillStyle = g;
  field.fillRect(-1, -1, 2, 2);
  field.restore();
}

export function fill(field: Field, line: Line, style: string | CanvasGradient) {
  field.beginPath();
  line.points.forEach((p, i) => (i ? field.lineTo(...p) : field.moveTo(...p)));
  field.closePath();
  field.fillStyle = style;
  field.fill();
}

/** How far the head shines. It opens as the light swells. */
export const halo = (level: number) =>
  190 * mix(0.6, 1.45, ramp(level, 0, 1.6));

/** The glow round the head of the light, `power` 0 to 1 */
export function head(
  { field, level }: Frame,
  [x, y]: Point,
  power = 1,
  color: Rgb = WARM
) {
  glow(field, x, y, halo(level), halo(level), color, 0.34 * power);
}

/** How far behind the head a trail keeps glowing, in pixels */
const TAIL = 340;

/**
 * The light travelling along a line while the reading line goes from `from` to
 * `to`. Bright at the head, dim where it has been. The tail runs out by itself
 * after `to`, so the next line can take over the head at the same point.
 */
export function trail(
  frame: Frame,
  line: Line,
  [from, to]: readonly [number, number],
  {
    pitch,
    color = WARM,
    power = 1,
  }: { pitch: number; color?: Rgb; power?: number }
) {
  const { field, at, still, level } = frame;
  const width = pitch * 0.95;
  if (still) {
    stroke(field, line, 0, line.length, color, 0.5 * power, width);
    return;
  }
  // Past `to` the head runs on at one pixel per pixel of scroll
  const reach =
    at <= to
      ? (line.length * (at - from)) / Math.max(1, to - from)
      : line.length + at - to;
  if (reach < 0) {
    return;
  }
  const end = Math.min(reach, line.length);
  stroke(field, line, 0, end, color, 0.16 * power, width);
  // A strong light takes the holes beside the line with it, most at the head
  const swell = pitch * 2.2 * ramp(level, 0.7, 1.5);
  const steps = 10;
  for (let i = 0; i < steps; i++) {
    const b = reach - (TAIL * i) / steps;
    stroke(
      field,
      line,
      Math.max(0, b - TAIL / steps),
      Math.min(end, b),
      color,
      0.95 * (1 - i / steps) ** 1.6 * power,
      width + swell * (1 - i / steps)
    );
  }
  if (at <= to) {
    head(frame, pointAt(line, reach), power, color);
  }
}

/** The margins on a phone, where light can pass text */
export const gutters = (width: number) => ({ left: 9, right: width - 9 });

/**
 * How bright the light goes on after the AI card. `reads` is the choice in it:
 * 0 Off, 1 Anonymized, 2 All.
 */
export const passed = (reads = 1) =>
  mix(0.12, 0.5, clamp(reads)) + 0.5 * clamp(reads - 1);
