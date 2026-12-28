import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Standalone static page in public/portfolio/samarjeet-singh. Keep it separate: no links, sitemap or llms.txt entry.
  async rewrites() {
    return [{ source: '/portfolio/samarjeet-singh', destination: '/portfolio/samarjeet-singh/index.html' }];
  },
  async headers() {
    return [{ source: '/portfolio/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] }];
  },
};

export default nextConfig;
