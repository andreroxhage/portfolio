// Quiet: the light passes in the margin. With All it is three strands. Under the
// last question it opens into one low line across the whole plate, then draws
// together over the arrow.
import type { Scene } from '../types';
import {
  VOICE_1,
  VOICE_2,
  WARM,
  clamp,
  glow,
  ink,
  mix,
  passed,
  ramp,
  route,
  trail,
} from '../shapes';

export const questions: Scene = {
  id: 'questions',
  wants: [],
  stage({ view, grid, enter, exit }) {
    const { pitch } = grid;
    // The free band between the last question and the next section
    const low = grid.row(exit[1] - 40);
    const strand = (off: number) =>
      route(
        [
          enter,
          [enter[0] + off, enter[1] + 60],
          [enter[0] + off, low - off],
          [exit[0], low - off],
          exit,
        ],
        44
      );
    const [main, inner, outer] = [strand(0), strand(16), strand(32)];
    const range = [enter[1], exit[1]] as const;
    const corner = mix(enter[1], exit[1], (low - enter[1]) / main.length);

    return {
      draw(frame) {
        const { field, at, still, state } = frame;
        const { reads = 1 } = state;
        const more = clamp(reads - 1);
        const power = passed(reads);
        trail(frame, main, range, { pitch, power });
        // The three add up, so the two beside it stay lower than the main one
        const beside = 0.6 * more;
        if (beside > 0) {
          trail(frame, inner, range, { pitch, color: VOICE_1, power: beside });
          trail(frame, outer, range, { pitch, color: VOICE_2, power: beside });
        }

        // The line runs ahead of the head, out to both edges of the plate
        const widest = mix(corner, exit[1], 0.7);
        const open = still ? 1 : ramp(at, corner - 40, widest);
        const shut = still ? 1 : ramp(at, widest, exit[1] + 60);
        if (open <= 0) {
          return;
        }
        const x = mix(0, exit[0], open);
        const reach = view.w * open;
        // Never brighter than the head that draws it, whatever the choice was
        const light = Math.min(0.62, 0.9 * power) * mix(1, 0.16, shut) * open;
        const line = field.createLinearGradient(x - reach, 0, x + reach, 0);
        line.addColorStop(0, ink(WARM, 0));
        line.addColorStop(0.5, ink(WARM, light));
        line.addColorStop(1, ink(WARM, 0));
        field.fillStyle = line;
        field.fillRect(x - reach, low - pitch / 2, reach * 2, pitch);
        glow(field, x, low, reach * 1.1, 150, WARM, 0.42 * light);
      },
    };
  },
};
