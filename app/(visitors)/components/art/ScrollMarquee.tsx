'use client';

import { useRef } from 'react';
import { useParallax } from '@/hooks/use-parallax';

const DEFAULT_WORDS = ['Design', 'Develop', 'Deliver'];

/**
 * Two oversized type bands that slide in opposite directions as the page
 * scrolls. Purely decorative, so hidden from assistive tech.
 */
export default function ScrollMarquee({ words = DEFAULT_WORDS }: { words?: string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  useParallax(ref);

  // Long enough to cover the screen through the whole slide (≥ ~165vw), short
  // enough to stay one GPU layer — oversized layers get tiled and flicker.
  const line = Array.from({ length: words.length >= 6 ? 1 : 2 }, () => words).flat();

  return (
    <div ref={ref} aria-hidden className="relative select-none overflow-hidden py-10 md:py-16">
      {[{ speed: 8, outline: false }, { speed: -8, outline: true }].map(({ speed, outline }) => (
        <div key={speed} className="-ml-[50vw] w-max">
          <div
            data-speed-x={speed}
            className={`flex whitespace-nowrap will-change-transform [backface-visibility:hidden] font-display uppercase leading-[1.15] text-[clamp(3rem,11vw,10rem)] ${outline ? 'text-outline' : 'text-foreground/90'}`}
          >
            {line.map((word, i) => (
              <span key={i} className="flex items-center">
                {word}
                <span className="mx-[0.35em] text-[0.4em] text-muted-foreground">✦</span>
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
