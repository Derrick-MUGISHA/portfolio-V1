'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Settings, MessageSquare, ArrowUpRight, X } from 'lucide-react';
import { ThemeToggle } from '@/app/(visitors)/components/theme-toggle';

const phoneNumber = '+250793094202';
const defaultMessage = "Hello! I'm interested in discussing a potential project.";

const itemVariants = {
  closed: { opacity: 0, y: 12, scale: 0.9 },
  open: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { delay: 0.05 + i * 0.05, type: 'spring' as const, stiffness: 350, damping: 24 },
  }),
};

export default function FloatingSettings() {
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="options"
            initial="closed"
            animate="open"
            exit="closed"
            className="flex flex-col items-end gap-2.5"
          >
            {/* Theme */}
            <motion.div custom={2} variants={itemVariants} className="flex items-center gap-2.5">
              <span className="glass rounded-full px-3 py-1.5 text-xs font-medium text-muted-foreground">
                Theme
              </span>
              <span className="rounded-full ring-1 ring-border/60">
                <ThemeToggle />
              </span>
            </motion.div>

            {/* WhatsApp */}
            <motion.div custom={1} variants={itemVariants} className="flex items-center gap-2.5">
              <span className="glass rounded-full px-3 py-1.5 text-xs font-medium text-muted-foreground">
                WhatsApp
              </span>
              <a
                href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(defaultMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="w-12 h-12 rounded-full glass border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-foreground/10 transition-colors"
              >
                <MessageSquare className="h-5 w-5" />
              </a>
            </motion.div>

            {/* Contact */}
            <motion.div custom={0} variants={itemVariants} className="flex items-center gap-2.5">
              <span className="glass rounded-full px-3 py-1.5 text-xs font-medium text-muted-foreground">
                Let&apos;s Talk
              </span>
              <Link
                href="/contact"
                onClick={() => setIsOpen(false)}
                aria-label="Go to contact page"
                className="w-12 h-12 rounded-full glass border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-foreground/10 transition-colors"
              >
                <ArrowUpRight className="h-5 w-5" />
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Settings FAB */}
      <motion.button
        type="button"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        onClick={() => setIsOpen((v) => !v)}
        aria-label={isOpen ? 'Close quick settings' : 'Open quick settings'}
        aria-expanded={isOpen}
        className="w-14 h-14 rounded-full glass border border-border shadow-lg shadow-black/20 flex items-center justify-center text-foreground hover:border-foreground/40 transition-colors"
      >
        <motion.span
          animate={{ rotate: isOpen ? 90 : 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 22 }}
          className="flex items-center justify-center"
        >
          {isOpen ? <X className="h-6 w-6" /> : <Settings className="h-6 w-6" />}
        </motion.span>
      </motion.button>
    </div>
  );
}
