import Image from 'next/image';
import type { ReactNode } from 'react';

import styles from './Hero.module.scss';

type Img = { src: string; width: number; height: number; alt?: string };

/*
 * Background of the hero section on the old site (Elementor): a picture on #26272B plus, on most pages,
 * a pink overlay (Rectangle-1594.png, cover, offset 254px -100px, opacity 0.47).
 *  - banner:  home, blog, services, registration
 *  - web:     web development
 *  - contact: contact us (picture at the bottom, no overlay)
 */
export type HeroBackdrop = 'banner' | 'web' | 'contact';

const BACKDROPS: Record<HeroBackdrop, { src: string; className: string; overlay: boolean }> = {
  banner: { src: '/images/2022/01/banner-BG-01-1-2.png', className: styles.bgCenter, overlay: true },
  web: { src: '/images/2022/01/web_bg.png', className: styles.bgCenter, overlay: true },
  contact: { src: '/images/2025/01/Frame-7.png', className: styles.bgBottom, overlay: false },
};

// Dark page hero: big title on the left, 3D character on the right, background picture and pink overlay.
export default function Hero({
  title,
  seoTitle,
  lead,
  leadStyle = 'dash',
  image,
  size = 'xl',
  center,
  mobileCenter,
  backdrop = 'banner',
  children,
}: {
  /** Big visible title (decorative wording of the old site) */
  title: ReactNode;
  /** Page <h1> for search engines (the old site had the same hidden h1). Without it the title itself is the h1. */
  seoTitle?: string;
  lead?: ReactNode;
  leadStyle?: 'dash' | 'italic';
  image?: Img;
  size?: 'xxl' | 'xl' | 'lg';
  center?: boolean;
  /** Centre the text on phones only */
  mobileCenter?: boolean;
  backdrop?: HeroBackdrop;
  children?: ReactNode;
}) {
  const Title = seoTitle ? 'div' : 'h1';
  const bg = BACKDROPS[backdrop];
  return (
    <section className={`${styles.hero} ${center ? styles.center : ''} ${mobileCenter ? styles.mobileCenter : ''} ${image ? '' : styles.noImage}`}>
      <Image src={bg.src} alt="" fill sizes="100vw" className={`${styles.bg} ${bg.className}`} />
      {bg.overlay && <Image src="/images/2022/01/Rectangle-1594.png" alt="" fill sizes="100vw" className={styles.overlay} />}
      <div className={styles.inner}>
        <div className={styles.text}>
          {seoTitle ? <h1 className="sr-only">{seoTitle}</h1> : null}
          <Title className={`${styles.title} ${styles[size]}`}>{title}</Title>
          {lead ? <p className={`${styles.lead} ${styles[leadStyle]}`}>{lead}</p> : null}
          {children}
        </div>
        {image ? (
          <div className={styles.media}>
            <Image
              src={image.src}
              alt={image.alt ?? ''}
              width={image.width}
              height={image.height}
              sizes="(max-width: 767px) 90vw, 585px"
              loading="eager"
              fetchPriority="high"
            />
          </div>
        ) : null}
      </div>
    </section>
  );
}
