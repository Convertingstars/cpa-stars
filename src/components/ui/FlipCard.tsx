import Image from 'next/image';
import type { ReactNode } from 'react';

import styles from './FlipCard.module.scss';

type Img = { src: string; width: number; height: number };

// Card that turns over on hover/focus (desktop). On touch screens the back is shown under the image.
export default function FlipCard({
  front,
  backImage,
  title,
  text,
  children,
}: {
  front: Img;
  /** background of the back side (coloured card with a small avatar on top) */
  backImage: string;
  title: string;
  text: string;
  /** action on the back side, e.g. a "Join" button */
  children?: ReactNode;
}) {
  return (
    <div className={styles.card} tabIndex={0}>
      <div className={styles.inner}>
        <div className={styles.front}>
          <Image src={front.src} alt="" width={front.width} height={front.height} sizes="(max-width: 767px) 90vw, 600px" />
          {/* the title is painted on the card image; keep it for screen readers */}
          <span className="sr-only">{title}</span>
        </div>
        <div className={styles.back} style={{ backgroundImage: `url(${backImage})` }}>
          <h3 className={styles.title}>{title}</h3>
          <p>{text}</p>
          {children ? <div className={styles.action}>{children}</div> : null}
        </div>
      </div>
    </div>
  );
}
