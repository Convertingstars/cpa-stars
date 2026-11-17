import Image from 'next/image';
import Link from 'next/link';

import Hero from '@/components/sections/Hero';
import { getPosts } from '@/lib/content';
import { pageMetadata } from '@/lib/seo';
import s from './blog.module.scss';

export const metadata = pageMetadata('/blog/');

export default function BlogPage() {
  const [latest, ...rest] = getPosts();

  return (
    <>
      <Hero
        seoTitle="CPA Stars affiliate network blog articles"
        title="Blog"
        size="xxl"
        image={{ src: '/images/2025/02/Group-80319-scaled.webp', width: 2560, height: 2426 }}
      />

      <section className={s.posts} aria-label="Articles">
        <div className={`container ${s.grid}`}>
          {latest ? (
            <article className={s.latest}>
              <Link href={`/${latest.slug}/`} className={s.link}>
                <Image
                  src={latest.cardImage}
                  alt=""
                  width={latest.cardImageWidth}
                  height={latest.cardImageHeight}
                  sizes="(max-width: 767px) 90vw, 540px"
                  className={s.latestImg}
                />
                <p className={s.label}>The latest</p>
                <h2 className={s.latestTitle}>{latest.title}</h2>
              </Link>
            </article>
          ) : null}

          <ul className={s.list}>
            {rest.map((post) => (
              <li key={post.slug}>
                <Link href={`/${post.slug}/`} className={`${s.link} ${s.card}`}>
                  <Image
                    src={post.cardImage}
                    alt=""
                    width={post.cardImageWidth}
                    height={post.cardImageHeight}
                    sizes="(max-width: 767px) 100vw, 192px"
                    className={s.cardImg}
                  />
                  <div>
                    <h2 className={s.cardTitle}>{post.title}</h2>
                    <p className={s.excerpt}>{post.excerpt}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
