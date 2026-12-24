// The scenes in page order. Each has one owner file, named after its section's
// data-scene.
import type { Scene } from '../types';
import { hero } from './hero';
import { who } from './who';
import { named } from './named';
import { projects } from './projects';
import { mac } from './mac';
import { anonymize } from './anonymize';
import { ai } from './ai';
import { questions } from './questions';
import { finale } from './finale';

export const SCENES: Scene[] = [
  hero,
  who,
  named,
  projects,
  mac,
  anonymize,
  ai,
  questions,
  finale,
];
