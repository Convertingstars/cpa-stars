'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

import styles from './Reveal.module.scss';

/*
 * Entrance animations of the old Elementor site ("Motion effects → Entrance animation"):
 * the block stays hidden until it scrolls into view, then plays the animation once (1.25s, Elementor "normal").
 */
export type RevealAnimation = 'fadeIn' | 'fadeInLeft' | 'fadeInRight' | 'fadeInUp';

export default function Reveal({
  animation,
  as: Tag = 'div',
  className,
  children,
}: {
  animation: RevealAnimation;
  /** element to render, e.g. 'li' inside a list */
  as?: 'div' | 'li';
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement & HTMLLIElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag ref={ref} className={`${styles.reveal} ${shown ? `${styles.animated} ${styles[animation]}` : ''} ${className ?? ''}`}>
      {children}
    </Tag>
  );
}
