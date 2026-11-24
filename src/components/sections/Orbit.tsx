import Image from 'next/image';
import type { CSSProperties } from 'react';

import Bubbles from '@/components/ui/Bubbles';
import SectionHeading from '@/components/ui/SectionHeading';
import styles from './Orbit.module.scss';

type Img = { src: string; width: number; height: number };
export type OrbitItem = { title: string; text?: string };

// Dark section with a composite "orbit" picture: a character in the middle and the item labels
// painted around an arc (traffic sources, "What do we offer", "Why us").
// The painted labels are unreadable on phones, so the same items are also rendered as HTML:
// visually hidden on tablet/desktop (still read by screen readers and search engines),
// a normal list on mobile.
export default function Orbit({
  eyebrow,
  title,
  image,
  mobileImage,
  items,
  pull = 10.6,
  overhang = 0,
  full,
  bubbles = 'darkAlt',
}: {
  eyebrow: string;
  title: string;
  image: Img;
  /** Simplified picture (no painted labels) shown under the list on mobile */
  mobileImage?: Img;
  /** Readable list of the labels painted on the picture; leave out to render none */
  items?: OrbitItem[];
  /** How far (in % of the image width) the picture slides up under the heading: its top is empty */
  pull?: number;
  /** Part of the image height (0..1) that hangs below the section, e.g. feet over the next section */
  overhang?: number;
  /** Edge-to-edge picture (it has its own dark background) */
  full?: boolean;
  bubbles?: 'dark' | 'darkAlt' | 'traffic' | 'offer' | 'why';
}) {
  const mediaStyle = {
    '--pull': `${pull}%`,
    '--overhang': `${((overhang * image.height) / image.width) * 100}%`,
  } as CSSProperties;

  return (
    <section className={`${styles.orbit} ${full ? styles.full : ''} ${mobileImage ? styles.hasMobileImage : ''}`}>
      <div className={styles.clip}>
        <Bubbles preset={bubbles} />
      </div>
      <div className={`container ${styles.head}`}>
        <SectionHeading eyebrow={eyebrow} title={title} tone="dark" align="center" className={styles.heading} />
      </div>
      {items?.length ? (
        <ul
          className={`${styles.items} ${items.some((i) => i.text) ? styles.cards : ''}`}
          style={{ '--rows': Math.ceil(items.length / 2) } as CSSProperties}
        >
          {items.map((item) => (
            <li key={item.title}>
              {item.text ? <h3>{item.title}</h3> : item.title}
              {item.text ? <p>{item.text}</p> : null}
            </li>
          ))}
        </ul>
      ) : null}
      <div className={styles.media} style={mediaStyle}>
        <Image
          src={image.src}
          alt=""
          width={image.width}
          height={image.height}
          sizes={full ? '100vw' : '(max-width: 1440px) 100vw, 1404px'}
          className={styles.image}
        />
        {mobileImage ? (
          <Image
            src={mobileImage.src}
            alt=""
            width={mobileImage.width}
            height={mobileImage.height}
            sizes="100vw"
            className={styles.mobileImage}
          />
        ) : null}
      </div>
    </section>
  );
}
