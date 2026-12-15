'use client';

import { useEffect, useState } from 'react';
import { scrollToTarget } from '@/lib/smooth-scroll';

export interface IndexEntry {
  id: string;
  label: string;
}

/**
 * Fixed chapter rail for long pages: shows where you are, how far you have
 * read, and jumps to any chapter. Appears once the first chapter is reached.
 */
export default function SectionIndex({ sections }: { sections: IndexEntry[] }) {
  const [active, setActive] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    function measure() {
      frame = 0;
      const line = window.innerHeight * 0.4;
      let current: string | null = null;
      for (const { id } of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(current);
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setProgress(Math.min(1, window.scrollY / max));
    }
    function onScroll() {
      if (!frame) frame = requestAnimationFrame(measure);
    }
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [sections]);

  const visible = active !== null;

  return (
    <nav
      aria-label="Page chapters"
      className={`fixed right-3 top-1/2 z-40 hidden -translate-y-1/2 transition-opacity duration-500 xl:block ${visible ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
    >
      <ol className="relative flex flex-col items-end gap-1 py-2 pr-3">
        <span aria-hidden className="absolute bottom-0 right-0 top-0 w-px bg-border" />
        <span
          aria-hidden
          className="absolute right-0 top-0 w-px origin-top bg-foreground"
          style={{ height: '100%', transform: `scaleY(${progress})` }}
        />
        {sections.map(({ id, label }, i) => {
          const isActive = active === id;
          return (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={isActive ? 'location' : undefined}
                tabIndex={visible ? 0 : -1}
                onClick={(event) => {
                  event.preventDefault();
                  scrollToTarget(id);
                  history.replaceState(null, '', `#${id}`);
                }}
                className="group flex items-center justify-end gap-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] focus-visible:outline-hidden"
              >
                <span
                  className={`whitespace-nowrap rounded-xs bg-background/90 px-2 py-1 text-foreground shadow-xs backdrop-blur transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 ${
                    isActive ? 'translate-x-0 opacity-0' : 'translate-x-2 opacity-0'
                  }`}
                >
                  {label}
                </span>
                <span
                  className={`tabular-nums transition-colors group-focus-visible:underline ${
                    isActive ? 'text-foreground' : 'text-muted-foreground group-hover:text-foreground'
                  }`}
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
