'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { useParallax } from '@/hooks/use-parallax';
import { SKETCHES, sketch } from '@/lib/masterpieces';

/**
 * A full-screen interlude of master drawings, nothing else: columns of
 * sketches pinned to a paper wall, each column drifting at its own speed as
 * the page scrolls. Hover (fine pointers) reveals the drawing's credit.
 */

const COLUMNS = [
  { speed: 18, offset: '-18%' },
  { speed: -14, offset: '-42%' },
  { speed: 22, offset: '-8%' },
  { speed: -18, offset: '-30%' },
  { speed: 14, offset: '-50%' },
  { speed: -22, offset: '-14%' },
];

export default function SketchWall() {
  const wall = useRef<HTMLElement>(null);
  useParallax(wall);

  return (
    <section
      ref={wall}
      aria-label="Master drawings"
      className="relative h-[100svh] min-h-[560px] w-full overflow-hidden bg-[#efe8d8]"
    >
      <div className="absolute inset-0 grid grid-cols-3 gap-3 px-3 md:grid-cols-4 md:gap-4 md:px-4 lg:grid-cols-6">
        {COLUMNS.map((col, c) => (
          <div
            key={c}
            data-speed={col.speed}
            className={`flex flex-col gap-3 will-change-transform md:gap-4 ${c >= 3 ? 'hidden md:flex' : ''} ${c >= 4 ? 'md:hidden lg:flex' : ''}`}
            style={{ marginTop: col.offset }}
          >
            {Array.from({ length: 5 }, (_, k) => {
              const art = sketch(c * 5 + k); // neighbours across a row are 5 apart, so no drawing sits next to itself
              return (
                <figure
                  key={k}
                  className="group relative shrink-0 overflow-hidden rounded-xs bg-[#f7f2e6] p-2 shadow-[0_14px_30px_-16px_rgba(60,40,10,0.55)]"
                  style={{ rotate: `${((c + k) % 3) - 1}deg` }}
                >
                  <div className="relative aspect-[4/5] overflow-hidden" style={{ background: art.tone }}>
                    <Image
                      src={art.src}
                      alt={`${art.title}, ${art.artist}`}
                      fill
                      sizes="(min-width:1024px) 17vw, (min-width:768px) 25vw, 34vw"
                      className="object-cover mix-blend-multiply"
                      style={{ objectPosition: art.focus }}
                    />
                  </div>
                  <figcaption className="pointer-events-none absolute inset-x-2 bottom-2 translate-y-2 bg-[#f7f2e6]/95 px-2 py-1.5 text-[11px] leading-snug text-[#3a2f20] opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <i>{art.title}</i> · {art.artist}, {art.year}
                  </figcaption>
                </figure>
              );
            })}
          </div>
        ))}
      </div>
      {/* paper vignette */}
      <div aria-hidden className="pointer-events-none absolute inset-0 shadow-[inset_0_0_120px_rgba(80,55,20,0.35)]" />
      <span className="sr-only">{SKETCHES.map((s) => `${s.title} by ${s.artist}`).join('; ')}</span>
    </section>
  );
}
