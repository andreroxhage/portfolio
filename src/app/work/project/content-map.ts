import { lazy, type ComponentType } from 'react';
import type { ProjectMeta } from '@/app/types';

export const projectContentMap: Record<string, ComponentType> = {
  'join-cx': lazy(() => import('./[slug]/content/join-cx')),
  varv: lazy(() => import('./[slug]/content/varv')),
  transcript: lazy(() => import('./[slug]/content/transcript')),
  'ai-for-interrogation-analysis': lazy(
    () => import('./[slug]/content/ai-for-interrogation-analysis')
  ),
  'ai-as-a-second-opinion': lazy(
    () => import('./[slug]/content/ai-as-a-second-opinion')
  ),
};

export const projectContentSlugs = Object.keys(projectContentMap);

// A page of its own header, in place of the shared one for pages that
// open with a film.
export const projectHeroMap: Record<
  string,
  ComponentType<{ project: ProjectMeta }>
> = {
  transcript: lazy(() => import('./[slug]/content/TranscriptHero')),
  varv: lazy(() => import('./[slug]/content/VarvHero')),
};
