// What a browser tab, a search result and a shared link show for the landing
// page. page.tsx exports this as its metadata.
import type { Metadata } from 'next';
import touchIcon from './touch-icon.png';
import linkPicture from './link-picture.jpg';

const url = 'https://transcript.andreroxhage.com/';
const name = 'Transcript for Mac';
const title = 'Transcript for Mac: turn meetings into text';
// Stands alone in a search result, so it also says what the headline says
const description =
  'Transcript turns client meetings and interviews into text on your Mac, with who said what. Free and open source.';

// The tab icon is icon.png beside this file. It has a fixed address, so
// next.config.mjs can also give it for /favicon.ico on the Transcript host.
export const metadata: Metadata = {
  // The picture and the icons get this host, not the portfolio's
  metadataBase: new URL(url),
  title,
  description: `${description} Needs an M1 Mac or newer and macOS 26 or later.`,
  alternates: { canonical: url },
  icons: {
    icon: [{ url: '/transcript/icon.png', sizes: '32x32', type: 'image/png' }],
    apple: touchIcon.src,
  },
  // The portfolio's web app manifest does not belong to this page
  manifest: null,
  openGraph: {
    title,
    description,
    url,
    siteName: name,
    type: 'website',
    images: [
      {
        url: linkPicture.src,
        width: linkPicture.width,
        height: linkPicture.height,
        alt: 'Turn meetings into transcripts, privately on your Mac. Transcript for Mac.',
      },
    ],
  },
};
