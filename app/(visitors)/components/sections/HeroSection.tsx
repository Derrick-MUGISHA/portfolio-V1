'use client';

import { useRef, useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { Button } from '@/app/(visitors)/components/ui/button';
import { DemoOne } from '@/app/(visitors)/components/Newbg';

const stats = [
  {
    value: '3+',
    label: 'Years Exp',
    color: 'text-violet-400 dark:text-violet-400',
  },
  { value: '100+', label: 'Projects', color: 'text-sky-400 dark:text-sky-400' },
  {
    value: '100%',
    label: 'Passion',
    color: 'text-emerald-400 dark:text-emerald-400',
  },
];

const skillBadges = {
  right: [
    {
      label: 'JavaScript',
      color:
        'from-yellow-400/20 to-orange-500/20 border-yellow-400/30 text-yellow-500 dark:text-yellow-300',
    },
    {
      label: 'React / Next.js',
      color:
        'from-sky-400/20 to-blue-600/20 border-sky-400/30 text-sky-500 dark:text-sky-300',
    },
    {
      label: 'TypeScript',
      color:
        'from-blue-500/20 to-blue-700/20 border-blue-500/30 text-blue-600 dark:text-blue-300',
    },
  ],
  left: [
    {
      label: 'Python',
      color:
        'from-green-400/20 to-emerald-600/20 border-green-400/30 text-green-600 dark:text-green-300',
    },
    {
      label: 'Java / Spring',
      color:
        'from-red-400/20 to-rose-600/20 border-red-400/30 text-red-500 dark:text-red-300',
    },
    {
      label: 'PostgreSQL',
      color:
        'from-indigo-400/20 to-indigo-600/20 border-indigo-400/30 text-indigo-500 dark:text-indigo-300',
    },
  ],
};

export default function HeroSection({
  onScrollDown,
}: {
  onScrollDown: () => void;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setPastHero(window.scrollY > window.innerHeight * 0.75);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 sm:px-6 pt-20 sm:pt-24 pb-8 sm:pb-12 overflow-hidden">
      {/* Animated background */}
      <div className="fixed inset-0 -z-10">
        <DemoOne />
      </div>

      {/* Ambient floating coding symbols */}
      {!prefersReducedMotion && !pastHero && (
        <div
          className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0"
          aria-hidden
        >
          {[
            { symbol: '</>', left: '10%', top: '15%', size: 'text-2xl', delay: 0, duration: 18 },
            { symbol: '{...}', left: '85%', top: '20%', size: 'text-xl', delay: 1.5, duration: 22 },
            { symbol: '() =>', left: '15%', top: '70%', size: 'text-3xl', delay: 3, duration: 24 },
            { symbol: 'const', left: '8%', top: '45%', size: 'text-lg', delay: 2.5, duration: 20 },
            { symbol: 'await', left: '88%', top: '45%', size: 'text-lg', delay: 0.5, duration: 26 },
            { symbol: '<div>', left: '60%', top: '35%', size: 'text-2xl', delay: 1, duration: 21 },
          ].map((item, i) => (
            <motion.div
              key={i}
              className="absolute font-mono font-bold text-zinc-500/15 dark:text-zinc-400/8"
              style={{ left: item.left, top: item.top, willChange: 'transform' }}
              animate={{ y: [0, -30, 0], x: [0, 15, 0] }}
              transition={{
                duration: item.duration,
                repeat: Infinity,
                delay: item.delay,
                ease: 'easeInOut',
              }}
            >
              <span className={item.size}>{item.symbol}</span>
            </motion.div>
          ))}
        </div>
      )}

      {/* Floating glass code snippets */}
      {!prefersReducedMotion && !pastHero && (
        <div
          className="absolute inset-0 pointer-events-none hidden md:block"
          aria-hidden
        >
          {[
            {
              top: '15%',
              left: '5%',
              delay: 1.2,
              floatDuration: 5,
              code: (
                <>
                  <span className="text-violet-600 dark:text-violet-400">
                    const
                  </span>{' '}
                  <span className="text-sky-600 dark:text-sky-300">
                    developer
                  </span>{' '}
                  <span className="text-foreground/60">=</span>{' '}
                  <span className="text-foreground/60">{'{'}</span>
                  <br />
                  <span className="ml-4 text-emerald-600 dark:text-emerald-400">
                    name
                  </span>
                  <span className="text-foreground/60">: </span>
                  <span className="text-amber-600 dark:text-amber-300">
                    &quot;Derrick&quot;
                  </span>
                  <br />
                  <span className="text-foreground/60">{'}'}</span>
                </>
              ),
            },
            {
              top: '65%',
              right: '8%',
              delay: 1.6,
              floatDuration: 6,
              code: (
                <>
                  <span className="text-violet-600 dark:text-violet-400">
                    async function
                  </span>{' '}
                  <span className="text-sky-600 dark:text-sky-300">build</span>
                  <span className="text-foreground/60">() {'{'}</span>
                  <br />
                  <span className="ml-4 text-foreground/60">return </span>
                  <span className="text-amber-600 dark:text-amber-300">
                    &quot;magic&quot;
                  </span>
                  <span className="text-foreground/60">;</span>
                  <br />
                  <span className="text-foreground/60">{'}'}</span>
                </>
              ),
            },
            {
              top: '22%',
              right: '12%',
              delay: 2.0,
              floatDuration: 5.5,
              code: (
                <>
                  <span className="text-pink-600 dark:text-pink-400">
                    import
                  </span>{' '}
                  <span className="text-foreground/80">{'{ motion }'}</span>{' '}
                  <span className="text-pink-600 dark:text-pink-400">from</span>
                  <br />
                  <span className="text-amber-600 dark:text-amber-300">
                    &quot;framer-motion&quot;
                  </span>
                  <span className="text-foreground/60">;</span>
                </>
              ),
            },
            {
              top: '75%',
              left: '12%',
              delay: 2.4,
              floatDuration: 7,
              code: (
                <>
                  <span className="text-foreground/60">&lt;</span>
                  <span className="text-blue-600 dark:text-blue-400">
                    motion.div
                  </span>
                  <br />
                  <span className="ml-4 text-sky-600 dark:text-sky-300">
                    animate
                  </span>
                  <span className="text-foreground/60">={'{{'} </span>
                  <span className="text-emerald-600 dark:text-emerald-400">
                    y
                  </span>
                  <span className="text-foreground/60">: </span>
                  <span className="text-amber-600 dark:text-amber-300">0</span>
                  <span className="text-foreground/60"> {'}}'}</span>
                  <br />
                  <span className="text-foreground/60">/&gt;</span>
                </>
              ),
            },
          ].map((snippet, i) => (
            <motion.div
              key={i}
              className="absolute"
              style={{
                top: snippet.top,
                left: snippet.left,
                right: snippet.right,
              }}
              initial={{ opacity: 0, scale: 0.5, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{
                type: 'spring',
                stiffness: 100,
                damping: 15,
                delay: snippet.delay,
              }}
            >
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{
                  duration: snippet.floatDuration,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="glass rounded-xl p-3 sm:p-4 text-left shadow-xl border border-white/20 dark:border-white/10 bg-white/40 dark:bg-black/20 backdrop-blur-md"
              >
                <code className="text-[10px] sm:text-xs font-mono leading-relaxed font-bold tracking-tight">
                  {snippet.code}
                </code>
              </motion.div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Skill badges - right */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.6 }}
        className="absolute top-52 right-6 lg:right-16 hidden lg:block"
        aria-hidden
      >
        <div className="flex flex-col gap-2">
          {skillBadges.right.map((badge, i) => (
            <motion.div
              key={badge.label}
              animate={!prefersReducedMotion && !pastHero ? { y: [0, -4, 0] } : {}}
              transition={{
                duration: 3.5,
                repeat: Infinity,
                delay: i * 0.4,
                ease: 'easeInOut',
              }}
              className={`glass-heavy rounded-full px-3 py-1.5 border bg-gradient-to-r ${badge.color} text-xs font-semibold shadow-sm`}
              style={{ willChange: 'transform' }}
            >
              {badge.label}
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Skill badges - left */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.8 }}
        className="absolute bottom-12 left-6 lg:left-16 hidden lg:block"
        aria-hidden
      >
        <div className="flex flex-col gap-2">
          {skillBadges.left.map((badge, i) => (
            <motion.div
              key={badge.label}
              animate={!prefersReducedMotion && !pastHero ? { y: [0, 4, 0] } : {}}
              transition={{
                duration: 4,
                repeat: Infinity,
                delay: i * 0.5,
                ease: 'easeInOut',
              }}
              className={`glass-heavy rounded-full px-3 py-1.5 border bg-gradient-to-r ${badge.color} text-xs font-semibold shadow-sm`}
              style={{ willChange: 'transform' }}
            >
              {badge.label}
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="w-full max-w-4xl mx-auto relative z-10">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg sm:text-xl font-extrabold text-zinc-800 dark:text-zinc-300 mb-3 tracking-widest uppercase"
        >
          Hello, I&apos;m
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="text-[clamp(2.25rem,8vw,6rem)] font-black mb-4 tracking-tight text-zinc-950 dark:text-white leading-none"
        >
          Derrick <span className="gradient-text-accent">MUGISHA</span>
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-[clamp(1.2rem,4vw,2rem)] font-extrabold mb-6 text-zinc-800 dark:text-zinc-300"
        >
          Software Developer{' '}
          <span className="text-zinc-400 dark:text-zinc-600 mx-2">·</span> UI/UX
          Designer
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.65 }}
          className="text-sm sm:text-base text-muted-foreground mb-10 max-w-xl mx-auto leading-relaxed"
        >
          I design and build software that responds to user needs and vision.{' '}
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.5, duration: 0.5, type: 'spring' }}
            className="inline-block mt-2 px-3 py-1.5 bg-emerald-100 dark:bg-emerald-500/10 text-emerald-800 dark:text-emerald-400 font-mono text-xs sm:text-sm font-bold rounded-md border border-emerald-200 dark:border-emerald-500/20 shadow-sm"
          >
            Yes, I speak fluent JavaScript, Python & Java! with more than 3
            years of experience!
          </motion.span>
        </motion.p>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex gap-3 justify-center mb-10"
        >
          {stats.map(({ value, label, color }, index) => (
            <motion.div
              key={label}
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{
                type: 'spring',
                stiffness: 260,
                damping: 20,
                delay: 1 + index * 0.1,
              }}
              whileHover={{ scale: 1.06, y: -2 }}
              className="text-center px-4 py-3 glass rounded-2xl min-w-[80px] card-hover"
            >
              <div className={`text-xl font-extrabold ${color}`}>{value}</div>
              <div className="text-[10px] text-muted-foreground font-medium mt-0.5">
                {label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Rising particles */}
      {!prefersReducedMotion && !pastHero && (
        <div
          className="absolute inset-0 pointer-events-none overflow-hidden"
          aria-hidden
        >
          {Array.from({ length: 5 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute bottom-0 w-1 h-1 rounded-full bg-foreground/15"
              style={{ left: `${15 + i * 17}%`, willChange: 'transform, opacity' }}
              animate={{
                y: [0, -280],
                opacity: [0, 0.5, 0],
              }}
              transition={{
                duration: 7 + i * 1.2,
                repeat: Infinity,
                delay: i * 1.4,
                ease: 'easeOut',
              }}
            />
          ))}
        </div>
      )}
      {/* CTA - At the bottom of Hero Section — wrapper div owns centering, motion owns animation */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.1 }}
      >
        <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
          <Button
            onClick={onScrollDown}
            variant="outline"
            size="lg"
            className="rounded-full border-foreground/20 text-foreground hover:bg-foreground hover:text-background transition-all duration-300 px-7 gap-2 font-bold glass shadow-lg"
          >
            <motion.span
              animate={prefersReducedMotion ? {} : { y: [0, -3, 0] }}
              transition={{
                duration: 1.8,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <ArrowDown className="h-4 w-4" />
            </motion.span>
            My Services
          </Button>
        </motion.div>
      </motion.div>
      </div>
    </section>
  );
}
