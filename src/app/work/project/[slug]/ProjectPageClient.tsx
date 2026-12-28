'use client';
import React, { Suspense } from 'react';
import { motion } from 'framer-motion';
import { projectRegistry } from '@/app/data/projects';
import WorkNavigation from '@/app/components/WorkNavigation';
import ProjectHeader from '@/app/components/ProjectHeader';
import { RepoCallout } from '@/app/components/RepoLink';
import {
  projectContentMap as contentMap,
  projectHeroMap,
} from '@/app/work/project/content-map';

export default function ProjectPageClient({ slug }: { slug: string }) {
  const project = projectRegistry.find(p => p.projectSlug === slug);

  if (!project) {
    return null;
  }

  const Content = contentMap[slug];
  const Hero = projectHeroMap[slug];

  return (
    <motion.div
      id="header"
      className="bg-surface-dark min-h-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >
      {Hero ? (
        <Suspense fallback={<div className="min-h-svh" />}>
          <Hero project={project} />
        </Suspense>
      ) : (
        <ProjectHeader project={project} />
      )}

      <Suspense
        fallback={
          <div className="max-w-4xl mx-auto px-4">
            <div className="h-96 animate-pulse bg-surface-dark-card rounded-[12px] corner-squircle" />
          </div>
        }
      >
        <div className="pb-16">
          {Content ? (
            <Content />
          ) : (
            <div className="max-w-2.5xl mx-auto px-4 text-surface-dark-muted text-center py-20">
              Content coming soon.
            </div>
          )}
          {project.repoUrl && <RepoCallout url={project.repoUrl} />}
        </div>
      </Suspense>

      <WorkNavigation currentSlug={slug} />
    </motion.div>
  );
}
