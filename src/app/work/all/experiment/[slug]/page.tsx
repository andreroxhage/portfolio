import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { experimentRegistry } from '@/app/data/experiments';
import ExperimentPageClient from '@/app/work/experiment/[slug]/ExperimentPageClient';

// The hidden experiments' pages, reached from /work/all only. The others live
// at /work/experiment/<slug>.
export const dynamicParams = false;

export function generateStaticParams() {
  return experimentRegistry
    .filter(experiment => experiment.hidden)
    .map(experiment => ({ slug: experiment.experimentSlug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const experiment = experimentRegistry.find(e => e.experimentSlug === slug);

  return {
    title: experiment ? `${experiment.title} | André Roxhage` : undefined,
    robots: { index: false, follow: false },
  };
}

export default async function HiddenExperimentPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const experiment = experimentRegistry.find(e => e.experimentSlug === slug);

  if (!experiment?.hidden) {
    notFound();
  }

  return <ExperimentPageClient slug={slug} />;
}
