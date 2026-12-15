'use client';

import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { STUDIES, type Study } from '@/lib/masterpieces';

/**
 * Small pencil studies of famous paintings pinned in the empty margins on
 * either side of a centred column. The pair changes with `active` (the card
 * currently on top), so the margins answer the scroll. Wide screens only:
 * below 1600px there is no margin (cards carry their own study instead) to put them in.
 */
export default function StudySides({ active, accent }: { active: number; accent: string }) {
  const left = STUDIES[(active * 2) % STUDIES.length];
  const right = STUDIES[(active * 2 + 1) % STUDIES.length];
  return (
    <div aria-hidden className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-screen -translate-x-1/2 min-[1600px]:block">
      <div className="sticky top-0 grid h-[100svh] grid-cols-[1fr_72rem_1fr] items-center">
        <Slot study={left} k={`l${active}`} side="left" accent={accent} n={active * 2 + 1} />
        <span />
        <Slot study={right} k={`r${active}`} side="right" accent={accent} n={active * 2 + 2} />
      </div>
    </div>
  );
}

function Slot({ study, k, side, accent, n }: { study: Study; k: string; side: 'left' | 'right'; accent: string; n: number }) {
  const reduce = useReducedMotion();
  const tilt = side === 'left' ? -4 : 3.5;
  const from = side === 'left' ? -40 : 40;
  return (
    <div className={`flex ${side === 'left' ? 'justify-end pr-8 pt-[18vh]' : 'justify-start pl-8 pb-[18vh]'}`}>
      <AnimatePresence mode="wait">
        <motion.figure
          key={k}
          className="relative w-[min(12vw,230px,calc((100vw-72rem)/2-5rem))]"
          initial={reduce ? { opacity: 0 } : { opacity: 0, x: from, y: 30, rotate: tilt * 3 }}
          animate={{ opacity: 1, x: 0, y: 0, rotate: tilt }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: -40, rotate: -tilt * 2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="drop-shadow-[0_0_18px_rgba(255,255,255,0.08)]">
            <Image
              src={study.src}
              alt=""
              width={study.w}
              height={study.h}
              sizes="230px"
              className="block h-auto w-full"
            />
            <figcaption className="mt-2 flex items-baseline justify-between gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground">
              <span className="truncate">{study.title}</span>
              <span className="shrink-0" style={{ color: accent }}>{String(n).padStart(2, '0')}</span>
            </figcaption>
          </div>
          <p className="mt-3 text-balance font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
            after {study.artist}, {study.year}
          </p>
        </motion.figure>
      </AnimatePresence>
    </div>
  );
}
