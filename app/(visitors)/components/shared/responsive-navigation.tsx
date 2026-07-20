'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  Github,
  Linkedin,
  Twitter,
  Instagram,
  Youtube,
  MessageCircle,
  X,
} from 'lucide-react';
import { InteractiveHoverButton } from '@/components/ui/interactive-hover-button';
import Image from 'next/image';

const navItems = [
  { name: 'Home', path: '/' },
  { name: 'Services', path: '/services' },
  { name: 'Work', path: '/work' },
  { name: 'About', path: '/about' },
  { name: 'Blog', path: '/blog' },
  // { name: 'Contact', path: '/contact' },
];

const socialLinks = [
  { name: 'GitHub', icon: Github, url: 'https://github.com/Derrick-MUGISHA' },
  {
    name: 'LinkedIn',
    icon: Linkedin,
    url: 'https://www.linkedin.com/in/mugisha-derrick-479788332',
  },
  { name: 'Twitter', icon: Twitter, url: 'https://twitter.com' },
  { name: 'Instagram', icon: Instagram, url: 'https://instagram.com' },
  { name: 'YouTube', icon: Youtube, url: 'https://youtube.com' },
];

const menuVariants = {
  closed: { opacity: 0, y: '-100%' },
  open: { opacity: 1, y: 0 },
};

const itemVariants = {
  closed: { opacity: 0, x: -24 },
  open: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: {
      delay: 0.08 + i * 0.06,
      duration: 0.35,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

export default function ResponsiveNavigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const scrolledRef = useRef(false);
  const pathname = usePathname();
  const router = useRouter();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      const s = window.scrollY > 20;
      if (s !== scrolledRef.current) {
        scrolledRef.current = s;
        setScrolled(s);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const isActive = (path: string) =>
    path === '/'
      ? pathname === path
      : pathname === path || pathname.startsWith(`${path}/`);

  return (
    <>
      {/* ── Desktop nav — compact centered pill ── */}
      <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 hidden md:block">
        <motion.header
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className={`rounded-full ${scrolled ? 'shadow-xl shadow-black/10 dark:shadow-black/40' : 'shadow-md shadow-black/5 dark:shadow-black/20'}`}
          style={{
            background: scrolled ? 'var(--nav-bg)' : 'var(--glass-bg)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: '1px solid var(--glass-border)',
          }}
        >
          <div className="flex items-center gap-4 lg:gap-6 pl-3 pr-3 py-2.5">
            {/* Avatar */}
            <Link href="/" className="shrink-0" aria-label="Home">
              <motion.div
                whileHover={{ rotate: 5, scale: 1.05 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="w-11 h-11 relative rounded-full overflow-hidden border-2 border-border/50"
              >
                <Image
                  src="/images/188050182.png"
                  alt="Derrick Mugisha"
                  width={44}
                  height={44}
                  className="object-cover w-full h-full"
                  priority
                />
              </motion.div>
            </Link>

            {/* Nav links */}
            <nav
              className="flex items-center gap-1 lg:gap-2"
              aria-label="Main navigation"
            >
              {navItems.map((item, i) => (
                <motion.div
                  key={item.path}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.05 * i }}
                >
                  <Link
                    href={item.path}
                    className={`relative px-2.5 lg:px-3 py-2 text-sm font-medium uppercase tracking-wide transition-colors duration-200 ${
                      isActive(item.path)
                        ? 'text-foreground'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {item.name}
                    {isActive(item.path) && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute left-2.5 right-2.5 lg:left-3 lg:right-3 -bottom-0.5 h-0.5 rounded-full bg-foreground"
                        transition={{
                          type: 'spring',
                          stiffness: 350,
                          damping: 30,
                        }}
                      />
                    )}
                  </Link>
                </motion.div>
              ))}
            </nav>

            {/* Right — socials + Let's Talk */}
            <div className="flex items-center gap-2 lg:gap-3">
              {socialLinks.slice(0, 2).map(({ name, icon: Icon, url }) => (
                <a
                  key={name}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  className="p-1.5 text-foreground/80 hover:text-foreground transition-colors"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
              <InteractiveHoverButton
                onClick={() => router.push('/contact')}
                aria-label="Let's Talk"
                className="text-sm uppercase tracking-wide whitespace-nowrap border-border bg-white/50 text-foreground"
              >
                Let&apos;s Talk
              </InteractiveHoverButton>
            </div>
          </div>
        </motion.header>
      </div>

      {/* ── Mobile nav bar — avatar + hamburger only ── */}
      <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 md:hidden w-[92%]">
        <motion.div
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center justify-between px-4 py-3 rounded-full"
          style={{
            background: scrolled ? 'var(--nav-bg)' : 'var(--glass-bg)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: '1px solid var(--glass-border)',
            boxShadow: scrolled
              ? '0 12px 40px rgba(0, 0, 0, 0.15)'
              : '0 4px 12px rgba(0, 0, 0, 0.08)',
            transition:
              'background-color 300ms ease, box-shadow 300ms ease, border-color 300ms ease',
          }}
        >
          {/* Avatar */}
          <Link href="/" className="shrink-0">
            <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-border/50">
              <Image
                src="/images/188050182.png"
                alt="Derrick Mugisha"
                width={40}
                height={40}
                className="object-cover w-full h-full"
                priority
              />
            </div>
          </Link>

          {/* Hamburger */}
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-xl text-foreground"
            aria-label="Open menu"
          >
            <span className="w-6 h-0.5 bg-current rounded-full block" />
            <span className="w-6 h-0.5 bg-current rounded-full block" />
            <span className="w-6 h-0.5 bg-current rounded-full block" />
          </button>
        </motion.div>
      </div>

      {/* ── Full-screen mobile menu overlay ── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="fullscreen-menu"
            initial={
              prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: '-100%' }
            }
            animate={{ opacity: 1, y: 0 }}
            exit={
              prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: '-100%' }
            }
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[60] md:hidden flex flex-col"
            style={{
              background: 'rgba(8, 9, 14, 0.97)',
              backdropFilter: 'blur(24px)',
              WebkitBackdropFilter: 'blur(24px)',
            }}
          >
            {/* Top bar */}
            <div className="flex items-center justify-between px-7 pt-7 pb-5 border-b border-white/8">
              <motion.div
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.12, duration: 0.3 }}
                className="flex items-center gap-3"
              >
                <Link
                  href="/"
                  onClick={() => setIsOpen(false)}
                  aria-label="Home"
                >
                  <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white/20">
                    <Image
                      src="/images/188050182.png"
                      alt="Derrick Mugisha"
                      width={40}
                      height={40}
                      className="object-cover w-full h-full"
                    />
                  </div>
                </Link>
                <span className="text-xl font-bold text-white tracking-tight">
                  Menu
                </span>
              </motion.div>
              <motion.button
                initial={{ opacity: 0, rotate: -45 }}
                animate={{ opacity: 1, rotate: 0 }}
                transition={{ delay: 0.1, duration: 0.3 }}
                onClick={() => setIsOpen(false)}
                className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-white/10 text-white/60 hover:text-white transition-colors text-lg font-light"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" strokeWidth={2} />
              </motion.button>
            </div>

            {/* Nav links */}
            <nav className="flex-1 px-7 pt-8 overflow-y-auto">
              <ul className="space-y-1">
                {navItems.map((item, i) => (
                  <motion.li
                    key={item.path}
                    custom={i}
                    variants={itemVariants}
                    initial="closed"
                    animate="open"
                  >
                    <Link
                      href={item.path}
                      onClick={() => setIsOpen(false)}
                      className={`flex items-center py-3 text-3xl font-bold transition-colors duration-200 relative ${
                        isActive(item.path)
                          ? 'text-white pl-5'
                          : 'text-white/40 hover:text-white/80 pl-5'
                      }`}
                    >
                      {/* Active left border indicator */}
                      {isActive(item.path) && (
                        <motion.span
                          layoutId="mobile-active-bar"
                          className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 rounded-full bg-white"
                        />
                      )}
                      {item.name}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>

            {/* Bottom CTA + socials */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.4 }}
              className="px-7 pb-8 pt-4 space-y-5 border-t border-white/8"
            >
              <div>
                <p className="text-xs text-white/35 uppercase tracking-widest font-semibold mb-4">
                  Connect with me:
                </p>
                <div className="flex items-center gap-6">
                  {socialLinks.map(({ name, icon: Icon, url }) => (
                    <a
                      key={name}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={name}
                      className="text-white/40 hover:text-white transition-colors"
                    >
                      <Icon className="w-8 h-8" />
                    </a>
                  ))}
                  {/* <ThemeToggle compact /> */}
                </div>
              </div>

              {/* CTA row */}
              <div className="flex items-center gap-3">
                <Link
                  href="/contact"
                  onClick={() => setIsOpen(false)}
                  className="flex-1 py-3.5 rounded-full bg-white text-black text-sm font-bold text-center hover:bg-white/90 transition-colors"
                >
                  LET&apos;S TALK
                </Link>
                <Link
                  href="/contact"
                  onClick={() => setIsOpen(false)}
                  className="w-12 h-12 rounded-full bg-emerald-500 hover:bg-emerald-400 transition-colors flex items-center justify-center shrink-0"
                  aria-label="Chat"
                >
                  <MessageCircle className="w-5 h-5 text-white" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
