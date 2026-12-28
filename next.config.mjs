// The Transcript landing page has its own host name. Everything here matches
// only that host, and is temporary until the domain is checked.
const onTranscriptHost = [
  { type: 'host', value: 'transcript.andreroxhage.com' },
];
const portfolio = 'https://www.andreroxhage.com';

// Portfolio pages asked for on the Transcript host. Files, /api, /_next,
// robots.txt and sitemap.xml are not listed, so they answer on both hosts.
const transcriptRedirects = [
  ...['work', 'projects', 'ideas', 'writing', 'designsystem'].map(section => ({
    source: `/${section}/:path*`,
    destination: `${portfolio}/${section}/:path*`,
  })),
  // The page itself lives at / on this host
  { source: '/transcript', destination: '/' },
].map(rule => ({ ...rule, has: onTranscriptHost, permanent: false }));

/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
        ],
      },
    ];
  },
  async rewrites() {
    return {
      // Before the files, or the portfolio's home page would answer /
      beforeFiles: [
        { source: '/', destination: '/transcript', has: onTranscriptHost },
        // Browsers ask for this on their own, and it is the portfolio's icon
        {
          source: '/favicon.ico',
          destination: '/transcript/icon.png',
          has: onTranscriptHost,
        },
      ],
    };
  },
  async redirects() {
    return [
      // First, so the permanent portfolio redirects below never answer this host
      ...transcriptRedirects,
      {
        source: '/projects',
        destination: '/work',
        permanent: true,
      },
      {
        source: '/projects/:slug',
        destination: '/work/project/:slug',
        permanent: true,
      },
      {
        source: '/ideas',
        destination: '/work',
        permanent: true,
      },
      {
        source: '/ideas/:slug',
        destination: '/work/experiment/:slug',
        permanent: true,
      },
      {
        source: '/work/idea/:slug',
        destination: '/work/experiment/:slug',
        permanent: true,
      },
      {
        source: '/work/experiment/ai-running-coach',
        destination: '/work/project/varv',
        permanent: true,
      },
      {
        source: '/work/experiment/:slug(varv|transcript)',
        destination: '/work/project/:slug',
        permanent: true,
      },
      {
        source: '/writing',
        destination: '/work',
        permanent: true,
      },
      {
        source: '/writing/:slug',
        destination: '/work/writing/:slug',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
