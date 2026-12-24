// Registry types for the split data layer

export interface ProjectMeta {
  projectSlug: string;
  title: string;
  subtitle: string;
  previewSubtitle?: string;
  showInPreview?: boolean;
  date: string;
  image?: string;
  imageAlt?: string;
  videoIdentifier?: string;
  posterImage?: string;
  imageFader?: string[];
  intervalTime?: number;
  roundedCorners?: boolean;
  tags?: string[];
  order: number;
  type: 'project';
  /** Title colour in dark mode (and the fallback for light mode) */
  titleColor?: string;
  subtitleColor?: string;
  /** Title colour in light mode. Each must reach 3:1 on its theme's surface */
  titleColorLight?: string;
  subtitleColorLight?: string;
}

export interface ExperimentMeta {
  id: string;
  experimentSlug: string;
  title: string;
  subtitle: string;
  previewSubtitle?: string;
  showInPreview?: boolean;
  // Left out of /work, the prev/next links and the sitemap, and its page is a
  // 404 at /work/experiment/<slug>. /work/all lists it, and its page opens
  // at /work/all/experiment/<slug> (noindex).
  hidden?: boolean;
  date: string;
  image?: string;
  imageAlt?: string;
  videoIdentifier?: string;
  posterImage?: string;
  imageFader?: string[];
  intervalTime?: number;
  roundedCorners?: boolean;
  tags?: string[];
  // Public source code, linked from the page header and footer
  repoUrl?: string;
  // The app's own page, linked from the page header
  siteUrl?: string;
  // An app to download: the header gets a primary Download button that
  // fetches the newest release .zip of repoUrl via /api/download/<slug>
  download?: {
    label: string;
    // Requirements line under the button
    note: string;
  };
  order: number;
  type: 'experiment';
}

export type GalleryItem = ProjectMeta | ExperimentMeta;

export interface WritingMeta {
  writingSlug: string;
  title: string;
  subtitle: string;
  date: string;
  url?: string;
  tags?: string[];
  order: number;
  type: 'writing';
}

// Unified item type consumed by ProjectsGrid and its children
export interface GridItem {
  id: string;
  title: string;
  subtitle: string;
  previewSubtitle?: string;
  image?: string;
  imageAlt?: string;
  videoIdentifier?: string;
  posterImage?: string;
  imageFader?: string[];
  intervalTime?: number;
  roundedCorners?: boolean;
  order: number;
  href?: string;
  titleColor?: string;
  subtitleColor?: string;
  titleColorLight?: string;
  subtitleColorLight?: string;
}

export function galleryItemToGridItem(item: GalleryItem): GridItem {
  if (item.type === 'project') {
    return {
      id: item.projectSlug,
      title: item.title,
      subtitle: item.subtitle,
      previewSubtitle: item.previewSubtitle,
      image: item.image,
      imageAlt: item.imageAlt,
      videoIdentifier: item.videoIdentifier,
      posterImage: item.posterImage,
      imageFader: item.imageFader,
      intervalTime: item.intervalTime,
      roundedCorners: item.roundedCorners,
      order: item.order,
      href: `/work/project/${item.projectSlug}`,
      titleColor: item.titleColor,
      subtitleColor: item.subtitleColor,
      titleColorLight: item.titleColorLight,
      subtitleColorLight: item.subtitleColorLight,
    };
  }
  return {
    id: item.experimentSlug,
    title: item.title,
    subtitle: item.subtitle,
    previewSubtitle: item.previewSubtitle,
    image: item.image,
    imageAlt: item.imageAlt,
    videoIdentifier: item.videoIdentifier ?? item.id,
    posterImage: item.posterImage,
    imageFader: item.imageFader,
    intervalTime: item.intervalTime,
    roundedCorners: item.roundedCorners,
    order: item.order,
    href: experimentHref(item),
  };
}

// Where an experiment's page lives: hidden ones only under /work/all
export function experimentHref(item: ExperimentMeta): string {
  return item.hidden
    ? `/work/all/experiment/${item.experimentSlug}`
    : `/work/experiment/${item.experimentSlug}`;
}
