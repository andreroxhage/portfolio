import React from 'react';
import {
  IconArrowUpRight,
  IconBrandGithub,
  IconDownload,
} from '@tabler/icons-react';
import { cn } from '@/lib/utils';

// "github.com/owner/repo" -> "owner/repo"
export function repoPath(url: string) {
  return url
    .replace(/^https?:\/\/(www\.)?github\.com\//, '')
    .replace(/\/$/, '');
}

// outline, not ring: the unlayered .shadow-soft-edge box-shadow overrides ring utilities
const focusRing =
  'outline-none focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring';

// Compact link that sits next to the page title. Icon-only on small
// screens, where the title needs the width; the full callout at the
// bottom of the page always carries the label.
export function RepoHeaderLink({
  url,
  className,
}: {
  url: string;
  className?: string;
}) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Source code on GitHub (${repoPath(url)}), opens in a new tab`}
      className={cn(
        'group inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-1.5 rounded-[12px] corner-squircle border border-transparent shadow-soft-edge px-3 text-sm font-medium tracking-tight',
        'text-primary-800 dark:text-primary-500 hover:text-primary-900 dark:hover:text-primary-400 hover:bg-surface-dark-elevated transition-colors duration-200',
        focusRing,
        className
      )}
    >
      <IconBrandGithub size={20} stroke={1.5} aria-hidden />
      <span className="hidden sm:inline">GitHub</span>
      <IconArrowUpRight
        size={16}
        stroke={1.5}
        aria-hidden
        className="hidden sm:inline transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none"
      />
    </a>
  );
}

// Primary action under an experiment title: downloads the newest release
// through /api/download/<slug>. A plain <a>: the route answers with a
// redirect to a file, not a page Next.js can route to.
export function DownloadLink({
  href,
  label,
  appName,
  className,
}: {
  href: string;
  label: string;
  appName: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      aria-label={`${label} (${appName}, zip)`}
      className={cn(
        'group inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-[12px] corner-squircle bg-primary px-4 py-2 font-medium tracking-tight text-primary-foreground hover:bg-primary-hover transition-colors duration-200',
        focusRing,
        className
      )}
    >
      <IconDownload
        size={20}
        stroke={1.5}
        aria-hidden
        className="transition-transform duration-200 group-hover:translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none"
      />
      {label}
    </a>
  );
}

// End-of-page callout: the natural next step after reading how it works.
export function RepoCallout({ url }: { url: string }) {
  const path = repoPath(url);

  return (
    <aside aria-label="Source code" className="max-w-2.5xl mx-auto px-4">
      <div className="flex flex-col gap-4 rounded-[20px] corner-squircle border border-transparent shadow-soft-edge bg-surface-dark-card p-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-center gap-3">
          <IconBrandGithub
            size={24}
            stroke={1.5}
            aria-hidden
            className="shrink-0 text-surface-dark-foreground"
          />
          <div className="min-w-0">
            <p className="text-sm text-surface-dark-muted">
              The code is open source
            </p>
            <p className="truncate font-medium tracking-tight text-surface-dark-foreground">
              {path}
            </p>
          </div>
        </div>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            'group inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-[8px] corner-squircle bg-primary px-4 py-2 font-medium tracking-tight text-primary-foreground hover:bg-primary-hover transition-colors duration-200',
            focusRing
          )}
        >
          View on GitHub
          <IconArrowUpRight
            size={16}
            stroke={1.5}
            aria-hidden
            className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none"
          />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </div>
    </aside>
  );
}
