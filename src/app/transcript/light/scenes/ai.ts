// Every transcript in the project is a line of light coming down the plate, and
// the card holds the gate. Off stops all of them. Anonymized lets the copies
// through, without the names. All lets everything through.
import type { Point, Rgb, Scene } from '../types';
import {
  VOICE_1,
  VOICE_2,
  WARM,
  center,
  clamp,
  flow,
  glow,
  gutters,
  hash,
  ink,
  mix,
  passed,
  ramp,
  route,
  trail,
} from '../shapes';
import { lit as follow } from './hold';

/** Which transcripts have a copy: about half, and never three alike in a row */
const COPIED = [true, false, true, true, false, false, true, false];

interface Word {
  y: number;
  h: number;
  /** The colour of a name. Other words have none. */
  name?: Rgb;
}
interface Transcript {
  x: number;
  /** It has an anonymized copy, and that is what an app reads on Anonymized */
  copied: boolean;
  words: Word[];
}

export const ai: Scene = {
  id: 'ai',
  wants: ['ai'],
  stage({ view, grid, rects: { ai: card }, enter, exit }) {
    const { pitch } = grid;
    const { phone, w: width } = view;
    const [cx] = center(card);
    const thick = pitch * 0.9;
    // The first holes under the card
    const gate = grid.row(card.y + card.h + pitch * 1.5);
    const above = gate - card.y + (phone ? 40 : 150);
    const below = phone ? 150 : 250;

    let seed = 11;
    const next = () => hash(seed++);
    const step = pitch * 4;
    const transcripts: Transcript[] = [];
    for (let x = pitch / 2; x - step / 2 < width; x += step) {
      const words: Word[] = [];
      // Measured from the gate, so the first word below it starts at the gate
      let y = -above - next() * 40;
      while (y < below) {
        const name = next() > 0.76;
        const h = Math.floor(name ? 4 + next() * 3 : 3 + next() * 6) * pitch;
        const top = y < 0 && y + h > 0 ? 0 : y;
        words.push({
          y: grid.row(gate + top) + pitch / 2,
          h,
          name: name ? (next() > 0.5 ? VOICE_1 : VOICE_2) : undefined,
        });
        y = top + h + pitch * 2;
      }
      transcripts.push({
        x,
        copied: COPIED[transcripts.length % COPIED.length],
        words,
      });
    }

    const { right } = gutters(width);
    const into = phone
      ? route([enter, [right, enter[1] + 30], [right, gate]], 24)
      : flow([enter, [cx, card.y], [cx, gate]]);
    const from: Point = [phone ? right : cx, gate];
    const turn = mix(gate, exit[1], 0.55);
    const out = route(
      [from, [from[0], turn], [exit[0], turn], exit],
      phone ? 24 : 60
    );

    return {
      draw(frame) {
        const { field, at, still, state } = frame;
        const { reads = 1 } = state;
        const copies = clamp(reads);
        const all = clamp(reads - 1);
        trail(frame, out, [gate, exit[1]], { pitch, power: passed(reads) });

        // They light up as the light gets to the card and dim when it has left
        const come = ramp(at, card.y - 120, card.y + 60);
        const pour = ramp(at, gate - 190, gate - 50);
        const gone = still ? 0.55 : ramp(at, gate + 60, exit[1]);
        const lit = mix(0.7, 0.14, gone);
        const reach = come * width;
        // The gate stays, dimmer than the light that goes on
        const rest = mix(0.06, 0.2, passed(reads));
        for (const { x, copied, words } of transcripts) {
          const near = ramp(reach - Math.abs(x - cx), 0, 200);
          if (near === 0) {
            continue;
          }
          const open = copied ? copies : all;
          for (const { y, h, name } of words) {
            if (y < gate) {
              const height = 1 - clamp((gate - y) / above);
              const color = name ?? WARM;
              field.fillStyle = ink(
                color,
                near * lit * height * (name ? 1.2 : 0.8)
              );
              field.fillRect(
                x - thick / 2,
                y,
                thick,
                Math.min(h, gate - y) - pitch * 0.1
              );
              continue;
            }
            // What is let through runs out from the gate
            const depth = (y - gate) / below;
            const alpha =
              ramp(open * pour * 1.6, depth, depth + 0.6) *
              lit *
              (1 - depth) *
              1.35;
            if (alpha < 0.01) {
              continue;
            }
            if (!name) {
              field.fillStyle = ink(WARM, alpha);
              field.fillRect(x - thick / 2, y, thick, h);
              continue;
            }
            field.fillStyle = ink(WARM, alpha * (1 - all) * 0.6);
            field.fillRect(x - thick / 2, y + h / 2 - pitch / 2, thick, pitch);
            field.fillStyle = ink(name, alpha * all * 1.4);
            field.fillRect(x - thick / 2, y, thick, h);
          }
          // The gate, open where a transcript passes
          const hole = open * pitch * 2;
          const bar = (step - hole) / 2;
          field.fillStyle = ink(WARM, near * mix(0.95, rest, gone));
          field.fillRect(x - step / 2, gate - thick / 2, bar, thick);
          field.fillRect(x + step / 2 - bar, gate - thick / 2, bar, thick);
        }
        if (!still) {
          const flood = come * (1 - gone);
          // The light piles up on the gate and doesn't shine past it
          field.save();
          field.beginPath();
          field.rect(0, gate - 400, width, 400);
          field.clip();
          glow(field, cx, gate, width * 0.8, 190, WARM, 0.34 * flood);
          field.restore();
          glow(
            field,
            width / 2,
            gate + below * 0.4,
            width * 0.8,
            below * 1.1,
            WARM,
            0.42 * flood * pour * passed(reads) * copies
          );
        }
        // The glow of the light coming in stops at the gate too
        field.beginPath();
        field.rect(0, enter[1] - 400, width, gate + thick / 2 - enter[1] + 400);
        field.clip();
        trail(frame, into, [enter[1], gate], { pitch });
      },
      light: at =>
        follow(at, enter, center(card), exit, [
          card.y + card.h * 0.5,
          gate + 20,
        ]),
    };
  },
};
