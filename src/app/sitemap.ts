import type { MetadataRoute } from 'next';

import { getPosts } from '@/lib/content';
import { SITE_URL } from '@/lib/seo';

// Main pages first, then the blog articles (with their publish date) and the legal pages.
const PAGES: { path: string; priority: number }[] = [
  { path: '/', priority: 1 },
  { path: '/services/', priority: 0.8 },
  { path: '/web-development/', priority: 0.8 },
  { path: '/registration/', priority: 0.8 },
  { path: '/contact-us/', priority: 0.7 },
  { path: '/blog/', priority: 0.7 },
];

const LEGAL = ['/term-and-conditions/', '/privacy-policy/', '/cookie-policy/', '/refund-policy/'];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...PAGES.map(({ path, priority }) => ({ url: `${SITE_URL}${path}`, changeFrequency: 'monthly' as const, priority })),
    ...getPosts().map((post) => ({
      url: `${SITE_URL}/${post.slug}/`,
      lastModified: new Date(post.date),
      changeFrequency: 'yearly' as const,
      priority: 0.6,
    })),
    ...LEGAL.map((path) => ({ url: `${SITE_URL}${path}`, changeFrequency: 'yearly' as const, priority: 0.3 })),
  ];
}
