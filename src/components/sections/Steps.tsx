import Bubbles from '@/components/ui/Bubbles';
import SectionHeading from '@/components/ui/SectionHeading';
import styles from './Steps.module.scss';

// Dark section with numbered items 01, 02, ... in two columns ("How Cpa Stars works").
export default function Steps({ eyebrow, title, items }: { eyebrow?: string; title: string; items: string[] }) {
  return (
    <section className={styles.steps}>
      <span className={styles.glow} aria-hidden="true" />
      <Bubbles preset="steps" />
      <div className={`container ${styles.inner}`}>
        <SectionHeading eyebrow={eyebrow} title={title} tone="dark" align="center" />
        <ol className={styles.list}>
          {items.map((text, i) => (
            <li key={i}>
              <span className={styles.num} aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
