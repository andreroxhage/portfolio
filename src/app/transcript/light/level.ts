// How strong the light is on its way down the page. One curve for the whole
// page: it swells where something happens, and nearly goes out before the next.
// 1 is the light as the scenes draw it.
import { clamp, mix, smooth } from './shapes';

/** Where a scene takes over the light, and its [progress, level] on the way */
type Part = readonly [
  id: string,
  start: number,
  ...keys: (readonly [progress: number, level: number])[],
];

/** The last word: the arrow is the brightest thing on the page */
const END = 1.6;
const CURVE: Part[] = [
  ['hero', 1, [0.5, 1.2]],
  // Up for the first voice, down, and up for the last
  ['who', 0.6, [0.3, 1.25], [0.5, 0.8], [0.7, 1.15]],
  ['named', 0.55, [0.3, 1.25], [0.52, 0.7], [0.78, 0.9]],
  // Nearly dark, until the folders fill
  [
    'projects',
    0.14,
    [0.05, 0.14],
    [0.28, 1.1],
    [0.46, 1.45],
    [0.66, 1],
    [0.85, 0.75],
  ],
  // The same light in less room
  ['mac', 0.42, [0.22, 0.9], [0.52, 1.4], [0.8, 0.7]],
  ['anonymize', 0.42, [0.35, 1.3], [0.75, 0.6]],
  ['ai', 0.5, [0.5, 1.25], [0.78, 0.65]],
  // Low and calm, then one breath along the line under the last question
  ['questions', 0.75, [0.5, 0.65], [0.8, 1.1]],
  ['finale', 0.4, [0.1, 0.4], [0.6, 1.2]],
];

const KEYS = new Map(
  CURVE.map(([id, start, ...keys], i) => [
    id,
    // Each part ends where the next one starts, so there is no step at a joint
    [[0, start], ...keys, [1, CURVE[i + 1]?.[1] ?? END]] as const,
  ])
);

export function levelAt(id: string, at: number) {
  const progress = clamp(at);
  const keys = KEYS.get(id);
  if (!keys) {
    return 1;
  }
  const i = Math.max(
    1,
    keys.findIndex(([p]) => p >= progress)
  );
  const [[p0, a], [p1, b]] = [keys[i - 1], keys[i]];
  return mix(a, b, smooth((progress - p0) / (p1 - p0)));
}
