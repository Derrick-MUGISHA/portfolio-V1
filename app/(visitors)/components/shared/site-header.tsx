'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import styles from './site-header.module.css';

const NAV = [
  { href: '/work', label: 'Work', color: '#98d8ff' },
  { href: '/about', label: 'About', color: '#c3a8ff' },
  { href: '/services', label: 'Services', color: '#ffb9d9' },
  { href: '/blog', label: 'Blog', color: '#b8f55a' },
];

/** Live Kigali time, rendered after mount (no hydration mismatch). */
function KigaliTime() {
  const [time, setTime] = useState('');
  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Kigali' }).format(new Date());
    setTime(format());
    const id = window.setInterval(() => setTime(format()), 20_000);
    return () => window.clearInterval(id);
  }, []);
  return <time suppressHydrationWarning>{time || '--:--'}</time>;
}

/** The one top bar on every visitor page: fixed, it stays while you scroll. */
export default function SiteHeader() {
  const pathname = usePathname() ?? '/';
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (pathname.startsWith('/admin')) return null;

  const active = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className={styles.bar} data-scrolled={scrolled ? '' : undefined}>
      <Link href="/" aria-label="Derrick Mugisha, home" aria-current={pathname === '/' ? 'page' : undefined} className={styles.mark}>
        DM
      </Link>
      <p className={styles.status}>
        <span className={styles.dot} aria-hidden />
        <span>Available for work</span>
        <span className={styles.sep} aria-hidden>/</span>
        <span>Kigali <KigaliTime /></span>
      </p>
      <nav aria-label="Main" className={styles.nav}>
        {NAV.map((item, i) => (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active(item.href) ? 'page' : undefined}
            className={styles.link}
            style={{ '--c': item.color } as React.CSSProperties}
          >
            <span className={styles.index}>{String(i + 1).padStart(2, '0')}</span>
            {item.label}
          </Link>
        ))}
      </nav>
      <Link href="/contact" aria-current={active('/contact') ? 'page' : undefined} className={styles.talk}>
        Let&apos;s talk <span className={styles.arrow} aria-hidden>→</span>
      </Link>
    </header>
  );
}
