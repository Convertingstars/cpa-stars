import Image from 'next/image';
import Link from 'next/link';

import styles from './Footer.module.scss';

const MENU = [
  { href: '/', label: 'Home' },
  { href: '/services/', label: 'Services' },
  { href: '/web-development/', label: 'Web development' },
  { href: '/blog/', label: 'Blog' },
  { href: '/contact-us/', label: 'Contact Us' },
];

const LEGAL = [
  { href: '/term-and-conditions/', label: 'Terms & Conditions' },
  { href: '/privacy-policy/', label: 'Privacy Policy' },
  { href: '/cookie-policy/', label: 'Cookie Policy' },
  { href: '/refund-policy/', label: 'Refund Policy' },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.about}>
          <Link href="/" aria-label="CPA Stars, home">
            <Image src="/images/logo.svg" alt="CPA Stars" width={100} height={61} />
          </Link>
          <p>
            Converting Stars Limited –<br /> ever-growing affiliate network.
          </p>
          <Link href="/registration/" className={styles.register}>
            Register now
          </Link>
        </div>

        <nav className={styles.col} aria-labelledby="footer-menu">
          <h2 id="footer-menu" className={styles.title}>
            Menu
          </h2>
          <ul>
            {MENU.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav className={styles.col} aria-labelledby="footer-legal">
          <h2 id="footer-legal" className={styles.title}>
            Legal
          </h2>
          <ul>
            {LEGAL.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={`${styles.col} ${styles.office}`}>
          <h2 className={styles.title}>Office</h2>
          <address>
            <p>71 Aldwych, London, WC2B 4HN, United Kingdom</p>
            <p>
              <a href="mailto:info@cpa-stars.com">info@cpa-stars.com</a>
            </p>
          </address>
        </div>
      </div>

      <div className={styles.bottom}>
        <p>All Rights Reserved. © {new Date().getFullYear()}</p>
      </div>
    </footer>
  );
}
