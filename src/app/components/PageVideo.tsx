'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { ProgressiveMedia } from '@/app/components/ProgressiveMedia';
import { useTheme } from '@/app/contexts/ThemeContext';
import { useReducedMotion } from '@/app/hooks/useReducedMotion';
import { cn } from '@/lib/utils';

const mediaFrame =
  'relative w-full overflow-hidden rounded-[20px] corner-squircle border border-foreground/10';

// One entry per theme. The .dark class on <html> hides the other.
const themeVariants = [
  { theme: 'light', className: 'dark:hidden' },
  { theme: 'dark', className: 'hidden dark:block' },
] as const;

type Theme = (typeof themeVariants)[number]['theme'];

// A looping clip on a content page. `src` is the path without the theme
// suffix or extension: `${src}.mp4` and `${src}-poster.webp`, or with
// `themed`, `${src}-light.mp4` and so on. Until the client knows the theme,
// only posters render (one per theme for a themed clip, and the .dark class
// hides the other), which keeps SSR and hydration in sync without a flash.
// After that, only the active theme's ProgressiveMedia mounts, so only one
// MP4 downloads. With reduced motion it gets no video at all and shows its
// poster.
export function PageVideo({
  src,
  themed = false,
  aspectRatio,
  alt,
  caption,
  priority = false,
}: {
  src: string;
  themed?: boolean;
  aspectRatio: string;
  alt: string;
  caption: string;
  priority?: boolean;
}) {
  const { resolvedTheme, mounted } = useTheme();
  const reducedMotion = useReducedMotion();
  // useReducedMotion starts false and reads the real value in an effect.
  // Content pages load lazily, after the theme has mounted, so wait for this
  // component's own first effect too: by then the motion preference is known
  // and a reduced-motion visitor never gets a <video> or its MP4 request.
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const file = (theme: Theme) => `${src}${themed ? `-${theme}` : ''}`;
  const active = file(resolvedTheme);
  const posters = themed ? themeVariants : [themeVariants[0]];

  return (
    <figure>
      <div role="img" aria-label={alt}>
        {mounted && ready ? (
          <ProgressiveMedia
            key={active}
            videoSrc={reducedMotion ? undefined : `${active}.mp4`}
            imageSrc={`${active}-poster.webp`}
            imageAlt=""
            aspectRatio={aspectRatio}
            sizes="(max-width: 896px) 100vw, 896px"
            priority={priority}
            outline={false}
            className="border border-foreground/10"
          />
        ) : (
          posters.map(({ theme, className }) => (
            <div
              key={theme}
              className={cn(mediaFrame, themed && className)}
              style={{ aspectRatio }}
            >
              <Image
                src={`${file(theme)}-poster.webp`}
                alt=""
                fill
                priority={priority}
                sizes="(max-width: 896px) 100vw, 896px"
                className="object-contain"
              />
            </div>
          ))
        )}
      </div>
      <figcaption className="mt-3 text-balance text-center text-sm text-surface-dark-muted">
        {caption}
      </figcaption>
    </figure>
  );
}
