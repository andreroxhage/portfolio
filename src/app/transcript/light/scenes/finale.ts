// The transcript becomes the arrow. Lines of words, in light, write themselves
// across the whole plate as you scroll. Then every line pulls together along its
// own row into one large arrow, which drops on the Download button and sends a
// wave over the plate. It plays once and stays. The arrow is the icon in the
// button, drawn large, and the button is its tray.
import type { Field, Point, Rgb, Scene } from '../types';
import {
  VOICE_1,
  VOICE_2,
  WARM,
  clamp,
  glow,
  hash,
  head,
  ink,
  mix,
  passed,
  ramp,
} from '../shapes';

const SECONDS = 3;
/** When the arrow touches the button */
const LAND = 1.95;
const FALL = 0.36;
/** Rows of holes from one line of words to the next */
const LEADING = 3;

type Span = readonly [number, number];
/** A piece of a word: where it is written, and its place in the arrow */
interface Piece {
  y: number;
  from: Span;
  /** One place per row of holes that this line fills in the arrow */
  to: { y: number; span: Span }[];
  color: Rgb;
  /** 0 to 1 along the line, and down the arrow */
  along: number;
  down: number;
}

const easeInOut = (t: number) =>
  t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
const easeOut = (t: number) => 1 - (1 - t) ** 3;

/** Distance from a point to a line between two points */
function toSegment([x, y]: Point, [ax, ay]: Point, [bx, by]: Point) {
  const [dx, dy] = [bx - ax, by - ay];
  const t = clamp(((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy));
  return Math.hypot(x - ax - dx * t, y - ay - dy * t);
}

/** Where `u` (0 to 1) falls when the spans are laid end to end */
function alongSpans(spans: Span[], u: number) {
  let rest = u * spans.reduce((sum, [a, b]) => sum + b - a, 0);
  for (const [a, b] of spans) {
    if (rest <= b - a) {
      return a + rest;
    }
    rest -= b - a;
  }
  return spans[spans.length - 1][1];
}

/** A ring of light, `r` wide and `flat` times as high */
function ring(
  field: Field,
  [x, y]: Point,
  r: number,
  band: number,
  flat: number,
  alpha: number
) {
  const outer = r + band;
  field.save();
  field.translate(x, y);
  field.scale(1, flat);
  const g = field.createRadialGradient(
    0,
    0,
    Math.max(0, r - band),
    0,
    0,
    outer
  );
  g.addColorStop(0, ink(WARM, 0));
  g.addColorStop(0.35, ink(WARM, alpha * 0.4));
  g.addColorStop(0.6, ink(WARM, alpha));
  g.addColorStop(1, ink(WARM, 0));
  field.fillStyle = g;
  field.fillRect(-outer, -outer, outer * 2, outer * 2);
  field.restore();
}

export const finale: Scene = {
  id: 'finale',
  wants: ['arrow', 'download'],
  // The button is on screen from about 0.9 on every size, so the landing is never missed
  once: { at: 0.9, seconds: SECONDS },
  stage({ view, grid, rects: { arrow: area, download }, enter, exit }) {
    const { pitch } = grid;
    const cx = grid.hole(area.x + area.w / 2, area.y)[0];
    const tray = grid.row(download.y + download.h / 2);

    // The icon in the button: a stem and two arms, round at the ends and sharp
    // at the tip
    const h = Math.min(area.h, area.w * 1.02);
    const thick = h * 0.09;
    const y0 = area.y + area.h - h;
    const tip: Point = [cx, y0 + h - thick * 1.42];
    const arm = h * 0.385;
    const strokes: [Point, Point][] = [
      [[cx, y0 + thick], tip],
      [[cx - arm, tip[1] - arm], tip],
      [[cx + arm, tip[1] - arm], tip],
    ];
    const rows: { y: number; spans: Span[] }[] = [];
    for (let y = grid.row(y0); y < y0 + h; y += pitch) {
      const spans: [number, number][] = [];
      for (const [x] of grid.holes({ x: cx - h / 2, y, w: h, h: 1 })) {
        const point =
          y >= tip[1] &&
          Math.abs(x - cx) + y - tip[1] < thick * Math.SQRT2 + pitch / 4;
        if (
          !point &&
          strokes.every(([a, b]) => toSegment([x, y], a, b) > thick)
        ) {
          continue;
        }
        const open = spans[spans.length - 1];
        if (open && x - open[1] < pitch) {
          open[1] = x + pitch / 2;
        } else {
          spans.push([x - pitch / 2, x + pitch / 2]);
        }
      }
      if (spans.length) {
        rows.push({ y, spans });
      }
    }
    const top = rows[0].y;
    const foot = rows[rows.length - 1].y;
    const down = (y: number) => (y - top) / (foot - top);

    // The page of words. A turn is a name in its voice's colour and two or
    // three lines; the last one ends early.
    const left = view.phone ? 20 : Math.max(26, view.w * 0.055);
    const wordsLeft = left + (view.phone ? 8 : 15) * pitch;
    const pieces: Piece[] = [];
    let seed = 1;
    let turn = 0;
    let line = 0;
    let lines = 2;
    for (let r = 0; r < rows.length; r += LEADING) {
      const block = rows.slice(r, r + LEADING);
      const y = block[Math.min(1, block.length - 1)].y;
      const lastLine = line === lines - 1;
      const end =
        view.w -
        left -
        (lastLine ? 0.2 + hash(seed) * 0.4 : hash(seed) * 0.08) * view.w;
      const words: { span: Span; color: Rgb }[] = [];
      if (line === 0) {
        words.push({
          span: [
            left,
            left + (turn % 2 ? 9 : 6) * pitch * (view.phone ? 0.7 : 1),
          ],
          color: turn % 2 ? VOICE_2 : VOICE_1,
        });
      }
      for (let x = wordsLeft; x < end; ) {
        const w = Math.round(2 + hash(seed++) * 8) * pitch;
        words.push({ span: [x, Math.min(x + w, view.w - left)], color: WARM });
        x += w + pitch * 1.6;
      }
      if (++line === lines) {
        turn++;
        line = 0;
        lines = 2 + Math.round(hash(turn + 0.5));
      }

      // Cut the words where an arm of the arrow ends, so no piece spans a gap
      const total = words.reduce((sum, { span: [a, b] }) => sum + b - a, 0);
      const cuts = new Set<number>();
      for (const { spans } of block) {
        const wide = spans.reduce((sum, [a, b]) => sum + b - a, 0);
        let sum = 0;
        for (const [a, b] of spans.slice(0, -1)) {
          sum += b - a;
          cuts.add(sum / wide);
        }
      }
      let done = 0;
      for (const { span, color } of words) {
        const [a, b] = span;
        const [u0, u1] = [done / total, (done + b - a) / total];
        done += b - a;
        const stops = [
          u0,
          ...[...cuts].filter(u => u > u0 && u < u1).sort((p, q) => p - q),
          u1,
        ];
        for (let i = 1; i < stops.length; i++) {
          const [v0, v1] = [stops[i - 1], stops[i]];
          const place = (u: number) => mix(a, b, (u - u0) / (u1 - u0));
          pieces.push({
            y,
            from: [place(v0), place(v1)],
            to: block.map(row => ({
              y: row.y,
              // A hair inside, so an end on a gap lands on the right side of it
              span: [
                alongSpans(row.spans, v0 + 1e-6),
                alongSpans(row.spans, v1 - 1e-6),
              ],
            })),
            color,
            along: a / view.w,
            down: down(y),
          });
        }
      }
    }

    const lift = pitch * 7;
    const shade = (d: number) => mix(0.3, 0.74, d);

    const drawWords = (field: Field, at: number, t: number, reads?: number) => {
      // With Off the words are faint too, until they become the arrow
      const faint = mix(0.35, 1, clamp(2 * passed(reads)));
      const drop = lift * (1 - clamp((t - LAND + FALL) / FALL) ** 2);
      for (const p of pieces) {
        // Written by the scroll, or by the clock when that has not come so far
        const start = p.y - 190 + p.along * 110;
        const on = Math.max(
          ramp(at, start, start + 60),
          ramp(t, p.along * 0.2, 0.25 + p.along * 0.2)
        );
        if (on <= 0) {
          continue;
        }
        const k = easeInOut(clamp((t - 0.2 - p.down * 0.3) / 1.05));
        const color = p.color.map((c, i) =>
          mix(c, WARM[i], k)
        ) as unknown as Rgb;
        const written = faint * (p.color === WARM ? 0.5 : 0.95);
        p.to.forEach(({ y, span }) => {
          const own = y === p.y;
          const alpha =
            on * mix(written, shade(p.down), k) * (own ? 1 : ramp(k, 0.45, 1));
          if (alpha < 0.01) {
            return;
          }
          const a = mix(p.from[0], span[0], k);
          const b = mix(p.from[1], span[1], k);
          field.fillStyle = ink(color, alpha);
          field.fillRect(
            a,
            mix(p.y, y, k) - pitch / 2 - drop * k,
            b - a,
            pitch
          );
        });
      }
    };

    return {
      draw(frame) {
        const { field, at, once, still, state } = frame;
        const t = once * SECONDS;
        const { got = 0 } = state;

        // The way the light came stays lit, dimly, down to the arrow
        const path = Math.min(at, top) - enter[1];
        if (path > 0) {
          field.fillStyle = ink(
            WARM,
            (still ? 0.5 : 0.16) * passed(state.reads)
          );
          field.fillRect(cx - pitch / 2, enter[1], pitch, path);
        }
        if (t < LAND) {
          drawWords(field, at, t, state.reads);
        }
        // From here light on light stays warm white instead of adding up to blue
        field.globalCompositeOperation = 'lighten';
        if (t >= LAND) {
          const flash = still ? 0 : 1 - ramp(t, LAND, SECONDS);
          for (const { y, spans } of rows) {
            const d = down(y);
            // After a click on Download, one more light runs down the arrow
            const run =
              0.45 * Math.exp(-(((d - mix(-0.35, 1.35, got)) / 0.14) ** 2));
            field.fillStyle = ink(WARM, shade(d) + 0.4 * flash * d + run);
            for (const [a, b] of spans) {
              field.fillRect(a, y - pitch / 2, b - a, pitch);
            }
          }
        }

        // The light itself falls through the page, down the stem, to the tip
        if (!still) {
          const power = mix(passed(state.reads), 1, ramp(at, top, foot));
          const gone = 1 - ramp(at, exit[1], exit[1] + 260);
          const y = Math.min(at, exit[1]);
          if (at > enter[1] - 1 && gone > 0) {
            const tail = field.createLinearGradient(0, y - 240, 0, y);
            tail.addColorStop(0, ink(WARM, 0));
            tail.addColorStop(1, ink(WARM, 0.95 * power * gone));
            field.fillStyle = tail;
            const from = Math.max(enter[1], y - 240);
            field.fillRect(cx - pitch / 2, from, pitch, y - from);
            head(frame, [cx, y], power * gone);
          }
        }

        if (t < LAND && !still) {
          return;
        }
        // It lands: a wave over the whole plate, and light out along the tray
        const s = still ? SECONDS - LAND : t - LAND;
        const u = clamp(s / (SECONDS - LAND));
        const far = Math.max(cx, view.w - cx);
        const wave = (1 - u) ** 1.2;
        // Only above the tray: the small texts under it would show as dark boxes
        field.save();
        field.beginPath();
        field.rect(-pitch, top - 3000, view.w + pitch * 2, tray - top + 3000);
        field.clip();
        if (wave > 0.01) {
          ring(
            field,
            [cx, tray],
            far * 1.25 * easeOut(u),
            mix(90, 260, u),
            view.phone ? 1 : 0.72,
            0.62 * wave
          );
        }
        glow(field, cx, tray, far * 1.5, h * 1.5, WARM, 0.34 * wave);
        field.restore();
        // The light from a click reaches the tray
        const hit = ramp(got, 0.62, 0.79) * (1 - ramp(got, 0.79, 1));
        const pool = 0.24 * (ramp(s, 0, 0.3) + 0.5 * hit);
        glow(field, cx, tray, h * 0.8, h * 0.34, WARM, pool);
        const rest = h * 0.56;
        for (const [reach, alpha] of [
          [rest * (1 + 0.35 * hit) * easeOut(clamp(s / 0.4)), 0.85],
          [far * easeOut(clamp(s / 0.55)), 0.8 * wave],
        ]) {
          const bar = field.createLinearGradient(cx - reach, 0, cx + reach, 0);
          bar.addColorStop(0, ink(WARM, 0));
          bar.addColorStop(0.3, ink(WARM, alpha));
          bar.addColorStop(0.7, ink(WARM, alpha));
          bar.addColorStop(1, ink(WARM, 0));
          field.fillStyle = bar;
          field.fillRect(cx - reach, tray - pitch / 2, reach * 2, pitch);
        }
      },
    };
  },
};
