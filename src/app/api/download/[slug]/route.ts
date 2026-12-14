import { NextResponse } from 'next/server';
import { experimentRegistry } from '@/app/data/experiments';
import { repoPath } from '@/app/components/RepoLink';

// 302 to the newest release .zip of an experiment's repo. Asset names carry
// the version, so GitHub's releases/latest/download/<name> cannot be used.
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const experiment = experimentRegistry.find(e => e.experimentSlug === slug);
  if (!experiment?.download || !experiment.repoUrl) {
    return new NextResponse('Not found', { status: 404 });
  }

  const releasesPage = `https://github.com/${repoPath(experiment.repoUrl)}/releases/latest`;

  try {
    // shortcut: no GitHub token; the 1-hour cache keeps us under the 60/hour unauthenticated limit. Add a token if the fallback page shows up in practice.
    const res = await fetch(
      `https://api.github.com/repos/${repoPath(experiment.repoUrl)}/releases/latest`,
      {
        headers: { Accept: 'application/vnd.github+json' },
        next: { revalidate: 3600 },
      }
    );
    if (res.ok) {
      const release = (await res.json()) as {
        assets?: { name: string; browser_download_url: string }[];
      };
      const zip = release.assets?.find(a => a.name.endsWith('.zip'));
      if (zip?.browser_download_url.startsWith('https://github.com/')) {
        return NextResponse.redirect(zip.browser_download_url, 302);
      }
    }
  } catch {
    // Network or JSON failure: fall through to the releases page
  }

  // Never a broken button: the release page always has the zip
  return NextResponse.redirect(releasesPage, 302);
}
