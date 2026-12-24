// Sound as the machine shows it: hills of lit holes on a floor. The hero
// and the conversation share it.
import type { Field, Rgb } from '../types';
import { clamp, hash, ink, mix, smooth } from '../shapes';

const noise = (x: number, seed: number) => {
  const i = Math.floor(x);
  return mix(hash(i + seed), hash(i + 1 + seed), smooth(x - i));
};

/**
 * How loud it is at x, 0 to 1. `beat` moves on with the scroll, and the hills
 * change shape with it.
 */
export function loudness(x: number, beat: number, seed: number) {
  const step = Math.floor(beat);
  const at = (b: number) =>
    noise(x / 118, seed + b * 17) * 0.7 + noise(x / 41, seed + b * 31) * 0.3;
  const level = mix(at(step), at(step + 1), smooth(beat - step));
  return clamp((level - 0.16) * 1.35);
}

interface Hills {
  /** Where they stand, and how high the loudest gets. Negative hangs down. */
  floor: number;
  height: number;
  width: number;
  pitch: number;
  color: Rgb;
  alpha: number;
}

export function hills(
  field: Field,
  { floor, height, width, pitch, color, alpha }: Hills,
  loud: (x: number) => number,
  /** How lit it is at x, for hills that end before the plate does */
  lit: (x: number) => number = () => 1
) {
  if (alpha < 0.01) {
    return;
  }
  const g = field.createLinearGradient(0, floor, 0, floor - height);
  // Brightest at the floor, so the hills read as dots and not as a slab
  g.addColorStop(0, ink(color, alpha * 0.8));
  g.addColorStop(0.16, ink(color, alpha * 0.46));
  g.addColorStop(0.6, ink(color, alpha * 0.36));
  g.addColorStop(1, ink(color, alpha * 0.5));
  field.save();
  field.fillStyle = g;
  for (let x = 0; x <= width; x += pitch) {
    // Whole rows of holes, so an edge is lit or not
    const rows = Math.max(1, Math.round((loud(x) * Math.abs(height)) / pitch));
    field.globalAlpha = lit(x);
    field.fillRect(
      x - pitch / 2,
      floor,
      pitch,
      -Math.sign(height) * rows * pitch
    );
  }
  field.restore();
}
