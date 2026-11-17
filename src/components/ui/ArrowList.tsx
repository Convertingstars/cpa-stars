import type { ReactNode } from 'react';

import styles from './ArrowList.module.scss';

export function Arrow({ className }: { className?: string }) {
  return (
    <svg className={className} width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path
        d="M1 5.25a.75.75 0 0 0 0 1.5v-1.5Zm10.53 1.28a.75.75 0 0 0 0-1.06L6.76.7a.75.75 0 0 0-1.06 1.06L9.94 6 5.7 10.24a.75.75 0 1 0 1.06 1.06l4.77-4.77ZM1 6.75h10v-1.5H1v1.5Z"
        fill="currentColor"
      />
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
