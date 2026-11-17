import Image from 'next/image';

import styles from './LogoRow.module.scss';

export type Logo = { src: string; width: number; height: number; alt: string };

// Row of partner / tool logos at their natural size ("Tools we use").
export default function LogoRow({ logos, className }: { logos: Logo[]; className?: string }) {
  return (
    <ul className={`${styles.row} ${className ?? ''}`}>
      {logos.map((l) => (
        <li key={l.src}>
          <Image src={l.src} alt={l.alt} width={l.width} height={l.height} />
        </li>
      ))}
    </ul>
  );
}
