'use client';

import Image from 'next/image';
import { useState, type ReactNode } from 'react';

import styles from './FlipCard.module.scss';

type Img = { src: string; width: number; height: number };

// Card that turns over on hover/focus (desktop) and on tap (phones and tablets; tap again to turn it back).
export default function FlipCard({
  front,
  color,
  avatar,
  title,
  text,
  children,
}: {
  front: Img;
  /** colour of the back side */
  color: string;
  /** small round avatar at the top of the back side */
  avatar: string;
  title: string;
  text: string;
  /** action on the back side, e.g. a "Join" button */
  children?: ReactNode;
}) {
  const [flipped, setFlipped] = useState(false);
  return (
    <div
      className={`${styles.card} ${flipped ? styles.flipped : ''}`}
      tabIndex={0}
      // tap to flip on touch screens; with a mouse the card turns on hover / keyboard focus
      onClick={() => {
        if (window.matchMedia('(hover: none)').matches) setFlipped((v) => !v);
      }}
    >
      <div className={styles.inner}>
        <div className={styles.front}>
          <Image src={front.src} alt="" width={front.width} height={front.height} sizes="(max-width: 767px) 90vw, 600px" />
          {/* the title is painted on the card image; keep it for screen readers */}
          <span className="sr-only">{title}</span>
        </div>
        <div className={styles.back} style={{ backgroundColor: color }}>
          <span className={styles.avatar}>
            <Image src={avatar} alt="" width={42} height={42} sizes="42px" />
          </span>
          <h3 className={styles.title}>{title}</h3>
          <p>{text}</p>
          {/* the button inside must not turn the card back */}
          {children ? (
            <div className={styles.action} onClick={(e) => e.stopPropagation()}>
              {children}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
