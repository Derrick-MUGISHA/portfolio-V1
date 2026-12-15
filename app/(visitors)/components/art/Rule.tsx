'use client';

import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from 'framer-motion';
import { useScrollProgress } from '@/hooks/use-scroll-progress';

/**
 * A line drawn like Google's (Material 3) linear progress bar: a rounded
 * track in a soft tint of the colour, a solid bar that fills it, a small gap
 * between the two and a stop dot at the end of the track. The filled part
 * is the wavy ("expressive") version: a wave that travels while it fills and
 * lies flat below 10% and from 95%, like Compose's default amplitude.
 *
 * Pass `progress` (0..1, a number or a MotionValue) and it shows that value.
 * Without it, the line between two labels fills as it travels up the screen,
 * so every divider doubles as a quiet "you are here".
 */
export default function Rule({
  color = '#faf9f5',
  progress,
  className = '',
}: {
  color?: string;
  progress?: MotionValue<number> | number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const scrolled = useScrollProgress(ref, ['start 95%', 'start 35%']);
  const fixed = useMotionValue(typeof progress === 'number' ? progress : 1);
  useEffect(() => {
    if (typeof progress === 'number') fixed.set(progress);
  }, [progress, fixed]);

  const source = progress === undefined ? (reduce ? fixed : scrolled) : typeof progress === 'number' ? fixed : progress;
  // numbers glide to their new value; scroll-linked values follow the scroll directly
  const eased = useSpring(source, { stiffness: 140, damping: 26, mass: 0.6 });
  const value = typeof progress === 'number' && !reduce ? eased : source;

  return (
    <span ref={ref} aria-hidden className={`relative block h-2.5 min-w-[2.5rem] flex-1 ${className}`}>
      <Bar color={color} value={value} />
    </span>
  );
}

const GAP = 4; // px between the bar and the track, as in Material 3

function Bar({ color, value }: { color: string; value: MotionValue<number> }) {
  const clamped = useTransform(value, (v) => Math.min(1, Math.max(0, v)));
  const width = useTransform(clamped, (v) => `${v * 100}%`);
  const trackLeft = useTransform(clamped, (v) => (v <= 0 ? '0px' : `calc(${v * 100}% + ${GAP}px)`));
  const trackOpacity = useTransform(clamped, [0.97, 1], [1, 0]);
  const barOpacity = useTransform(clamped, [0, 0.01], [0, 1]);
  // Material 3: the wave lies flat at the start (up to 10%) and at the end (from 95%)
  // a clean switch (with a short CSS fade), never both shapes half-visible at once
  const wavy = (v: number) => v > 0.1 && v < 0.95;
  const waveOpacity = useTransform(clamped, (v) => (wavy(v) ? 1 : 0));
  const flatOpacity = useTransform(clamped, (v) => (wavy(v) ? 0 : 1));
  const tint = `color-mix(in srgb, ${color} 26%, transparent)`;

  return (
    <>
      <motion.span className="absolute right-0 top-1/2 h-1 -translate-y-1/2 rounded-full" style={{ left: trackLeft, opacity: trackOpacity, background: tint }} />
      <motion.span className="absolute right-0 top-1/2 h-1 w-1 -translate-y-1/2 rounded-full" style={{ opacity: trackOpacity, background: color }} />
      <motion.span className="absolute inset-y-0 left-0" style={{ width, opacity: barOpacity }}>
        <motion.span className="rule-wave absolute inset-0 rounded-full transition-opacity duration-300" style={{ opacity: waveOpacity, background: color }} />
        <motion.span className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full transition-opacity duration-300" style={{ opacity: flatOpacity, background: color }} />
      </motion.span>
    </>
  );
}
