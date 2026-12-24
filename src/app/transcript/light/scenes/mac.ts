// The light opens over the whole plate, from edge to edge. Then its edges draw
// in, and it was the screen of a Mac. All of it is inside now, and stays there: the
// transcripts light up as files, in the same paper as in the folders.
import type { Field, Grid, Point, Rect, Scene } from '../types';
import {
  BLACK,
  WARM,
  center,
  clamp,
  fill,
  flow,
  glow,
  gutters,
  head,
  ink,
  mix,
  ramp,
  route,
  stroke,
  trail,
} from '../shapes';
import { emerge, fit, lit, rest } from './hold';

const rounded = ({ x, y, w, h }: Rect, radius: number) =>
  route(
    [
      [x + w / 2, y],
      [x + w, y],
      [x + w, y + h],
      [x, y + h],
      [x, y],
      [x + w / 2, y],
    ],
    radius
  );
const between = (a: Rect, b: Rect, t: number): Rect => ({
  x: mix(a.x, b.x, t),
  y: mix(a.y, b.y, t),
  w: mix(a.w, b.w, t),
  h: mix(a.h, b.h, t),
});

/** The keyboard deck, seen from above: wider towards you */
function makeDeck(
  screen: Rect,
  area: Rect,
  { pitch, row, hole }: Grid,
  phone: boolean
) {
  const cx = screen.x + screen.w / 2;
  const deckTop = screen.y + screen.h + pitch * 2;
  const deckEnd = row(area.y + area.h - pitch * 2);
  const half = (y: number) =>
    mix(screen.w * 0.5, area.w * 0.49, (y - deckTop) / (deckEnd - deckTop));
  const shape = route(
    [
      [cx, deckTop],
      [cx + half(deckTop), deckTop],
      [cx + half(deckEnd), deckEnd],
      [cx - half(deckEnd), deckEnd],
      [cx - half(deckTop), deckTop],
      [cx, deckTop],
    ],
    pitch * 2.5
  );
  const keyRows = phone ? 3 : 4;
  const keys: Rect[] = [];
  for (let i = 0; i < keyRows; i++) {
    const y = deckTop + pitch * (2 + i * 2);
    const reach = half(y) - pitch * (phone ? 2.5 : 4);
    const step = pitch * (phone ? 4 : 5);
    const count = Math.floor((reach * 2) / step);
    const start = cx - (count * step - pitch) / 2;
    for (let k = 0; k < count; k++) {
      // The space bar takes the middle of the last row
      const bar = i === keyRows - 1 && k >= count * 0.3 && k < count * 0.7;
      keys.push({
        // Whole holes, so all keys are alike
        x: hole(start + k * step + pitch / 2, y)[0] - pitch / 2,
        y: y - pitch / 2,
        w: bar && k + 1 < count * 0.7 ? step : step - pitch,
        h: pitch,
      });
    }
  }
  const padTop = deckTop + pitch * (2 + keyRows * 2);
  const padRoom = deckEnd - pitch - padTop;
  const pad: Rect[] =
    padRoom < pitch * 3
      ? []
      : [
          {
            x: cx - screen.w * 0.16,
            y: padTop,
            w: screen.w * 0.32,
            h: padRoom,
          },
        ];
  return { shape, keys, pad, top: deckTop, end: deckEnd };
}

/** The transcripts on the screen, in whole holes */
function makeFiles(screen: Rect, { pitch }: Grid) {
  const across = Math.round(screen.w / pitch);
  // A small screen has too few holes for two rows: the files would be blots
  const [cols, rows] = across < 70 ? [3, 1] : [4, 2];
  const w = Math.round(across / (cols * 2 - (cols > 3 ? 0 : 1)));
  const h = w + (cols > 3 ? 2 : 3);
  const [gapX, gapY] = [Math.round(w * 0.6), Math.round(w * 0.5) + 2];
  const wide = cols * w + (cols - 1) * gapX;
  const high = rows * h + (rows - 1) * gapY + 2;
  const x0 = screen.x + Math.round((across - wide) / 2) * pitch;
  const y0 =
    screen.y +
    pitch / 2 +
    Math.round((screen.h / pitch - high) / 2 + 0.5) * pitch;
  return Array.from(
    { length: cols * rows },
    (_, i): Rect => ({
      x: x0 + (i % cols) * (w + gapX) * pitch,
      y: y0 + Math.floor(i / cols) * (h + gapY) * pitch,
      w: w * pitch,
      h: h * pitch,
    })
  );
}
/** The one that is open */
const CHOSEN = 1;

/** A sheet with a folded corner, some lines, and its name under it */
function drawFile(
  field: Field,
  { x, y, w, h }: Rect,
  pitch: number,
  light: number,
  shown: number
) {
  const fold = Math.round((w / pitch) * 0.3) * pitch;
  field.globalCompositeOperation = 'source-over';
  field.fillStyle = ink(BLACK, shown);
  field.fillRect(x - pitch, y - pitch, w + pitch * 2, h + pitch * 3);
  field.globalCompositeOperation = 'lighter';
  field.fillStyle = ink(WARM, light * shown);
  field.fillRect(x, y, w - fold, h);
  field.fillRect(x + w - fold, y + fold, fold, h - fold);
  field.fillRect(x + pitch, y + h + pitch, w - pitch * 2, pitch);
  field.globalCompositeOperation = 'source-over';
  field.fillStyle = ink(BLACK, 0.8 * shown);
  const inner = w - pitch * 3;
  for (let line = fold + pitch; line < h - pitch; line += pitch * 2) {
    const long = line + pitch * 2 < h - pitch ? 1 : 0.6;
    field.fillRect(x + pitch * 1.5, y + line, inner * long, pitch);
  }
  field.globalCompositeOperation = 'lighter';
}

export const mac: Scene = {
  id: 'mac',
  wants: ['mac', 'screen'],
  stage({ view, grid, rects, enter, exit }) {
    const { pitch } = grid;
    const { phone } = view;
    const area = rects.mac;
    const screen = fit(grid, rects.screen);
    const cx = screen.x + screen.w / 2;

    const deck = makeDeck(screen, area, grid, phone);
    const files = makeFiles(screen, grid);

    // It falls to a level line, which runs out to both edges and opens
    const split: Point = [enter[0], grid.row(enter[1] + (phone ? 50 : 70))];
    const into = flow([enter, split]);
    const wide: Rect = {
      x: -pitch * 3,
      y: split[1] - (phone ? 30 : 60),
      w: view.w + pitch * 6,
      h: screen.y + screen.h - split[1] + (phone ? 100 : 120),
    };
    const from = split[1];
    const to = screen.y + screen.h * (phone ? 0.85 : 0.7);
    const when = (a: number, b: number) =>
      [mix(from, to, a), mix(from, to, b)] as const;
    const [running, opening, closing, building] = [
      when(0, phone ? 0.24 : 0.18),
      when(phone ? 0.14 : 0.08, phone ? 0.42 : 0.34),
      when(0.46, 0.84),
      when(0.7, 1),
    ];
    // Beside the text the edge draws in first, before the text is on the screen
    const clearing = phone ? closing : when(0.24, 0.46);
    const foot = deck.end + pitch;
    const { left } = gutters(view.w);
    const out = phone
      ? route([[cx, foot], [cx, foot + 16], [left, foot + 16], exit], 14)
      : flow([[cx, foot], exit]);

    const bars = (field: Field, list: Rect[], alpha: number) => {
      field.fillStyle = ink(WARM, alpha);
      list.forEach(b => field.fillRect(b.x, b.y, b.w, b.h));
    };

    return {
      draw(frame) {
        const { field, at, still } = frame;
        // Gone before the Mac stands there
        trail(frame, into, [enter[1], from], {
          pitch,
          power: still ? 1 : 1 - ramp(at, from + 60, from + 300),
        });
        if (at < from) {
          return;
        }
        const step = ([a, b]: readonly [number, number]) =>
          still ? 1 : ramp(at, a, b);
        const [ran, opened, closed, built, cleared] = [
          running,
          opening,
          closing,
          building,
          clearing,
        ].map(step);
        const calm = rest(frame, foot, exit[1]);

        // The head, until the line has reached both edges
        if (!still) {
          head(frame, split, 1 - ran);
        }
        const slit: Rect = {
          x: mix(split[0], wide.x, ran),
          y: split[1],
          w: wide.w * ran,
          h: 0,
        };
        const open = between(slit, wide, opened);
        const box = between(open, screen, closed);
        box.w = mix(open.x + open.w, screen.x + screen.w, cleared) - box.x;
        const edge = rounded(
          box,
          Math.min(box.h / 2, screen.w * 0.03 * closed + pitch * 2)
        );
        // The same light in less room is brighter
        const power = mix(0.5, 0.66, closed) * calm;
        field.globalCompositeOperation = 'source-over';
        fill(field, edge, ink(BLACK, opened));
        field.globalCompositeOperation = 'lighter';
        const g = field.createRadialGradient(
          box.x + box.w / 2,
          box.y + box.h,
          0,
          box.x + box.w / 2,
          box.y + box.h,
          Math.max(box.w * 0.62, box.h)
        );
        g.addColorStop(0, ink(WARM, power));
        g.addColorStop(0.55, ink(WARM, power * 0.55));
        g.addColorStop(1, ink(WARM, power * 0.25));
        fill(field, edge, g);
        stroke(field, edge, 0, edge.length, WARM, 0.95 * calm, pitch);

        if (closed > 0.5) {
          // The screen goes down as its light gathers in the files
          const inside = ramp(closed, 0.5, 0.95);
          field.globalCompositeOperation = 'source-over';
          field.fillStyle = ink(BLACK, 0.7 * inside);
          field.fillRect(
            screen.x + pitch,
            screen.y + pitch / 2,
            screen.w - pitch * 2,
            screen.h - pitch
          );
          // The notch
          field.fillStyle = ink(BLACK, inside);
          field.fillRect(
            cx - screen.w * 0.08,
            screen.y + pitch / 2,
            screen.w * 0.16,
            pitch * 2
          );
          files.forEach((file, i) =>
            drawFile(
              field,
              file,
              pitch,
              (i === CHOSEN ? 1 : 0.42) * calm,
              // One after the other
              still ? 1 : ramp(closed, 0.5 + i * 0.03, 0.78 + i * 0.03)
            )
          );
        }
        if (built > 0) {
          field.save();
          // The deck comes down towards you
          field.beginPath();
          field.rect(
            0,
            deck.top - pitch,
            view.w,
            (deck.end - deck.top + pitch * 2) * built
          );
          field.clip();
          const d = field.createLinearGradient(0, deck.top, 0, deck.end);
          d.addColorStop(0, ink(WARM, 0.3 * calm));
          d.addColorStop(1, ink(WARM, 0.08 * calm));
          field.globalCompositeOperation = 'source-over';
          fill(field, deck.shape, ink(BLACK, 1));
          field.globalCompositeOperation = 'lighter';
          fill(field, deck.shape, d);
          stroke(
            field,
            deck.shape,
            0,
            deck.shape.length,
            WARM,
            0.75 * calm,
            pitch
          );
          bars(field, deck.keys, 0.62 * calm);
          bars(field, deck.pad, 0.4 * calm);
          field.restore();
        }
        trail(frame, out, [foot, exit[1]], {
          pitch,
          power: emerge(frame, foot),
        });
      },
      // It stays on the screen, and is at `exit` just in time
      light: at =>
        lit(at, enter, center(screen), exit, [
          closing[0],
          mix(foot, exit[1], 0.4),
        ]),
    };
  },
};
