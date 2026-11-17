'use client';

import { useEffect, useState } from 'react';

import styles from './Preloader.module.scss';

// Full-screen loader like the old site (The Preloader plugin): dark background with the
// animated logo, fades out once the page has loaded.
export default function Preloader() {
  const [state, setState] = useState<'shown' | 'hiding' | 'gone'>('shown');

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const hide = () => {
      timer = setTimeout(() => {
        setState('hiding');
        timer = setTimeout(() => setState('gone'), 600);
      }, 250);
    };
    if (document.readyState === 'complete') hide();
    else window.addEventListener('load', hide, { once: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener('load', hide);
    };
  }, []);

  if (state === 'gone') return null;
  return <div className={`${styles.preloader} ${state === 'hiding' ? styles.hiding : ''}`} aria-hidden="true" />;
}
