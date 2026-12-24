// The light opens into one line across the whole plate and reads the page like
// a scanner. Ahead of it the names light up. Behind it they are gone, and every
// one leaves the same short label.
import type { Frame, Point, Rgb, Scene } from '../types';
import {
  VOICE_1,
  VOICE_2,
  WARM,
  center,
  flow,
  glow,
  gutters,
  halo,
  hash,
  ink,
  mix,
  ramp,
  route,
  trail,
} from '../shapes';

/** How far ahead of the line the words are lit, and how long they glow after */
const AHEAD = 300;
const AFTER = 260;

interface Word {
  x: number;
  w: number;
  /** The colour of a name. Other words have none. */
  name?: Rgb;
}

export const anonymize: Scene = {
  id: 'anonymize',
  wants: ['lines', 'anon'],
  stage({ view, grid, rects: { lines: area, anon: card }, enter, exit }) {
    const { pitch } = grid;
    const { phone, w: width } = view;
    const gap = pitch * (phone ? 4 : 5);
    const thick = pitch * 0.9;

    // Lines of text, set hole by hole over the whole width
    let seed = 3;
    const next = () => hash(seed++);
    const rows: { y: number; words: Word[] }[] = [];
    for (let y = area.y; y < area.y + area.h; y += gap) {
      const words: Word[] = [];
      let x = -Math.floor(next() * 6) * pitch;
      while (x < width) {
        const name = next() > 0.8;
        const holes = name ? 7 + next() * 5 : 3 + next() * (phone ? 6 : 11);
        const w = Math.floor(holes) * pitch;
        words.push({
          x,
          w,
          name: name ? (next() > 0.5 ? VOICE_1 : VOICE_2) : undefined,
        });
        x += w + pitch * 2;
      }
      rows.push({ y: grid.row(y), words });
    }

    const first = area.y;
    // It closes soon after the card, so the light has room to get to the exit
    const last = phone
      ? area.y + area.h
      : Math.max(card.y + card.h + 30, exit[1] - 150);
    const open = phone ? 60 : 90;
    const [cx] = center(card);
    const { right } = gutters(width);
    const into = flow([enter, [enter[0], first]]);
    const out = phone
      ? route(
          [[right, last], [right, exit[1] - 30], [exit[0], exit[1] - 30], exit],
          24
        )
      : flow([[cx, last], exit]);
    const foot: Point = out.points[0];

    // The line opens from the head and closes into it again
    const drawLine = ({ field, at, level }: Frame) => {
      const wide = ramp(at, first, first + open);
      const shut = ramp(at, last - open, last);
      const from = mix(enter[0], foot[0], ramp(at, first + open, last - open));
      const reach = Math.min(wide, 1 - shut);
      const left = from * (1 - reach);
      const end = mix(from, width, reach);
      const y = grid.row(at);
      field.fillStyle = ink(WARM, 0.95);
      field.fillRect(
        left - pitch / 2,
        y - thick / 2,
        end - left + pitch,
        thick
      );
      glow(
        field,
        (left + end) / 2,
        at,
        (end - left) * 0.7 + halo(level),
        mix(halo(level), phone ? 220 : 320, reach),
        WARM,
        mix(0.34, 0.5, reach)
      );
    };

    return {
      draw(frame) {
        const { field, at, still } = frame;
        trail(frame, into, [enter[1], first], { pitch });
        trail(frame, out, [last, exit[1]], { pitch });

        for (const { y, words } of rows) {
          const past = at - y;
          const lit = still
            ? 0.2
            : past < 0
              ? 0.8 *
                ramp(past, -AHEAD, 0) *
                ramp(at, first - open, first + open)
              : mix(0.85, 0.14, ramp(past, 0, AFTER));
          if (lit < 0.01) {
            continue;
          }
          const read = still || past > 0;
          for (const { x, w, name } of words) {
            const from = x + pitch * 0.05;
            if (!name) {
              field.fillStyle = ink(WARM, lit);
              field.fillRect(from, y - thick / 2, w, thick);
            } else if (!read) {
              field.fillStyle = ink(name, Math.min(1, lit * 1.7));
              field.fillRect(from, y - thick / 2, w, thick);
            } else {
              field.fillStyle = ink(WARM, lit * 0.8);
              field.fillRect(
                from + w / 2 - pitch,
                y - thick / 2,
                pitch * 2,
                thick
              );
            }
          }
        }

        if (!still && at >= first && at <= last) {
          drawLine(frame);
        }
      },
      light: (at): Point => [
        mix(
          mix(enter[0], cx, ramp(at, enter[1], first + open)),
          exit[0],
          ramp(at, last, exit[1])
        ),
        at,
      ],
    };
  },
};
