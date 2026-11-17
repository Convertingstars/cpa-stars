import Image from 'next/image';
import type { ReactNode } from 'react';

import Bubbles from '@/components/ui/Bubbles';
import styles from './Hero.module.scss';

type Img = { src: string; width: number; height: number; alt?: string };

// Dark page hero: big title on the left, 3D character on the right, pink glow and bubbles.
export default function Hero({
  title,
  seoTitle,
  lead,
  leadStyle = 'dash',
  image,
  size = 'xl',
  center,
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
  children?: ReactNode;
}) {
  const Title = seoTitle ? 'div' : 'h1';
  return (
    <section className={`${styles.hero} ${center ? styles.center : ''} ${image ? '' : styles.noImage}`}>
      <Bubbles preset={center ? 'compact' : 'hero'} />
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
              sizes="(max-width: 767px) 90vw, 560px"
              loading="eager"
              fetchPriority="high"
            />
          </div>
        ) : null}
      </div>
    </section>
  );
}
