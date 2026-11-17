import type { Metadata } from 'next';
import Image from 'next/image';

import { getPost, getPostSlugs } from '@/lib/content';
import { pageMetadata } from '@/lib/seo';
import s from './post.module.scss';

// Blog articles live at the site root, with their old WordPress URLs.
export const dynamicParams = false;

export function generateStaticParams() {
  return getPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<'/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  const meta = pageMetadata(`/${slug}/`);
  return {
    ...meta,
    openGraph: { ...meta.openGraph, type: 'article', publishedTime: post.date },
  };
}

export default async function PostPage({ params }: PageProps<'/[slug]'>) {
  const { slug } = await params;
  const post = getPost(slug);

  return (
    <article>
      <header className={s.band}>
        <div className={s.bandInner}>
          <h1 className={s.title}>{post.title}</h1>
          <Image
            src={post.image}
            alt=""
            width={post.imageWidth}
            height={post.imageHeight}
            className={s.thumb}
            loading="eager"
          />
        </div>
      </header>
      <time dateTime={post.date} className="sr-only">
        {new Date(post.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
      </time>
      {/* Markdown from src/content/blog (trusted, written by us) */}
      <div className={s.body} dangerouslySetInnerHTML={{ __html: post.html }} />
    </article>
  );
}
