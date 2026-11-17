'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

import { PopupButton } from '@/components/popup/PopupProvider';
import styles from './Header.module.scss';

export const NAV = [
  { href: '/', label: 'Home' },
  { href: '/services/', label: 'Services' },
  { href: '/web-development/', label: 'Web development' },
  { href: '/blog/', label: 'Blog' },
  { href: '/registration/', label: 'Registration' },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="/" className={styles.logo} aria-label="CPA Stars, home">
          <Image src="/images/logo.svg" alt="CPA Stars" width={95} height={58} loading="eager" />
        </Link>

        <nav className={`${styles.nav} ${open ? styles.open : ''}`} aria-label="Main">
          <ul>
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={isActive(item.href) ? styles.active : undefined}
                  aria-current={isActive(item.href) ? 'page' : undefined}
                  onClick={() => setOpen(false)} // close the mobile menu after choosing a page
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <PopupButton popup="join" className={styles.join}>
          Join
        </PopupButton>

        <button
          type="button"
          className={`${styles.burger} ${open ? styles.burgerOpen : ''}`}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
