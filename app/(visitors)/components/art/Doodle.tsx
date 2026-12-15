'use client';

import { motion, useReducedMotion } from 'framer-motion';
import type { CSSProperties } from 'react';
import Arrow from '@/app/(visitors)/components/art/Arrow';

/** Each home chapter owns one colour (index → accent). */
export const CHAPTER_COLORS: Record<string, string> = {
  '01': '#7cc8ff', // sky
  '02': '#ff7ac2', // pink
  '03': '#b8f55a', // lime
  '04': '#ffa94d', // orange
  '05': '#a98bff', // violet
  '06': '#ffd84d', // yellow
  '07': '#ff6b6b', // coral
};

export const chapterColor = (index: string) => CHAPTER_COLORS[index] ?? '#7cc8ff';

/** Hand-drawn shapes, all drawn in a 100×100 box (stretched by CSS). */
const PATHS = {
  squiggle: 'M2 60 C 12 30, 22 30, 30 55 S 48 80, 56 52 S 74 26, 82 52 S 96 70, 98 48',
  underline: 'M3 70 C 25 58, 60 56, 97 62 M10 82 C 40 72, 70 72, 92 76',
  circle: 'M52 8 C 20 6, 4 30, 8 56 C 12 84, 46 96, 74 86 C 96 76, 98 40, 82 22 C 70 10, 46 6, 30 14',
  star: 'M50 6 L61 38 L95 39 L68 59 L78 92 L50 72 L22 92 L32 59 L5 39 L39 38 Z',
  spiral: 'M50 50 C 50 44, 58 44, 58 50 C 58 60, 42 60, 42 48 C 42 34, 66 34, 66 52 C 66 70, 34 70, 34 46 C 34 24, 76 24, 76 54 C 76 82, 24 82, 24 44',
  arrow: 'M6 80 C 30 76, 60 60, 86 22 M70 24 L87 20 L86 38',
  burst: 'M50 4 L50 26 M50 74 L50 96 M4 50 L26 50 M74 50 L96 50 M17 17 L33 33 M67 67 L83 83 M83 17 L67 33 M33 67 L17 83',
  zigzag: 'M2 70 L14 30 L26 70 L38 30 L50 70 L62 30 L74 70 L86 30 L98 70',
  heart: 'M50 88 C 20 66, 4 46, 14 26 C 24 8, 46 14, 50 32 C 54 14, 76 8, 86 26 C 96 46, 80 66, 50 88 Z',
} as const;

export type DoodleShape = keyof typeof PATHS;

interface DoodleProps {
  shape: DoodleShape;
  color?: string;
  className?: string;
  style?: CSSProperties;
  /** Stroke width in the 100-unit box. */
  weight?: number;
  delay?: number;
  fill?: boolean;
}

/**
 * Marker doodles (stars, spirals, squiggles, circles, arrows) are retired: the
 * user wants the site serious, not cute. Kept as a no-op so existing call
 * sites compile; delete call sites freely.
 */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export default function Doodle(_props: DoodleProps) {
  return null;
}

interface AnnotationProps {
  children: React.ReactNode;
  color?: string;
  className?: string;
  /** Where the arrow points from the note. */
  arrow?: 'left' | 'right' | 'down' | 'none';
  rotate?: number;
}

/**
 * A small margin caption. Used to be a handwritten, tilted note with a drawn
 * arrow; now a plain mono label (no handwriting, no tilt, no doodles).
 */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function Annotation({ children, color, className = '', arrow = 'left', rotate }: AnnotationProps) {
  const reduce = useReducedMotion();
  return (
    <motion.span
      aria-hidden
      className={`pointer-events-none inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] opacity-80 ${className}`}
      style={{ color }}
      initial={{ opacity: 0, y: reduce ? 0 : 6 }}
      whileInView={{ opacity: 0.8, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.3 }}
    >
      {arrow === 'left' && <span><Arrow dir="left" /></span>}
      <span className="whitespace-nowrap">{children}</span>
      {arrow === 'right' && <span><Arrow dir="right" /></span>}
      {arrow === 'down' && <span><Arrow dir="down" /></span>}
    </motion.span>
  );
}
