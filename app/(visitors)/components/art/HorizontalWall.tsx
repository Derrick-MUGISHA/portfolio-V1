'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { showcase } from '@/lib/showcase';
import Doodle, { Annotation, chapterColor, type DoodleShape } from './Doodle';
import Arrow from '@/app/(visitors)/components/art/Arrow';

const ACCENT = chapterColor('02');
const CARD_COLORS = ['#7cc8ff', '#ff7ac2', '#b8f55a', '#ffa94d', '#a98bff', '#ffd84d', '#ff6b6b', '#5ee6c8'];
const CARD_SHAPES: DoodleShape[] = ['star', 'spiral', 'burst', 'heart', 'zigzag', 'circle', 'star', 'burst'];
const CARD_NOTES = ['open me', 'look closer', 'made in Kigali', 'built with care', 'click me!', 'keep going', 'still here?', 'last one!'];

/**
 * Pinned horizontal gallery: vertical scroll drives the track sideways while
 * the cards tilt and the WebGL images (`img[data-gl]`) wobble with speed.
 * Touch / narrow / reduced motion: a native horizontal scroller with snap.
 */
export default function HorizontalWall() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = section.current;
    const rail = track.current;
    if (!root || !rail) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add('(prefers-reduced-motion: no-preference)', () => {
      const distance = () => Math.max(0, rail.scrollWidth - window.innerWidth);
      const move = gsap.to(rail, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: root,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      });

      // Each card swings in as it crosses the screen.
      rail.querySelectorAll<HTMLElement>('[data-card]').forEach((card, i) => {
        gsap.fromTo(
          card,
          { rotate: i % 2 ? 7 : -7, yPercent: i % 2 ? 12 : -8 },
          {
            rotate: i % 2 ? -3 : 3,
            yPercent: 0,
            ease: 'none',
            scrollTrigger: { trigger: card, containerAnimation: move, start: 'left right', end: 'right left', scrub: true },
          },
        );
      });

      // Giant word slides against the track.
      const backword = root.querySelector('[data-backword]');
      if (backword) gsap.to(backword, {
        xPercent: -35,
        ease: 'none',
        scrollTrigger: { trigger: root, start: 'top top', end: () => `+=${distance()}`, scrub: true },
      });
    });

    return () => media.revert();
  }, []);

  return (
    <section
      ref={section}
      id="work"
      data-gl-clip
      aria-labelledby="wall-title"
      className="relative overflow-hidden motion-safe:flex motion-safe:h-svh motion-safe:items-center"
    >
      <p
        data-backword
        aria-hidden
        className="pointer-events-none absolute left-0 top-1/2 hidden -translate-y-1/2 whitespace-nowrap font-display uppercase leading-none text-[30vw] text-transparent opacity-[0.16] motion-safe:block"
        style={{ WebkitTextStroke: `2px ${ACCENT}` }}
      >
        Selected work · Selected work
      </p>

      <div
        ref={track}
        className="relative flex items-center gap-8 px-[6vw] py-20 motion-safe:py-0 motion-reduce:snap-x motion-reduce:snap-mandatory motion-reduce:overflow-x-auto md:gap-[6vw]"
      >
        <div className="relative w-[80vw] shrink-0 snap-start md:w-[42vw]">
          <p className="flex items-center gap-3 font-art text-sm font-semibold uppercase tracking-[0.18em]">
            <span className="rounded-full px-3 py-1 text-[#111322]" style={{ background: ACCENT }}>02</span>
            <span data-ink style={{ color: ACCENT }}>Selected work · {showcase.length} projects</span>
          </p>
          <h2 id="wall-title" className="relative mt-6 font-display uppercase leading-[0.95] text-[clamp(2.6rem,7vw,7rem)] text-foreground">
            Crafted
            <br />
            <span style={{ color: ACCENT }}>in Kigali</span>
            <Doodle shape="squiggle" color="#ffd84d" weight={3} className="absolute -bottom-4 left-0 h-6 w-[60%]" delay={0.4} />
            <Doodle shape="star" color="#7cc8ff" weight={3} className="absolute -right-4 -top-10 h-16 w-16" delay={0.7} />
          </h2>
          <p className="mt-10 max-w-sm font-art text-lg font-medium leading-snug text-foreground/80">
            Platforms, products and websites shipped for startups, non-profits and the open-source community.
          </p>
          <Annotation color="#b8f55a" arrow="right" className="mt-6" rotate={-3}>
            keep scrolling
          </Annotation>
        </div>

        {showcase.map((item, i) => (
          <Link
            key={item.id}
            href={`/project/${item.id}`}
            data-card
            data-gl-rotate
            className="group relative block w-[72vw] shrink-0 snap-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-foreground md:w-[min(30vw,28rem)]"
            style={{ '--card': CARD_COLORS[i % CARD_COLORS.length] } as React.CSSProperties}
          >
            {/* hand-drawn frame, offset behind the picture (outline only: the WebGL image shows through) */}
            <span aria-hidden className="absolute inset-0 aspect-[3/4] translate-x-3 translate-y-3 rotate-[1.5deg] border-[3px] border-[var(--card)] transition-transform duration-500 group-hover:translate-x-5 group-hover:translate-y-5" />
            <span
              aria-hidden
              className="absolute -left-3 -top-[0.6em] z-10 font-display text-[clamp(3rem,6vw,6rem)] leading-none text-[var(--card)]"
              style={{ WebkitTextStroke: '2px #0b0b0d', paintOrder: 'stroke fill' }}
            >
              {String(i + 1).padStart(2, '0')}
            </span>
            <span className="relative block aspect-[3/4] overflow-hidden">
              <img data-gl src={item.image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
            </span>
            <span
              className="absolute right-3 top-3 z-10 rotate-3 px-3 py-1 font-art text-xs font-bold uppercase tracking-[0.12em] text-[#111322] shadow-[3px_3px_0_#0b0b0d]"
              style={{ background: 'var(--card)' }}
            >
              {item.category}
            </span>
            <Doodle
              shape={CARD_SHAPES[i % CARD_SHAPES.length]}
              color={CARD_COLORS[(i + 3) % CARD_COLORS.length]}
              weight={3}
              className={`absolute z-10 h-16 w-16 ${i % 2 ? '-bottom-6 -left-8' : '-right-8 top-1/3'}`}
              delay={0.3}
            />
            <span className="mt-6 flex items-baseline justify-between gap-4">
              <span className="font-art text-[clamp(1.4rem,2.3vw,2.4rem)] font-extrabold leading-tight tracking-[-0.02em] text-foreground">
                {item.title}
              </span>
              <span aria-hidden className="text-3xl text-[var(--card)] transition-transform duration-300 group-hover:rotate-45"><Arrow /></span>
            </span>
            <Annotation color={CARD_COLORS[i % CARD_COLORS.length]} arrow="left" className="mt-1" rotate={i % 2 ? 3 : -4}>
              {CARD_NOTES[i % CARD_NOTES.length]}
            </Annotation>
          </Link>
        ))}

        <div className="flex w-[70vw] shrink-0 snap-center flex-col items-start justify-center md:w-[36vw]">
          <Link
            href="/work"
            className="art-link relative font-display uppercase text-[clamp(2rem,5vw,5rem)] leading-none text-foreground"
          >
            All work <span className="arrow"><Arrow /></span>
            <Doodle shape="circle" color={ACCENT} weight={3} className="absolute -inset-x-6 -inset-y-5 h-[calc(100%+2.5rem)] w-[calc(100%+3rem)]" delay={0.3} />
          </Link>
          <Annotation color="#ffd84d" arrow="left" className="mt-8" rotate={-5}>
            there&apos;s more over here
          </Annotation>
        </div>
      </div>
    </section>
  );
}
