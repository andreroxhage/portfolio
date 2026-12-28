import { lazy, type ComponentType } from 'react';
import type { ExperimentMeta } from '@/app/types';

export const experimentContentMap: Record<string, ComponentType> = {
  'malmo-museum-3d-map': lazy(
    () => import('./[slug]/content/malmo-museum-3d-map')
  ),
  readiness: lazy(() => import('./[slug]/content/readiness')),
  'meal-planning-agents': lazy(
    () => import('./[slug]/content/meal-planning-agents')
  ),
  varv: lazy(() => import('./[slug]/content/varv')),
  transcript: lazy(() => import('./[slug]/content/transcript')),
  'spotify-events': lazy(() => import('./[slug]/content/spotify-events')),
  'usability-evaluation-of-microsoft-teams-calendar-feature': lazy(
    () =>
      import('./[slug]/content/usability-evaluation-of-microsoft-teams-calendar-feature')
  ),
  'login-experience-in-vr': lazy(
    () => import('./[slug]/content/login-experience-in-vr')
  ),
};

export const experimentContentSlugs = Object.keys(experimentContentMap);

// A page of its own header, in place of the shared one for pages that
// open with a film.
export const experimentHeroMap: Record<
  string,
  ComponentType<{ experiment: ExperimentMeta }>
> = {
  transcript: lazy(() => import('./[slug]/content/TranscriptHero')),
  varv: lazy(() => import('./[slug]/content/VarvHero')),
};
