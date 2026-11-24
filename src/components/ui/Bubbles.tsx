import styles from './Bubbles.module.scss';

// Decorative pink / lilac circles of the old design. Positions are in % or px from the section edges.
// `fill` overrides the colour of the pink / lilac class when a design asks for an exact one.
type Bubble = { x?: string; r?: string; y?: string; b?: string; size: number; color: 'pink' | 'lilac'; fill?: string; hideMobile?: boolean; mobileOnly?: boolean };

const PRESETS: Record<string, Bubble[]> = {
  dark: [
    { r: '14%', y: '10.7%', size: 26, color: 'pink' },
    { x: '3%', b: '0', size: 22, color: 'pink' },
    { x: '96%', y: '87%', size: 30, color: 'lilac' },
  ],
  // "How Cpa Stars works" (Steps): like dark, bigger bottom bubbles
  steps: [
    { r: '14%', y: '10.7%', size: 26, color: 'pink', hideMobile: true },
    { x: '101px', b: '72px', size: 33, color: 'pink' },
    // half of it hangs below the section
    { r: '239px', b: '-18px', size: 36, color: 'lilac', hideMobile: true },
  ],
  // "Supported traffic sources for webmasters" (Services); half of the top and bottom circles stick out
  traffic: [
    { x: '416px', y: '-18px', size: 36, color: 'lilac', fill: '#c9a9ea', hideMobile: true },
    { r: '86px', y: '116px', size: 36, color: 'pink', fill: '#ffc3e9', hideMobile: true },
    { x: '98px', y: '142px', size: 28, color: 'pink', fill: '#ffc3e9', hideMobile: true },
    { x: '72px', b: '-13.5px', size: 27, color: 'pink', fill: '#ffc3e9', hideMobile: true },
    { r: '79px', b: '-22.5px', size: 45, color: 'lilac', fill: '#c9a9ea', hideMobile: true },
  ],
  // "What do we offer" (Web development); half of the top and bottom circles stick out
  offer: [
    { x: '409px', y: '-18px', size: 36, color: 'lilac', fill: '#c9a9ea', hideMobile: true },
    { r: '92px', y: '117px', size: 36, color: 'pink', fill: '#ffc3e9', hideMobile: true },
    { x: '92px', y: '143px', size: 28, color: 'pink', fill: '#ffc3e9', hideMobile: true },
    { x: '66px', b: '-13.5px', size: 27, color: 'pink', fill: '#ffc3e9', hideMobile: true },
    { r: '85px', b: '-22.5px', size: 45, color: 'lilac', fill: '#c9a9ea', hideMobile: true },
    // phones: a single circle in the top left corner
    { x: '20px', y: '20px', size: 36, color: 'lilac', fill: '#c9a9ea', mobileOnly: true },
  ],
  // "Why us?" (Web development); half of the bottom circle sticks out
  why: [
    { x: '146px', y: '55px', size: 28, color: 'lilac', fill: '#c9a9ea', hideMobile: true },
    { r: '162px', y: '71px', size: 45, color: 'pink', fill: '#ffc3e9', hideMobile: true },
    { r: '395px', b: '-18px', size: 36, color: 'lilac', fill: '#c9a9ea', hideMobile: true },
  ],
  darkAlt: [
    { x: '12%', y: '6%', size: 26, color: 'lilac' },
    { x: '6%', y: '78%', size: 30, color: 'pink' },
    { x: '86%', y: '14%', size: 22, color: 'pink' },
    { x: '89%', y: '86%', size: 34, color: 'lilac' },
  ],
};

export default function Bubbles({ preset = 'dark' }: { preset?: keyof typeof PRESETS }) {
  return (
    <>
      {PRESETS[preset].map((b, i) => (
        <span
          key={i}
          aria-hidden="true"
          className={`${styles.bubble} ${styles[b.color]} ${b.hideMobile ? styles.hideMobile : ''} ${b.mobileOnly ? styles.mobileOnly : ''}`}
          style={{ left: b.x, right: b.r, top: b.y, bottom: b.b, width: b.size, height: b.size, background: b.fill }}
        />
      ))}
    </>
  );
}
