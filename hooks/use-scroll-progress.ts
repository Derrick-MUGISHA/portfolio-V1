'use client';

import { useEffect, type RefObject } from 'react';
import { useMotionValue, useScroll, type MotionValue } from 'framer-motion';

type Offset = NonNullable<Parameters<typeof useScroll>[0]>['offset'];

/**
 * Scroll progress (0..1) of `target`, as a plain MotionValue.
 *
 * framer-motion hands `useScroll` → `useTransform` → opacity/clipPath/transform
 * chains to the browser's native ScrollTimeline. Those animations stop
 * applying once the range ends, so values snap back to their first keyframe
 * (a chapter re-appears, a circle shrinks again). Copying the progress into
 * an ordinary MotionValue keeps everything on the JS path, which holds the
 * end value.
 */
export function useScrollProgress(target: RefObject<HTMLElement | null>, offset: Offset): MotionValue<number> {
  const { scrollYProgress } = useScroll({ target, offset });
  const progress = useMotionValue(0);
  useEffect(() => {
    progress.set(scrollYProgress.get());
    return scrollYProgress.on('change', (v) => progress.set(v));
  }, [scrollYProgress, progress]);
  return progress;
}
