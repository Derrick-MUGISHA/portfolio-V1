'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Doodle, { Annotation, chapterColor } from './Doodle';
import Rule from '@/app/(visitors)/components/art/Rule';

export interface Stat {
  value: number | null;
  suffix?: string;
  label: string;
}

const STATEMENT =
  "I don't design for decoration. I build clear, fast products that people trust, from Kigali, for teams anywhere.";

const ACCENT = chapterColor('01');
const STAT_COLORS = ['#7cc8ff', '#ff7ac2', '#b8f55a', '#ffd84d'];

/** Words that get marked up: marker highlight, hand-drawn circle or underline. */
const MARKS: Record<string, { kind: 'marker' | 'circle' | 'underline'; color: string }> = {
  decoration: { kind: 'underline', color: '#ff6b6b' },
  'clear,': { kind: 'marker', color: ACCENT },
  fast: { kind: 'marker', color: ACCENT },
  products: { kind: 'marker', color: ACCENT },
  trust: { kind: 'circle', color: '#ff7ac2' },
  'Kigali,': { kind: 'underline', color: '#b8f55a' },
};

/**
 * Chapter 01 — a large statement that lights up word by word as you scroll,
 * followed by count-up figures.
 */
export default function StatementSection({ stats }: { stats: Stat[] }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        root.querySelectorAll('[data-word]'),
        { opacity: 0.14 },
        {
          opacity: 1,
          stagger: 0.1,
          ease: 'none',
          scrollTrigger: { trigger: root.querySelector('[data-statement]'), start: 'top 80%', end: 'bottom 45%', scrub: true },
        },
      );
    });
    return () => media.revert();
  }, []);

  // Count up each figure once it enters the viewport (instantly under reduced motion).
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const tweens: gsap.core.Tween[] = [];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          observer.unobserve(entry.target);
          const el = entry.target as HTMLElement;
          el.dataset.counted = '';
          const target = Number(el.dataset.count);
          if (reduce) {
            el.textContent = String(target);
            return;
          }
          const counter = { v: 0 };
          tweens.push(
            gsap.to(counter, {
              v: target,
              duration: 1.6,
              ease: 'power3.out',
              onUpdate: () => { el.textContent = String(Math.round(counter.v)); },
            }),
          );
        });
      },
      { threshold: 0.6 },
    );
    root.querySelectorAll('[data-count]:not([data-counted])').forEach((el) => observer.observe(el));
    return () => {
      observer.disconnect();
      tweens.forEach((t) => t.kill());
    };
  }, [stats]);

  return (
    <section ref={ref} id="approach" aria-labelledby="approach-title" className="relative py-28 md:py-40">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-4 font-art text-sm font-semibold uppercase tracking-[0.18em]">
          <span className="rounded-full px-3 py-1 tabular-nums text-[#111322]" style={{ background: ACCENT }}>01</span>
          <Rule color={ACCENT} />
          <span id="approach-title" data-ink style={{ color: ACCENT }}>Approach</span>
        </div>

        <div className="relative mt-14">
          <p className="mb-6 font-display uppercase text-[clamp(1.6rem,3vw,2.8rem)] leading-none text-foreground">
            The <span style={{ color: ACCENT }}>approach</span>
          </p>
          <p
            data-statement
            className="scroll-skew max-w-[26ch] font-art font-bold leading-[1.15] tracking-[-0.02em] text-[clamp(1.7rem,3.6vw,3.6rem)] text-foreground"
          >
            {STATEMENT.split(' ').map((word, i) => {
              const mark = MARKS[word];
              return (
                <span key={i} data-word className="relative inline-block whitespace-pre">
                  {mark?.kind === 'marker' ? (
                    <span className="-mx-[0.08em] rounded-[0.2em] px-[0.08em] text-[#111322]" style={{ background: mark.color }}>{word}</span>
                  ) : (
                    word
                  )}
                  {mark?.kind === 'circle' && (
                    <Doodle shape="circle" color={mark.color} weight={3} className="absolute -inset-x-[0.35em] -inset-y-[0.25em] h-[150%] w-[calc(100%+0.7em)]" delay={0.3} />
                  )}
                  {mark?.kind === 'underline' && (
                    <Doodle shape="underline" color={mark.color} weight={3} className="absolute -bottom-[0.25em] left-0 h-[0.5em] w-full" delay={0.4} />
                  )}{' '}
                </span>
              );
            })}
          </p>
          <Doodle shape="star" color="#ffd84d" weight={3} className="absolute -top-8 right-[12%] hidden h-16 w-16 md:block" delay={0.6} />
          <Doodle shape="spiral" color={ACCENT} weight={2.5} className="absolute bottom-0 right-[22%] hidden h-20 w-20 lg:block" delay={0.9} />
        </div>

        <dl className="mt-20 grid grid-cols-2 border-t border-border md:grid-cols-4">
          {stats.map((stat, i) => (
            <div key={stat.label} className="flex flex-col-reverse border-b border-border py-8 pr-6 md:border-b-0 md:border-r md:pl-6 md:first:pl-0 md:last:border-r-0">
              <dt className="mt-5 font-art text-base font-semibold leading-snug text-foreground/85">{stat.label}</dt>
              <dd className="font-display text-[clamp(2.4rem,5vw,4.5rem)] leading-none" style={{ color: STAT_COLORS[i % STAT_COLORS.length] }}>
                {stat.value === null ? (
                  <span className="text-muted-foreground">·</span>
                ) : (
                  <>
                    <span data-count={stat.value} key={stat.value}>0</span>
                    {stat.suffix}
                  </>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
