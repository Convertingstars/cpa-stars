import type { Metadata } from 'next';
import seo from '@/content/seo.json';

// Titles, descriptions and OG tags migrated from All in One SEO (one entry per URL).
type Entry = {
  title?: string;
  description?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogType?: string;
  ogImage?: string;
};

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://cpa-stars.com').replace(/\/$/, '');

export function pageMetadata(path: string): Metadata {
  const e = (seo as Record<string, Entry>)[path];
  if (!e) return {};
  const canonical = `${SITE_URL}${path}`;
  return {
    title: { absolute: e.title ?? 'CPA Stars' },
    description: e.description,
    alternates: { canonical },
    openGraph: {
      title: e.ogTitle ?? e.title,
      description: e.ogDescription ?? e.description,
      url: canonical,
      siteName: 'CPA Stars',
      locale: 'en_US',
      type: e.ogType === 'article' ? 'article' : 'website',
    },
    twitter: { card: 'summary_large_image' },
  };
}
