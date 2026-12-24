// The recording rolls out over the whole plate with both voices mixed. Then
// every bar goes to the one who said it, and from there they go on as one.
import type { Point, Scene } from '../types';
import {
  VOICE_1,
  VOICE_2,
  center,
  gutters,
  hash,
  ink,
  mix,
  ramp,
  route,
  smooth,
  trail,
} from '../shapes';
import { emerge, lit } from './hold';
import { TICKS } from '../../sections/ticks';

/** NameThemOnce.module.css lights the rows at the same moments */
const ARRIVE = [0.42, 0.56];

export const named: Scene = {
  id: 'named',
  wants: ['named', 'ticks1', 'ticks2'],
  stage({ view, grid, rects, enter, exit }) {
    const { pitch } = grid;
    const { named: card, ticks1, ticks2 } = rects;
    const { left, right } = gutters(view.w);
    const rows = [center(ticks1)[1], center(ticks2)[1]];
    const tall = view.phone ? 26 : 34;
    const y0 = grid.row(card.y - tall - (view.phone ? 22 : 30));
    const down = (p: number) => mix(enter[1], exit[1], p);

    // One bar for every third hole, every second on a phone, coloured by the
    // ticks in the card
    const count = Math.round(view.w / pitch / (view.phone ? 2 : 3));
    const middle = view.phone ? view.w / 2 : enter[0];
    const bars = Array.from({ length: count }, (_, i) => {
      const u = (i + 0.5) / count;
      const voice = TICKS[Math.floor(u * TICKS.length)] === '1' ? 0 : 1;
      const x = (Math.round((u * view.w) / pitch) + 0.25) * pitch;
      return {
        x,
        voice,
        h: tall * (0.12 + 0.88 * hash(i * 3 + 1)),
        to: ticks1.x + u * ticks1.w,
        far: Math.abs(x - middle) / view.w,
      };
    });

    // Both voices come in. On a desktop they share one line, mixed.
    const into = (x: number): Point[] =>
      view.phone
        ? [
            enter,
            [enter[0], enter[1] + 28],
            [x, enter[1] + 28],
            [x, y0],
            [middle, y0],
          ]
        : [enter, [enter[0], y0]];
    const first = route(into(left), 24);
    const second = route(into(right), 24);
    const foot = card.y + card.h;
    const meet = mix(foot, exit[1], 0.55);
    const out = [0.3, 0.7].map(f =>
      route(
        [
          [card.x + card.w * f, foot],
          [card.x + card.w * f, meet],
          [exit[0], meet],
          exit,
        ],
        view.phone ? 16 : 36
      )
    );

    return {
      draw(frame) {
        const { field, progress: p, still } = frame;
        const arrive = down(view.phone ? 0.2 : 0.12);
        trail(frame, first, [enter[1], arrive], { pitch, color: VOICE_1 });
        trail(frame, second, [enter[1], arrive], { pitch, color: VOICE_2 });

        const roll = ramp(p, view.phone ? 0.16 : 0.08, 0.32) * 1.15;
        for (const bar of bars) {
          const seen = still ? 1 : smooth((roll - bar.far) / 0.14);
          if (seen <= 0) {
            continue;
          }
          const end = ARRIVE[bar.voice];
          // The near ones go first
          const go = still
            ? 0
            : ramp(p, end - 0.12 + bar.far * 0.08, end + 0.04 + bar.far * 0.1);
          if (go >= 1) {
            continue;
          }
          const h = mix(bar.h * seen, ticks1.h / 2, go);
          field.fillStyle = ink(
            bar.voice ? VOICE_2 : VOICE_1,
            still ? 0.35 : 0.6
          );
          field.fillRect(
            mix(bar.x, bar.to, go) - pitch * 0.5,
            mix(y0, rows[bar.voice], go * go) - h,
            pitch,
            h * 2
          );
        }
        const power = emerge(frame, down(0.68));
        trail(frame, out[0], [down(0.68), exit[1]], {
          pitch,
          color: VOICE_1,
          power,
        });
        trail(frame, out[1], [down(0.68), exit[1]], {
          pitch,
          color: VOICE_2,
          power,
        });
      },
      light: at =>
        lit(at, enter, center(card), exit, [card.y + card.h * 0.3, foot]),
    };
  },
};
