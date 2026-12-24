// The light floods the whole plate, breaks into points, and the points gather
// into folders that stand apart. The chosen project's folder opens and stays lit.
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
  hash,
  head,
  ink,
  mix,
  pointAt,
  ramp,
  route,
  smooth,
  stroke,
  trail,
  type Line,
} from '../shapes';
import { emerge, fit, lit, rest } from './hold';

/** Folder parts, as shares of its box */
const TAB = 0.1;
const FLAP = 0.27;
/** Where the top of the front is when the folder is open */
const OPEN = 0.56;

interface Look {
  /** 0 closed, 1 open with the paper up */
  open: number;
  /** Brightness of the lines and of what is between them */
  line: number;
  body: number;
}

/** A shape that hides the light behind it, brighter at the top or the bottom */
function solid(
  field: Field,
  shape: Line,
  { y, h }: Pick<Rect, 'y' | 'h'>,
  light: { top: number; bottom: number },
  shown: number
) {
  field.globalCompositeOperation = 'source-over';
  fill(field, shape, ink(BLACK, shown));
  field.globalCompositeOperation = 'lighter';
  const g = field.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, ink(WARM, light.top * shown));
  g.addColorStop(1, ink(WARM, light.bottom * shown));
  fill(field, shape, g);
}

const backOf = ({ x, y, w, h }: Rect) => {
  const tab = h * TAB;
  return route(
    [
      [x + w * 0.2, y],
      [x + w * 0.36, y],
      [x + w * 0.44, y + tab],
      [x + w, y + tab],
      [x + w, y + h],
      [x, y + h],
      [x, y],
      [x + w * 0.2, y],
    ],
    w * 0.05
  );
};
/** The front leans towards you as the folder opens: lower, and wider at the top */
const flapOf = ({ x, y, w, h }: Rect, open: number) => {
  const top = y + h * mix(FLAP, OPEN, open);
  const lean = w * 0.055 * open;
  return route(
    [
      [x + w / 2, top],
      [x + w + lean, top],
      [x + w, y + h],
      [x, y + h],
      [x - lean, top],
      [x + w / 2, top],
    ],
    w * 0.05
  );
};

function drawFolder(
  field: Field,
  box: Rect,
  { pitch, row }: Grid,
  { open, line, body }: Look,
  shown: number
) {
  const { x, y, w, h } = box;
  const back = backOf(box);
  const flap = flapOf(box, open);
  solid(field, back, box, { top: body * 0.16, bottom: body * 0.3 }, shown);
  stroke(
    field,
    back,
    0,
    back.length,
    WARM,
    line * mix(0.62, 0.85, open) * shown,
    pitch
  );

  if (open > 0.02) {
    // Two sheets of paper come up in it, but stay below the tab, so that the
    // outline is always a folder's
    for (const [start, end, up, light] of [
      [0.13, 0.87, 0.16, 0.4],
      [0.07, 0.93, 0.22, 0.9],
    ]) {
      const top = row(y + h * mix(FLAP + 0.1, up, open));
      const sheet: Rect = {
        x: x + w * start,
        y: top,
        w: w * (end - start),
        h: y + h * 0.7 - top,
      };
      field.globalCompositeOperation = 'source-over';
      field.fillStyle = ink(BLACK, open * shown);
      field.fillRect(
        sheet.x - pitch,
        sheet.y - pitch,
        sheet.w + pitch * 2,
        sheet.h
      );
      field.globalCompositeOperation = 'lighter';
      field.fillStyle = ink(WARM, light * 0.62 * open * shown);
      field.fillRect(sheet.x, sheet.y, sheet.w, sheet.h);
      field.fillStyle = ink(WARM, light * open * shown);
      field.fillRect(sheet.x, sheet.y - pitch / 2, sheet.w, pitch);
    }
    // with lines of text on the one in front
    field.globalCompositeOperation = 'source-over';
    [0.42, 0.7, 0.62, 0.7, 0.3].forEach((long, i) => {
      const line = row(y + h * 0.22) + pitch * (1.5 + i * 3);
      if (line < y + h * mix(FLAP, OPEN - 0.04, open)) {
        field.fillStyle = ink(BLACK, 0.85 * open * shown);
        field.fillRect(x + w * 0.14, line, w * long, pitch);
      }
    });
    field.globalCompositeOperation = 'lighter';
  }
  solid(
    field,
    flap,
    { y: y + h * FLAP, h: h * (1 - FLAP) },
    { top: body, bottom: body * 0.45 },
    shown
  );
  stroke(field, flap, 0, flap.length, WARM, line * shown, pitch);
}

export const projects: Scene = {
  id: 'projects',
  wants: ['folders', 'folder1', 'folder2'],
  stage({ view, grid, rects, enter, exit }) {
    const { pitch } = grid;
    const { phone } = view;
    const all = rects.folders;
    const boxes = [rects.folder1, rects.folder2].map(r => fit(grid, r));
    const base = Math.max(...boxes.map(b => b.y + b.h));

    // The light falls to the middle of the plate and breaks up there
    const burst: Point = [enter[0], enter[1] + (phone ? 50 : 40)];
    const into = flow([enter, burst]);
    const from = burst[1];
    const to = base - (phone ? 110 : 120);
    const foot = base + (phone ? 10 : 20);
    const { left } = gutters(view.w);
    const [first, second] = boxes;
    const beside = second.y < first.y + first.h;
    // It leaves through the room between the two folders
    const out = phone
      ? route(
          beside
            ? [[left, base], exit]
            : [
                [first.x + first.w * 0.5, first.y + first.h + 8],
                [first.x + first.w * 0.5, foot + 14],
                [left, foot + 14],
                exit,
              ],
          14
        )
      : flow([[(first.x + first.w + second.x) / 2, foot], exit]);

    // Every point starts in a hole somewhere on the plate and has a place on a
    // folder to go to
    const flood: Rect = {
      x: 0,
      y: enter[1] - 110,
      w: view.w,
      h: base - enter[1] + 190,
    };
    const lines = boxes.flatMap(b => [backOf(b), flapOf(b, 0)]);
    const total = lines.reduce((sum, l) => sum + l.length, 0);
    const count = phone ? 700 : 2000;
    const far = Math.hypot(view.w * 0.65, flood.h);
    const points = lines.flatMap((l, k) =>
      Array.from({ length: Math.round((count * l.length) / total) }, (_, i) => {
        const n = k * 997 + i;
        const start = grid.hole(
          flood.x + hash(n + 0.1) * flood.w,
          // thinner towards the top and the bottom, so it has no edge
          flood.y + ((hash(n + 0.3) + hash(n + 0.4)) / 2) * flood.h
        );
        const end = pointAt(l, hash(n + 0.7) * l.length);
        return {
          start,
          end,
          bend: (hash(n + 0.9) - 0.5) * (phone ? 90 : 220),
          reached: Math.hypot(start[0] - burst[0], start[1] - burst[1]) / far,
          // Those that have the shortest way leave first
          leave:
            0.5 *
              clamp(Math.hypot(end[0] - start[0], end[1] - start[1]) / far) +
            0.15 * hash(n + 0.5),
        };
      })
    );
    const LEVELS = 6;

    return {
      draw(frame) {
        const { field, at, still, state } = frame;
        // Gone before the folders stand there
        trail(frame, into, [enter[1], from], {
          pitch,
          power: still ? 1 : 1 - ramp(at, from + 60, from + 300),
        });
        if (!still && at > from) {
          // The head goes out while the plate lights up
          head(frame, burst, 1 - ramp(at, from, from + 60));
        }
        if (at < from - 60) {
          return;
        }
        const p = clamp((at - from) / (to - from));
        const spread = still ? 1 : ramp(at, from - 60, mix(from, to, 0.3));
        const gather = clamp((p - 0.24) / 0.6);
        const formed = still ? 1 : ramp(p, 0.66, 0.9);
        const opened = still ? 1 : ramp(p, 0.72, 0.98);

        if (formed < 1) {
          // The plate, lit from edge to edge
          const wash = spread * (1 - ramp(p, 0.3, 0.8));
          const cy = mix(burst[1], center(all)[1], 0.4 + 0.6 * p);
          glow(
            field,
            mix(burst[0], view.w / 2, spread),
            cy,
            view.w * mix(0.1, 0.95, spread),
            flood.h * mix(0.2, 0.95, spread),
            WARM,
            0.62 * wash
          );
          const levels = Array.from({ length: LEVELS }, () => new Path2D());
          for (const { start, end, bend, reached, leave } of points) {
            const on = ramp(spread, reached * 0.8, reached * 0.8 + 0.2);
            if (on <= 0) {
              continue;
            }
            const t = smooth((gather - leave) / 0.35);
            const side = Math.sin(Math.PI * t) * bend;
            const x = mix(start[0], end[0], t);
            const y = mix(start[1], end[1], t) + side;
            const alpha = on * mix(0.55, 1, t) * (1 - formed);
            const level = Math.min(LEVELS - 1, Math.floor(alpha * LEVELS));
            levels[level].rect(x - pitch / 2, y - pitch / 2, pitch, pitch);
          }
          levels.forEach((path, i) => {
            field.fillStyle = ink(WARM, ((i + 0.5) / LEVELS) * 0.95);
            field.fill(path);
          });
        }

        if (formed > 0) {
          const other = clamp(state.project ?? 0);
          const calm = rest(frame, foot, exit[1]);
          boxes.forEach((box, i) => {
            const chosen = (i ? other : 1 - other) * opened;
            const [cx, cy] = center(box);
            glow(
              field,
              cx,
              cy,
              box.w * 1.05,
              box.h * 1.1,
              WARM,
              0.24 * chosen * calm
            );
            drawFolder(
              field,
              box,
              grid,
              {
                open: chosen,
                line: mix(0.5, 1, chosen) * calm,
                body: mix(0.1, 0.4, chosen) * calm,
              },
              formed
            );
          });
        }
        trail(frame, out, [foot, exit[1]], {
          pitch,
          power: emerge(frame, foot),
        });
      },
      light: at => lit(at, enter, center(all), exit, [to, foot]),
    };
  },
};
