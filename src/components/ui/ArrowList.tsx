import type { ReactNode } from 'react';

import styles from './ArrowList.module.scss';

export function Arrow({ className }: { className?: string }) {
  return (
    <svg className={className} width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
      <path d="M1 6.5h11M6.5 1l5.5 5.5L6.5 12" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// List with purple arrows ("For Webmasters", "Advantages of working with…").
export default function ArrowList({ items, size = 'md' }: { items: ReactNode[]; size?: 'sm' | 'md' }) {
  return (
    <ul className={`${styles.list} ${styles[size]}`}>
      {items.map((item, i) => (
        <li key={i}>
          <Arrow className={styles.arrow} />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
