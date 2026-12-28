'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { ProgressiveMedia } from '@/app/components/ProgressiveMedia';
import { useReducedMotion } from '@/app/hooks/useReducedMotion';

const mediaFrame =
  'relative w-full overflow-hidden rounded-[20px] corner-squircle border border-foreground/10';

// A looping clip on a content page. `src` is the path without the extension:
// `${src}.mp4` and `${src}-poster.webp`. Only the poster renders until the
// client knows the motion preference, which keeps SSR and hydration in sync.
// With reduced motion it gets no video at all and shows its poster.
export function PageVideo({
  src,
  aspectRatio,
  alt,
  caption,
  priority = false,
}: {
  src: string;
  aspectRatio: string;
  alt: string;
  caption: string;
  priority?: boolean;
}) {
  const reducedMotion = useReducedMotion();
  // useReducedMotion starts false and reads the real value in an effect.
  // Wait for this component's own first effect too: by then the motion
  // preference is known and a reduced-motion visitor never gets a <video> or
  // its MP4 request.
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);

  return (
    <figure>
      <div role="img" aria-label={alt}>
        {ready ? (
          <ProgressiveMedia
            videoSrc={reducedMotion ? undefined : `${src}.mp4`}
            imageSrc={`${src}-poster.webp`}
            imageAlt=""
            aspectRatio={aspectRatio}
            sizes="(max-width: 896px) 100vw, 896px"
            priority={priority}
            outline={false}
            className="border border-foreground/10"
          />
        ) : (
          <div className={mediaFrame} style={{ aspectRatio }}>
            <Image
              src={`${src}-poster.webp`}
              alt=""
              fill
              priority={priority}
              sizes="(max-width: 896px) 100vw, 896px"
              className="object-contain"
            />
          </div>
        )}
      </div>
      <figcaption className="mt-3 text-balance text-center text-sm text-surface-dark-muted">
        {caption}
      </figcaption>
    </figure>
  );
}
