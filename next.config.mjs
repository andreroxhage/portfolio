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
  async redirects() {
    return [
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
        destination: '/work/experiment/varv',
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
