// The conversation is a table with a voice on each side. The light splits, and
// then they take turns: the one who talks rises in low hills on its side,
// the other waits.
import type { Point, Rgb, Scene } from '../types';
import {
  VOICE_1,
  VOICE_2,
  center,
  gutters,
  mix,
  ramp,
  route,
  trail,
} from '../shapes';
import { emerge, lit } from './hold';
import { hills, loudness } from './sound';

/** When each of the three lines is spoken, in parts of the way down.
 *  WhoSaidWhat.module.css lights the lines at the same moments. */
const TURNS = [0.18, 0.4, 0.6, 0.82];
const FADE = 0.07;

export const who: Scene = {
  id: 'who',
  wants: ['who'],
  stage({ view, grid, rects: { who: card }, enter, exit }) {
    const { pitch } = grid;
    const { left, right } = gutters(view.w);
    // The voices run in the first holes round the card
    const side = pitch * 1.75;
    const off = pitch * 1.5;
    const [x1, x2] = view.phone
      ? [left, right]
      : [card.x - side, card.x + card.w + side];
    const top = grid.row(card.y - off);
    const bottom = grid.row(card.y + card.h + off);
    const radius = view.phone ? 24 : 40;
    const height = view.phone ? 52 : 80;
    const down = (p: number) => mix(enter[1], exit[1], p);

    // On a phone the light splits above the text and goes down beside it
    const over: Point[] = view.phone
      ? [enter, [enter[0], enter[1] + 28]]
      : [enter, [enter[0], top]];
    const under: Point[] = [[exit[0], bottom], exit];
    const at0 = over[1][1];
    const first = route([...over, [x1, at0], [x1, top + 1]], radius);
    const second = route(
      [...over, [x2, at0], [x2, bottom], [mix(x2, exit[0], 0.4), bottom]],
      radius
    );
    const back1 = route([[x1, top], [x1, bottom], ...under], radius);
    const back2 = route([[mix(x2, exit[0], 0.4), bottom], ...under], radius);

    return {
      draw(frame) {
        const { field, progress: p, still, at } = frame;
        const turn = (i: number) =>
          ramp(p, TURNS[i] - FADE, TURNS[i] + FADE) *
          (1 - ramp(p, TURNS[i + 1] - FADE, TURNS[i + 1] + FADE));
        const beat = still ? 0.5 : at / 70;
        const voice = (
          talks: number,
          seed: number,
          side: 1 | -1,
          color: Rgb
        ) => {
          const level = still ? 0.45 : talks;
          hills(
            field,
            {
              floor: side > 0 ? top + pitch / 2 : bottom - pitch / 2,
              height: side * height * mix(0.3, 1, level),
              width: view.w,
              pitch,
              color,
              alpha: level * (side > 0 ? 0.4 : 0.9),
            },
            x => loudness(x, beat, seed)
          );
        };
        voice(turn(0) + turn(2), 5, 1, VOICE_1);
        voice(turn(1), 9, -1, VOICE_2);

        trail(frame, first, [enter[1], down(0.2)], { pitch, color: VOICE_1 });
        // The second voice waits low until its turn
        trail(frame, second, [enter[1], down(0.4)], {
          pitch,
          color: VOICE_2,
          power: still
            ? 1
            : mix(1, 0.35, ramp(p, 0.1, 0.18)) +
              0.65 * ramp(p, TURNS[1] - FADE, TURNS[1]),
        });
        const out = emerge(frame, down(0.74));
        trail(frame, back1, [down(0.74), exit[1]], {
          pitch,
          color: VOICE_1,
          power: out,
        });
        trail(frame, back2, [down(0.74), exit[1]], {
          pitch,
          color: VOICE_2,
          power: out * (still ? 1 : mix(0.35, 1, ramp(p, 0.75, 0.89))),
        });
      },
      light: at =>
        lit(at, enter, center(card), exit, [card.y + card.h * 0.4, down(0.74)]),
    };
  },
};
