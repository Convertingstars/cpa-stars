import type { ReactNode } from 'react';

import styles from './SectionHeading.module.scss';

// Small uppercase label ("GLOBAL NETWORK") above a section title.
export default function SectionHeading({
  eyebrow,
  title,
  as: Tag = 'h2',
  tone = 'light',
  align = 'left',
  size = 'md',
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  as?: 'h2' | 'h3';
  tone?: 'light' | 'dark';
  align?: 'left' | 'center';
  size?: 'md' | 'lg';
  className?: string;
}) {
  return (
    <div className={`${styles.wrap} ${styles[tone]} ${styles[align]} ${className ?? ''}`}>
      {eyebrow ? <p className={styles.eyebrow}>{eyebrow}</p> : null}
      <Tag className={`${styles.title} ${styles[size]}`}>{title}</Tag>
    </div>
  );
}
