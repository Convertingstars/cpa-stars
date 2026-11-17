'use client';

import { useEffect, useState } from 'react';

import styles from './WordRotator.module.scss';

// "We provide opportunities for long-term partnership / development / business"
export default function WordRotator({ words, interval = 2500 }: { words: string[]; interval?: number }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % words.length), interval);
    return () => clearInterval(t);
  }, [words.length, interval]);

  return (
    <span className={styles.wrap}>
      {/* all words for search engines and screen readers */}
      <span className="sr-only">{words.join(', ')}</span>
      <span className={styles.window} aria-hidden="true">
        {words.map((w, n) => (
          <span key={w} className={`${styles.word} ${n === i ? styles.in : styles.out}`}>
            {w}
          </span>
        ))}
      </span>
    </span>
  );
}
