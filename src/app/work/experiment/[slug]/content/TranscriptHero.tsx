'use client';

import { motion } from 'framer-motion';
import type { ExperimentMeta } from '@/app/types';
import WorkBreadcrumb from '@/app/components/WorkBreadcrumb';
import { DownloadLink, RepoHeaderLink } from '@/app/components/RepoLink';
import { DURATION, EASING, STAGGER } from '@/app/lib/motion';
import { useReducedMotion } from '@/app/hooks/useReducedMotion';
import { TranscriptFilm } from './TranscriptFilm';

// The Transcript page's own header (one page only, André 2026-12-17, layout 2
// of the header board): the title and the download in one row, then the
// launch film as large as the first screen allows. The header is as wide as
// the film, capped at the site's 80rem, so the title and the buttons line up
// with its edges and the whole film shows above the fold with room below it.
// 18.5rem is the header above the film plus room for the floating nav below it.
const width = 'max-w-[min(80rem,max(48rem,calc((100svh-18.5rem)*16/9+2rem)))]';

export default function TranscriptHero({
  experiment,
}: {
  experiment: ExperimentMeta;
}) {
  const reducedMotion = useReducedMotion();

  return (
    <header
      className={`${width} mx-auto flex w-full flex-col gap-6 px-4 pt-16 pb-12 md:pb-16`}
    >
      <WorkBreadcrumb
        title={experiment.title}
        year={experiment.date}
        tags={experiment.tags}
      />
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <motion.h1
          className="text-3xl font-medium leading-tight tracking-tight text-surface-dark-foreground md:text-5xl"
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
        {experiment.download && (
          <div className="flex flex-col gap-2 md:items-end">
            <div className="flex flex-wrap items-center gap-2">
              <DownloadLink
                href={`/api/download/${experiment.experimentSlug}`}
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
            {experiment.siteUrl && (
              <a
                href={experiment.siteUrl}
                className="inline-flex min-h-11 items-center text-sm text-primary-800 underline decoration-primary-300 underline-offset-4 outline-none transition-colors duration-200 hover:text-primary-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-ring dark:text-primary-500 dark:hover:text-primary-400"
              >
                {new URL(experiment.siteUrl).host}
              </a>
            )}
          </div>
        )}
      </div>
      {experiment.videoIdentifier && experiment.posterImage && (
        <TranscriptFilm
          videoIdentifier={experiment.videoIdentifier}
          poster={experiment.posterImage}
          alt="The Transcript launch film: a meeting is recorded, transcribed with named speakers, anonymized and summarized, all on the Mac"
        />
      )}
    </header>
  );
}
