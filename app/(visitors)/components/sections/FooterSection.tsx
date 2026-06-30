'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Github, Linkedin, Twitter } from 'lucide-react';

const navLinks = [
  { label: 'Services', href: '/services' },
  { label: 'Work', href: '/work' },
  { label: 'About', href: '/about' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

const serviceLinks = [
  { label: 'Web Development', href: '/services#web-development' },
  { label: 'Mobile Development', href: '/services#mobile-development' },
  { label: 'UI/UX Design', href: '/services#ui-ux-design' },
  { label: 'Backend Development', href: '/services#backend-development' },
  { label: 'Database Design', href: '/services#database-design' },
];

const socials = [
  {
    name: 'GitHub',
    href: 'https://github.com/Derrick-MUGISHA',
    icon: <Github className="h-5 w-5" />,
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/mugisha-derrick-479788332',
    icon: <Linkedin className="h-5 w-5" />,
  },
  {
    name: 'Twitter / X',
    href: 'https://x.com/__derr1ck__',
    icon: <Twitter className="h-5 w-5" />,
  },
];

export default function FooterSection() {
  return (
    <footer className="relative overflow-hidden border-t border-border/50">
      <div className="absolute inset-0 bg-card/60 dark:bg-background/90 backdrop-blur-md" />

      <div className="container mx-auto px-4 py-16 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-10 mb-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0 }}
          >
            <h3 className="text-lg font-black text-foreground mb-3 tracking-tight">
              Derrick <span className="gradient-text-accent">MUGISHA</span>
            </h3>
            <p className="text-sm text-muted-foreground mb-5 leading-relaxed">
              Full Stack Software Developer specializing in creating exceptional
              digital experiences.
            </p>
            <div className="flex gap-3">
              {socials.map((s) => (
                <motion.a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                  className="w-9 h-9 flex items-center justify-center rounded-full glass text-muted-foreground hover:text-foreground transition-colors"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {s.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="text-sm font-bold text-foreground mb-4 uppercase tracking-widest">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors hover:translate-x-0.5 inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="text-sm font-bold text-foreground mb-4 uppercase tracking-widest">
              Services
            </h4>
            <ul className="space-y-2.5">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors hover:translate-x-0.5 inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h4 className="text-sm font-bold text-foreground mb-4 uppercase tracking-widest">
              Contact
            </h4>
            <ul className="space-y-2.5">
              <li>
                <a
                  href="mailto:derrickmugisha169@gmail.com"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  derrickmugisha169@gmail.com
                </a>
              </li>
              <li className="text-sm text-muted-foreground">
                Kigali, Rwanda 🇷🇼
              </li>
              <li>
                <a
                  href="https://wa.me/250793094202"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 transition-colors font-medium"
                >
                  <span className="text-base">📲</span>
                  WhatsApp Me
                </a>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="pt-8 border-t border-border/50 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground"
        >
          <p>
            © {new Date().getFullYear()} Derrick MUGISHA. All rights reserved.
          </p>
          <p className="font-mono text-xs opacity-60">
            Built with Next.js · Framer Motion · ❤️
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
