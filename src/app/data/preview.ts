import { projectRegistry } from '@/app/data/projects';
import { experimentRegistry } from '@/app/data/experiments';
import {
  experimentHref,
  type GalleryItem,
  type ProjectMeta,
} from '@/app/types';

// The work shown on the home page: projects and experiments not opted out
// with `showInPreview: false` or hidden, in `order`. The desktop hover grid and the
// mobile list both read this, so they always show the same items.
export const previewGallery: GalleryItem[] = [
  ...projectRegistry,
  ...experimentRegistry,
]
  .filter(
    item =>
      item.showInPreview !== false &&
      !(item.type === 'experiment' && item.hidden)
  )
  .sort((a, b) => a.order - b.order);

export function galleryHref(item: GalleryItem): string {
  return item.type === 'project'
    ? `/work/project/${item.projectSlug}`
    : experimentHref(item);
}

// Projects only, for the mobile home list
export const previewProjects = previewGallery.filter(
  (item): item is ProjectMeta => item.type === 'project'
);
