import { getLegal } from '@/lib/content';
import styles from './LegalPage.module.scss';

export type LegalSlug = 'term-and-conditions' | 'privacy-policy' | 'cookie-policy' | 'refund-policy';

// Shared layout of the legal pages: dark band with a centred title, then the text from src/content/legal/<slug>.md.
export default function LegalPage({ slug }: { slug: LegalSlug }) {
  const doc = getLegal(slug);
  return (
    <>
      <section className={styles.band}>
        <h1 className={styles.title}>{doc.title}</h1>
      </section>
      {/* Markdown from src/content/legal (trusted, written by us) */}
      <div className={`container ${styles.body}`} dangerouslySetInnerHTML={{ __html: doc.html }} />
    </>
  );
}
