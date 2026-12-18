'use client';

import { FaLinkedinIn } from 'react-icons/fa6';
import Link from 'next/link';
import { navigateHome } from '@/lib/smooth-scroll';
import { usePathname } from 'next/navigation';
import { type CSSProperties, useEffect, useState } from 'react';
import { BriefcaseBusiness, House, Layers, Mail, PenLine, UserRound } from 'lucide-react';
import styles from './site-header.module.css';
import Arrow from '@/app/(visitors)/components/art/Arrow';

const NAV = [
  { href: '/work', label: 'Work', color: '#98d8ff', Icon: BriefcaseBusiness },
  { href: '/about', label: 'About', color: '#c3a8ff', Icon: UserRound },
  { href: '/services', label: 'Services', color: '#ffb9d9', Icon: Layers },
  { href: '/blog', label: 'Blog', color: '#b8f55a', Icon: PenLine },
];
const HOME = { href: '/', label: 'Home', color: '#faf9f5', Icon: House };
const CONTACT = { href: '/contact', label: 'Contact', color: '#ffd84d', Icon: Mail };

/**
 * Phones: the navigation lives in a dock at the bottom. While you scroll it folds
 * into one icon, the page you are on; when you stop, it opens out again.
 */
function MobileDock({ pathname }: { pathname: string }) {
  const [folded, setFolded] = useState(false);

  useEffect(() => {
    let timer = 0;
    const onScroll = () => {
      setFolded(true);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setFolded(false), 650);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); window.clearTimeout(timer); };
  }, []);

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`));
  // contact has no dock slot of its own: it joins the dock only while you are on it
  const items = [HOME, ...NAV, ...(isActive(CONTACT.href) ? [CONTACT] : [])];

  return (
    <nav aria-label="Main" className={styles.dock} data-folded={folded ? '' : undefined}>
      {items.map(({ href, label, color, Icon }) => {
        const on = isActive(href);
        return (
          <Link
            key={href}
            href={href}
            onNavigate={href === HOME.href ? navigateHome : undefined}
            aria-label={label}
            aria-current={on ? 'page' : undefined}
            className={styles.dockItem}
            style={{ '--c': color } as React.CSSProperties}
          >
            <Icon aria-hidden className={styles.dockIcon} strokeWidth={2} />
            <span className={styles.dockLabel}>{label}</span>
          </Link>
        );
      })}
    </nav>
  );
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
    <>
    <header className={styles.bar} data-scrolled={scrolled ? '' : undefined}>
      <Link href="/" onNavigate={navigateHome} aria-label="Derrick Mugisha, home" aria-current={pathname === '/' ? 'page' : undefined} className={styles.mark}>
        <span className={styles.shred} aria-hidden="true">
          {Array.from({ length: 10 }, (_, i) => {
            const strip = {
              '--left': `${i * 10}%`,
              '--delay': `${i * 22}ms`,
              '--drift': `${(i - 4.5) * 3}px`,
              '--drop': `${(i % 2 ? 1 : -1) * (20 + (i * 7) % 18)}px`,
              '--spin': `${(i % 2 ? 1 : -1) * (16 + i * 2)}deg`,
            } as CSSProperties;
            return (
              <span key={i} className={styles.strip} style={strip}>
                <span className={styles.letters}>DM</span>
                <span className={styles.portrait} />
              </span>
            );
          })}
        </span>
      </Link>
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
            <span className={styles.label}>{item.label}</span>
          </Link>
        ))}
      </nav>
      <a
        href="https://www.linkedin.com/in/derrickmugisha/"
        className={styles.linkedin}
        aria-label="Derrick Mugisha on LinkedIn"
        title="LinkedIn"
        target="_blank"
        rel="me noopener noreferrer"
      >
        <FaLinkedinIn aria-hidden="true" />
      </a>
      <Link href="/contact" aria-current={active('/contact') ? 'page' : undefined} className={styles.talk}>
        Let&apos;s talk <span className={styles.arrow} aria-hidden><Arrow dir="right" /></span>
      </Link>
    </header>
    <MobileDock pathname={pathname} />
    </>
  );
}
