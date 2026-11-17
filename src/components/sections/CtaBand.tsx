import type { ReactNode } from 'react';

import { PopupButton, type PopupName } from '@/components/popup/PopupProvider';
import styles from './CtaBand.module.scss';

// Light band with a big centered sentence and a dark button that opens a request popup.
export default function CtaBand({ title, button, popup }: { title: ReactNode; button: string; popup: PopupName }) {
  return (
    <section className={styles.band}>
      <div className="container">
        <h2 className={styles.title}>{title}</h2>
        <PopupButton popup={popup} className={styles.button}>
          {button}
        </PopupButton>
      </div>
    </section>
  );
}
