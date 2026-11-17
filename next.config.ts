import path from 'node:path';
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // WordPress URLs end with a slash (/services/); keep them identical for SEO.
  trailingSlash: true,
  images: {
    // Required since Next.js 16: the only quality the optimizer will produce.
    qualities: [75],
  },
  sassOptions: {
    // Lets every CSS module write `@use 'tokens' as *;`
    loadPaths: [path.join(process.cwd(), 'src/styles')],
  },
  async redirects() {
    return [
      // Old WordPress URLs that should not 404
      { source: '/sample-page/', destination: '/', permanent: true },
      { source: '/terms-and-conditions/', destination: '/term-and-conditions/', permanent: true },
      { source: '/sitemap_index.xml', destination: '/sitemap.xml', permanent: true },
      { source: '/wp-sitemap.xml', destination: '/sitemap.xml', permanent: true },
      { source: '/feed/', destination: '/blog/', permanent: true },
    ];
  },
};

export default nextConfig;
