'use client';

import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppDispatch } from '@/store/hooks';
import { setTheme as setReduxTheme } from '@/store/themeSlice';

export function ThemeToggle({ compact = false }: { compact?: boolean }) {
  const { setTheme, resolvedTheme } = useTheme();
  const dispatch = useAppDispatch();
  const [mounted, setMounted] = useState(false);
  const [sparkling, setSparkling] = useState(false);

  useEffect(() => setMounted(true), []);

  const handleToggle = () => {
    const next = resolvedTheme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    dispatch(setReduxTheme(next));
    setSparkling(true);
    setTimeout(() => setSparkling(false), 700);
  };

  if (!mounted) {
    return (
      <div className={`${compact ? 'w-8 h-8' : 'w-11 h-11'} rounded-full glass`} />
    );
  }

  const isDark = resolvedTheme === 'dark';

  return (
    <motion.button
      onClick={handleToggle}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.88 }}
      className={`relative ${compact ? 'w-8 h-8' : 'w-11 h-11'} rounded-full glass flex items-center justify-center cursor-pointer overflow-hidden`}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {/* Full-button flash on toggle */}
      <AnimatePresence>
        {sparkling && (
          <motion.span
            key="flash"
            initial={{ scale: 0, opacity: 0.7 }}
            animate={{ scale: 4.5, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className={`absolute inset-0 rounded-full ${isDark ? 'bg-amber-300/30' : 'bg-indigo-400/30'}`}
          />
        )}
      </AnimatePresence>

      {/* Icon swap */}
      <AnimatePresence mode="wait" initial={false}>
        {isDark ? (
          <motion.span
            key="moon"
            initial={{ rotate: -90, opacity: 0, scale: 0.4, y: 10 }}
            animate={{ rotate: 0, opacity: 1, scale: 1, y: 0 }}
            exit={{ rotate: 90, opacity: 0, scale: 0.4, y: -10 }}
            transition={{ duration: 0.32, ease: [0.34, 1.56, 0.64, 1] }}
            className="flex"
          >
            <svg width={compact ? 14 : 17} height={compact ? 14 : 17} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-indigo-300">
              <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
            </svg>
          </motion.span>
        ) : (
          <motion.span
            key="sun"
            initial={{ rotate: 90, opacity: 0, scale: 0.4, y: 10 }}
            animate={{ rotate: 0, opacity: 1, scale: 1, y: 0 }}
            exit={{ rotate: -90, opacity: 0, scale: 0.4, y: -10 }}
            transition={{ duration: 0.32, ease: [0.34, 1.56, 0.64, 1] }}
            className="flex"
          >
            <svg width={compact ? 14 : 17} height={compact ? 14 : 17} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-amber-400">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2m-7.07-14.07 1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2m-4.34-5.66 1.41-1.41M6.34 17.66l-1.41 1.41" />
            </svg>
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}

/* Floating version — desktop only, top-right corner */
export function FloatingThemeToggle() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, delay: 0.8 }}
      className="fixed top-5 right-5 z-[55] hidden md:block"
    >
      <ThemeToggle />
    </motion.div>
  );
}
