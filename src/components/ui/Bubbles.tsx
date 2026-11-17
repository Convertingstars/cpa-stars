import styles from './Bubbles.module.scss';

// Decorative pink / lilac circles of the old design. Positions are in % of the section.
type Bubble = { x: string; y: string; size: number; color: 'pink' | 'lilac' };

const PRESETS: Record<string, Bubble[]> = {
  hero: [
    { x: '48%', y: '11%', size: 26, color: 'pink' },
    { x: '91%', y: '54%', size: 22, color: 'lilac' },
  ],
  compact: [
    { x: '2%', y: '72%', size: 50, color: 'lilac' },
    { x: '98%', y: '92%', size: 30, color: 'lilac' },
  ],
  dark: [
    { x: '3%', y: '30%', size: 22, color: 'pink' },
    { x: '91%', y: '24%', size: 26, color: 'pink' },
    { x: '96%', y: '87%', size: 30, color: 'lilac' },
  ],
  darkAlt: [
    { x: '12%', y: '6%', size: 26, color: 'lilac' },
    { x: '6%', y: '78%', size: 30, color: 'pink' },
    { x: '86%', y: '14%', size: 22, color: 'pink' },
    { x: '89%', y: '86%', size: 34, color: 'lilac' },
  ],
};

export default function Bubbles({ preset = 'hero' }: { preset?: keyof typeof PRESETS }) {
  return (
    <div className={styles.bubbles} aria-hidden="true">
      {PRESETS[preset].map((b, i) => (
        <span
          key={i}
          className={`${styles.bubble} ${styles[b.color]}`}
          style={{ left: b.x, top: b.y, width: b.size, height: b.size }}
        />
      ))}
    </div>
  );
}
