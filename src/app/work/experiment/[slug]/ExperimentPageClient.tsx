'use client';
import React, { Suspense } from 'react';
import { motion } from 'framer-motion';
import { experimentRegistry } from '@/app/data/experiments';
import WorkNavigation from '@/app/components/WorkNavigation';
import WorkBreadcrumb from '@/app/components/WorkBreadcrumb';
import {
  DownloadLink,
  RepoCallout,
  RepoHeaderLink,
} from '@/app/components/RepoLink';
import { DURATION, EASING, STAGGER } from '@/app/lib/motion';
import { useReducedMotion } from '@/app/hooks/useReducedMotion';
import {
  experimentContentMap as contentMap,
  experimentHeroMap,
} from '@/app/work/experiment/content-map';

export default function ExperimentPageClient({ slug }: { slug: string }) {
  const reducedMotion = useReducedMotion();
  const experiment = experimentRegistry.find(e => e.experimentSlug === slug);

  if (!experiment) {
    return null;
  }

  const Content = contentMap[slug];
  const Hero = experimentHeroMap[slug];

  return (
    <motion.div
      className="bg-surface-dark min-h-screen"
      initial={reducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: DURATION.MEDIUM, ease: EASING.ENTER }}
    >
      {Hero ? (
        <Suspense fallback={<div className="min-h-svh" />}>
          <Hero experiment={experiment} />
        </Suspense>
      ) : (
        <header className="max-w-2.5xl mx-auto px-4 w-full flex flex-col justify-start items-start pt-16 pb-10 gap-6">
          <WorkBreadcrumb
            title={experiment.title}
            year={experiment.date}
            tags={experiment.tags}
            backHref={experiment.hidden ? '/work/all' : undefined}
          />
          <div className="flex w-full items-center justify-between gap-4">
            <motion.h1
              className="text-2xl md:text-3xl font-medium tracking-tight leading-tight text-surface-dark-foreground"
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: DURATION.SLOW,
                ease: EASING.ENTER,
                delay: reducedMotion ? 0 : STAGGER.DELAY,
              }}
            >
              {experiment.title}
            </motion.h1>
            {experiment.repoUrl && !experiment.download && (
              <RepoHeaderLink url={experiment.repoUrl} />
            )}
          </div>
          {experiment.download && (
            <div className="flex flex-col gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <DownloadLink
                  href={`/api/download/${slug}`}
                  label={experiment.download.label}
                  appName={experiment.title}
                />
                {experiment.repoUrl && (
                  <RepoHeaderLink url={experiment.repoUrl} />
                )}
              </div>
              <p className="text-sm text-surface-dark-muted">
                {experiment.download.note}
              </p>
            </div>
          )}
        </header>
      )}

      <Suspense
        fallback={
          <div className="max-w-2.5xl mx-auto px-4">
            <div className="h-96 animate-pulse bg-surface-dark-card rounded-[12px] corner-squircle" />
          </div>
        }
      >
        <div className="pb-20">
          {Content ? (
            <Content />
          ) : (
            <div className="max-w-2.5xl mx-auto px-4 text-surface-dark-muted py-20">
              <p className="text-lg mb-4">
                {experiment.previewSubtitle || experiment.subtitle}
              </p>
              <p className="text-sm text-surface-dark-muted">
                Content coming soon.
              </p>
            </div>
          )}
          {experiment.repoUrl && <RepoCallout url={experiment.repoUrl} />}
        </div>
      </Suspense>

      <WorkNavigation currentSlug={slug} />
    </motion.div>
  );
}
