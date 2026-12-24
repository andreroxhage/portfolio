// The film wakes and its light leaves it: the plate around it is lit by what it
// shows, brighter for the machine and dimmer for the quiet scenes. On the way
// down, what it heard runs out over the whole plate as hills of light, and they
// gather into one.
// Nothing but the film and its light moves before the first scroll.
import type { Rgb, Scene } from '../types';
import {
  WARM,
  flow,
  glow,
  gutters,
  head,
  mix,
  ramp,
  route,
  smooth,
  trail,
} from '../shapes';
import { hills, loudness } from './sound';

const SECONDS = 2.8;
/** The light of the Stop button and the level meter, right under them */
const CORAL: Rgb = [226, 150, 122];

export const hero: Scene = {
  id: 'hero',
  wants: ['machine'],
  once: { at: 0, seconds: SECONDS },
  stage({ view, grid, rects: { machine: m }, enter, exit }) {
    const { pitch } = grid;
    const { left } = gutters(view.w);
    // The hills stand clear of the film's controls, 48 px under its foot
    const foot = m.y + m.h;
    const floor =
      grid.row(
        view.phone
          ? exit[1] - 44
          : Math.max(mix(enter[1], exit[1], 0.5), foot + 96)
      ) +
      pitch / 2;
    const run = floor - pitch / 2;
    // On a phone the text is under the machine, so the light goes round it.
    // On a short, wide screen they stand side by side.
    const under = view.phone && m.x < view.w * 0.3;
    const line = under
      ? route([enter, [left, enter[1]], [left, run], [exit[0], run], exit], 24)
      : flow([enter, exit]);
    const height = view.phone ? 48 : Math.min(76, floor - foot - 48);
    const machineX = m.x + m.w * 0.56;

    return {
      draw(frame) {
        const { field, once, at, still, state } = frame;
        // What the film gives now, from parts/Film.tsx
        const { film = 1, coral = 1 } = state;
        const t = once * SECONDS;
        // The light behind the film, once, and what stays of it
        const flood = smooth(t / 0.9) * (1 - 0.86 * smooth((t - 0.9) / 1.9));
        glow(
          field,
          machineX,
          m.y + m.h * 0.5,
          view.w * 1.05,
          view.w * 0.7,
          WARM,
          flood * 0.58 * film
        );
        glow(
          field,
          machineX,
          m.y + m.h * 0.88,
          m.w * 0.44,
          m.h * 0.26,
          CORAL,
          0.3 * ramp(t, 0.4, 1.6) * coral
        );

        // Where a tall screen opens past the machine, the light runs to there
        const now = mix(enter[1], at, ramp(t, 0.6, SECONDS));
        // Scrolling spreads the hills from the machine, then gathers them
        const wake = still ? 0.4 : ramp(now, mix(enter[1], floor, 0.25), floor);
        const spread = (still ? 1 : wake) * view.w * 1.3;
        const gather = still ? 0 : ramp(now, floor, exit[1] + 10);
        const middle = mix(machineX, exit[0], gather);
        const reach = mix(spread, pitch * 2, gather);
        const beat = still ? 0.5 : at / 150;
        const near = (x: number) =>
          1 - smooth(Math.abs(x - middle) / Math.max(1, reach));
        hills(
          field,
          {
            floor,
            height: height * mix(0.5, 1, wake) * (1 - gather * 0.7),
            width: view.w,
            pitch,
            color: WARM,
            alpha: 0.6 * wake * (1 - gather * 0.75),
          },
          x => loudness(x, beat, 3) * near(x),
          near
        );
        // Close to the film the light is as strong as the film, and over text it
        // stays low until it is past it. Then it is its own.
        const away = still
          ? 1
          : ramp(now, mix(enter[1], run, under ? 0.6 : 0.2), run);
        // It gathers under the film from the first scroll, before it leaves
        const up = still
          ? 1
          : ramp(t, 0.6, 1.6) * ramp(at, enter[1] - 90, enter[1]);
        const power = up * mix(mix(0.4, 1, film) * (under ? 0.45 : 1), 1, away);
        if (!still && at < enter[1]) {
          head(frame, enter, power);
        }
        trail({ ...frame, at: Math.min(now, at) }, line, [enter[1], exit[1]], {
          pitch,
          power,
        });
      },
    };
  },
};
