'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { timelineEvents } from '@/app/(visitors)/components/timeline';
import { Annotation } from './Doodle';
import TechIcon from './TechIcon';
import Arrow from '@/app/(visitors)/components/art/Arrow';

/**
 * Chapter 04 — the journey told as a git history. Each role/milestone is a
 * commit; design and backend work branch off `main` and merge back in. The
 * graph draws itself as you scroll, so the page reads like `git log --graph`
 * turned into a story.
 */

type Lane = 0 | 1 | 2;
const LANES: { name: string; color: string; x: number }[] = [
  { name: 'main', color: '#ffa94d', x: 22 },
  { name: 'design', color: '#ff7ac2', x: 62 },
  { name: 'backend', color: '#a98bff', x: 62 },
];

/** How each timeline entry sits in the graph (same order as timelineEvents). */
const STORY: { lane: Lane; fork?: Lane; merge?: Lane; message: string; chapter: string }[] = [
  { lane: 0, message: 'init: first lines of code', chapter: 'it starts here' },
  { lane: 1, fork: 1, message: 'feat(design): interfaces people enjoy', chapter: 'a new branch' },
  { lane: 0, merge: 1, message: 'merge design → frontend', chapter: 'branches merge' },
  { lane: 2, fork: 2, message: 'feat(backend): APIs & databases', chapter: 'going deeper' },
  { lane: 0, merge: 2, message: 'release: shipping product UI', chapter: 'today' },
];

/** Decorative short "commit hash" derived from the entry, stable between renders. */
function hash(text: string) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  return (h >>> 0).toString(16).padStart(8, '0').slice(0, 7);
}

const DOT_Y = 28; // px from the row top: where curves land and the commit dot sits

/** Graph column for one commit row: fixed-height curve strip on top, straight lanes below. */
function GraphCell({ index, last }: { index: number; last: boolean }) {
  const step = STORY[index];
  const lane = LANES[step.lane];
  const side = step.fork ?? step.merge;
  const sideLane = side !== undefined ? LANES[side] : null;
  const main = LANES[0];
  const first = index === 0;

  const line = (x: number, color: string, top: number) => (
    <span
      data-graph-line
      aria-hidden
      className="absolute bottom-0 w-[3px] origin-top -translate-x-1/2 rounded-full"
      style={{ left: x, top, background: color }}
    />
  );

  return (
    <div className="relative w-[84px] shrink-0 self-stretch">
      <svg aria-hidden width="84" height="40" viewBox="0 0 84 40" className="absolute left-0 top-0 overflow-visible">
        {!first && <path data-graph d={`M${main.x} 0 L${main.x} 40`} stroke={main.color} strokeWidth={3} fill="none" strokeLinecap="round" />}
        {step.fork !== undefined && sideLane && (
          <path data-graph d={`M${main.x} 0 C ${main.x} 18, ${sideLane.x} 10, ${sideLane.x} ${DOT_Y} L${sideLane.x} 40`} stroke={sideLane.color} strokeWidth={3} fill="none" strokeLinecap="round" />
        )}
        {step.merge !== undefined && sideLane && (
          <path data-graph d={`M${sideLane.x} 0 C ${sideLane.x} 12, ${main.x} 14, ${main.x} ${DOT_Y}`} stroke={sideLane.color} strokeWidth={3} fill="none" strokeLinecap="round" />
        )}
      </svg>
      {/* straight lanes below the curve strip */}
      {last ? (
        <span
          aria-hidden
          className="absolute bottom-0 border-l-[3px] border-dashed"
          style={{ left: main.x - 1.5, top: DOT_Y + 12, borderColor: `${main.color}99` }}
        />
      ) : (
        line(main.x, main.color, first ? DOT_Y : 40)
      )}
      {step.fork !== undefined && sideLane && line(sideLane.x, sideLane.color, 40)}
      {/* commit dot (HTML so it stays round) */}
      <span
        data-commit
        className="absolute z-10 grid h-5 w-5 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-[3px] bg-[#0b0b0d]"
        style={{ left: lane.x, top: DOT_Y, borderColor: lane.color, boxShadow: `0 0 0 4px ${lane.color}33` }}
      >
        {last && <span className="h-1.5 w-1.5 rounded-full" style={{ background: lane.color }} />}
      </span>
    </div>
  );
}

/** Vertical story — phones and reduced motion. */
function GitJourneyVertical() {
  const root = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();

  // shown only with reduced motion on, so the graph is drawn complete

  return (
    <div className="mx-auto max-w-4xl">
      {/* the command that "prints" the story */}
      <p className="mb-8 font-mono text-sm text-foreground/70">
        <span style={{ color: LANES[0].color }}>~/derrick</span> $ git log --graph --story
      </p>

      <ol ref={root} className="relative">
        {timelineEvents.map((event, i) => {
          const step = STORY[i] ?? { lane: 0 as Lane, message: event.title, chapter: '' };
          const lane = LANES[step.lane];
          const last = i === timelineEvents.length - 1;
          return (
            <li key={`${event.title}-${i}`} data-row className="flex gap-3 md:gap-6">
              <GraphCell index={Math.min(i, STORY.length - 1)} last={last} />

              <motion.article
                initial={reduce ? false : { opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="min-w-0 flex-1 pb-16 md:pb-20"
              >
                {/* commit header line */}
                <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[13px]">
                  <span className="text-[#ffd84d]">{hash(event.title + event.company + i)}</span>
                  {last && (
                    <span className="rounded-full border px-2 py-0.5 text-[11px]" style={{ borderColor: LANES[0].color, color: LANES[0].color }}>
                      HEAD → main
                    </span>
                  )}
                  <span className="rounded-full px-2 py-0.5 text-[11px] font-semibold text-[#111322]" style={{ background: lane.color }}>
                    {lane.name}
                  </span>
                  <span className="text-foreground/60">{event.year}</span>
                </p>
                <p className="mt-2 font-mono text-[15px] text-foreground/85">{step.message}</p>

                {/* the story */}
                <h3 className="mt-4 font-art text-[clamp(1.5rem,2.8vw,2.4rem)] font-extrabold leading-tight tracking-[-0.02em] text-foreground">
                  {event.title} <span style={{ color: lane.color }}>@ {event.company}</span>
                </h3>
                <p className="mt-3 max-w-2xl font-art text-base font-medium leading-relaxed text-foreground/75 md:text-lg">
                  {event.description}
                </p>

                {/* what this chapter added, diff-style */}
                {event.technologies.length > 0 && (
                  <ul className="mt-5 flex flex-wrap gap-2 font-mono text-xs">
                    {event.technologies.map((tech) => (
                      <li key={tech} className="inline-flex items-center gap-1.5 rounded-md border border-foreground/15 bg-foreground/[0.04] py-1 pl-1.5 pr-2.5 text-foreground/85">
                        <span className="text-[#5dffb3]">+</span>
                        <TechIcon name={tech} />
                        {tech}
                      </li>
                    ))}
                  </ul>
                )}

                {step.chapter && (
                  <Annotation color={lane.color} arrow="left" className="mt-4" rotate={i % 2 ? 3 : -4}>
                    {step.chapter}
                  </Annotation>
                )}
              </motion.article>
            </li>
          );
        })}

        {/* the open end of the story */}
        <li className="flex gap-3 md:gap-6">
          <div className="relative w-[84px] shrink-0">
            <span
              aria-hidden
              className="absolute top-0 h-24 border-l-[3px] border-dashed"
              style={{ left: LANES[0].x - 1.5, borderColor: `${LANES[0].color}99` }}
            />
          </div>
          <div className="flex-1 pt-6">
            <p className="font-mono text-sm text-foreground/60">$ git commit -m &quot;next chapter&quot;</p>
            <Link
              href="/contact"
              className="art-link mt-3 inline-block font-display uppercase text-[clamp(1.6rem,3.5vw,3rem)] leading-none text-foreground"
            >
              Write it with me <span className="arrow"><Arrow /></span>
            </Link>
          </div>
        </li>
      </ol>
    </div>
  );
}

/* ── Pinned, scrolls right <- left, on every screen ───────────────────────── */

const MAIN_Y = 96; // lane strip: main lane y
const SIDE_Y = 34; // branch lane y
const STRIP_H = 130;

type Dims = { card: number; gap: number; pad: number; end: number };
/** Pixel layout for a screen width: desktop keeps 480px cards, a phone gets ~80vw ones. */
function dimsFor(vw: number): Dims {
  return {
    card: Math.min(480, Math.round(vw * 0.8)),
    gap: Math.round(Math.min(200, Math.max(72, vw * 0.14))),
    pad: Math.round(Math.min(640, vw * 0.5)), // the history enters from the right
    end: Math.min(520, Math.round(vw * 0.85)), // closing "next chapter" panel
  };
}

function useDims() {
  const [dims, setDims] = useState(() => dimsFor(typeof window === 'undefined' ? 1440 : window.innerWidth));
  useEffect(() => {
    let width = window.innerWidth;
    let timer = 0;
    // phones resize the height as the address bar moves: only a new width re-lays the graph
    const onResize = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        if (window.innerWidth === width) return;
        width = window.innerWidth;
        setDims(dimsFor(width));
      }, 200);
    };
    window.addEventListener('resize', onResize);
    return () => { window.removeEventListener('resize', onResize); window.clearTimeout(timer); };
  }, []);
  return dims;
}

function HorizontalGraph({ n, width, dims }: { n: number; width: number; dims: Dims }) {
  const x = (i: number) => dims.pad + i * (dims.card + dims.gap) + 10;
  const k = dims.gap / 200; // branch curves live in the gap, so they scale with it
  const laneY = (l: Lane) => (l === 0 ? MAIN_Y : SIDE_Y);
  // pair every fork with the following merge of the same lane
  const branches: { lane: Lane; from: number; to: number }[] = [];
  STORY.forEach((step, i) => {
    if (step.fork !== undefined) {
      const to = STORY.findIndex((s2, j) => j > i && s2.merge === step.fork);
      branches.push({ lane: step.fork, from: i, to: to === -1 ? n - 1 : to });
    }
  });
  const lastX = x(n - 1);

  return (
    <svg aria-hidden width={width} height={STRIP_H} className="absolute left-0 top-0 overflow-visible">
      {/* main: solid through the history, dashed into the future */}
      <path data-main d={`M${x(0)} ${MAIN_Y} L${lastX} ${MAIN_Y}`} stroke={LANES[0].color} strokeWidth={4} fill="none" strokeLinecap="round" />
      <path d={`M${lastX + 24} ${MAIN_Y} L${width - 40} ${MAIN_Y}`} stroke={`${LANES[0].color}88`} strokeWidth={3} strokeDasharray="10 10" fill="none" />
      {branches.map((b) => {
        const fx = x(b.from);
        const mx = x(b.to);
        const d = `M${fx - 170 * k} ${MAIN_Y} C ${fx - 100 * k} ${MAIN_Y}, ${fx - 110 * k} ${SIDE_Y}, ${fx - 40 * k} ${SIDE_Y} L${mx - 170 * k} ${SIDE_Y} C ${mx - 100 * k} ${SIDE_Y}, ${mx - 110 * k} ${MAIN_Y}, ${mx - 30 * k} ${MAIN_Y}`;
        return <path key={b.from} data-branch d={d} stroke={LANES[b.lane].color} strokeWidth={4} fill="none" strokeLinecap="round" />;
      })}
      {STORY.slice(0, n).map((step, i) => (
        <g key={i} data-dot style={{ transformOrigin: `${x(i)}px ${laneY(step.lane)}px` }}>
          <circle cx={x(i)} cy={laneY(step.lane)} r={16} fill={`${LANES[step.lane].color}33`} />
          <circle cx={x(i)} cy={laneY(step.lane)} r={9} fill="#0b0b0d" stroke={LANES[step.lane].color} strokeWidth={4} />
          {i === n - 1 && <circle cx={x(i)} cy={laneY(step.lane)} r={3.5} fill={LANES[step.lane].color} />}
        </g>
      ))}
    </svg>
  );
}

function GitJourneyHorizontal() {
  const section = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const year = useRef<HTMLSpanElement>(null);
  const commit = useRef<HTMLSpanElement>(null);
  const n = Math.min(timelineEvents.length, STORY.length);
  const dims = useDims();
  const width = dims.pad + n * dims.card + (n - 1) * dims.gap + dims.gap + dims.end + dims.pad;

  useEffect(() => {
    const root = section.current;
    const rail = track.current;
    if (!root || !rail) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add('(prefers-reduced-motion: no-preference)', () => {
      const distance = () => Math.max(0, rail.scrollWidth - window.innerWidth);

      // Every lane is "inked" up to a pen that sits at 70% of the screen width,
      // so the graph is always drawn exactly as far as you have scrolled.
      const inks = Array.from(rail.querySelectorAll<SVGPathElement>('[data-main], [data-branch]')).map((path) => {
        const box = path.getBBox();
        const length = path.getTotalLength();
        path.style.strokeDasharray = `${length}`;
        path.style.strokeDashoffset = `${length}`;
        return { path, length, from: box.x, span: Math.max(1, box.width) };
      });
      const ink = () => {
        const pen = -Number(gsap.getProperty(rail, 'x')) + window.innerWidth * 0.7;
        inks.forEach(({ path, length, from, span }) => {
          const t = Math.min(1, Math.max(0, (pen - from) / span));
          path.style.strokeDashoffset = `${length * (1 - t)}`;
        });
      };

      const move = gsap.to(rail, {
        x: () => -distance(),
        ease: 'none',
        onUpdate: ink,
        scrollTrigger: {
          trigger: root,
          start: 'top top',
          // 1.6× scroll per pixel of travel: the story glides instead of rushing past
          end: () => `+=${distance() * 1.6}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });

      ink();

      // commits: dot pops, card swings up into place
      rail.querySelectorAll<HTMLElement>('[data-hcard]').forEach((card, i) => {
        const dot = rail.querySelectorAll('[data-dot]')[i];
        gsap.fromTo(card, { y: 80, rotate: i % 2 ? 4 : -4, opacity: 0 }, {
          y: 0,
          rotate: 0,
          opacity: 1,
          ease: 'power2.out',
          scrollTrigger: { trigger: card, containerAnimation: move, start: 'left 95%', end: 'left 60%', scrub: 0.5 },
        });
        if (dot) {
          gsap.fromTo(dot, { scale: 0 }, {
            scale: 1,
            ease: 'back.out(3)',
            scrollTrigger: { trigger: card, containerAnimation: move, start: 'left 80%', end: 'left 70%', scrub: 0.3 },
          });
        }
        // HUD shows the commit in focus
        ScrollTrigger.create({
          trigger: card,
          containerAnimation: move,
          start: 'left 55%',
          end: 'right 55%',
          onToggle: (self) => {
            if (!self.isActive) return;
            const event = timelineEvents[i];
            if (year.current) year.current.textContent = event.year;
            if (commit.current) commit.current.textContent = `${hash(event.title + event.company + i)} · ${STORY[i].message}`;
          },
        });
      });
    });

    return () => media.revert();
  }, [dims]);

  return (
    <div ref={section} className="relative flex h-svh flex-col justify-center overflow-hidden">
      {/* HUD: stays put while the history slides past */}
      <div className="pointer-events-none absolute inset-x-0 top-[10vh] z-10 flex items-end justify-between gap-4 px-[6vw] md:top-[12vh]">
        <p className="min-w-0 font-mono text-xs text-foreground/70 md:text-sm">
          <span style={{ color: LANES[0].color }}>~/derrick</span> $ git log --graph --story
          <span ref={commit} className="mt-1 block text-[#ffd84d]">{hash(timelineEvents[0].title + timelineEvents[0].company + 0)} · {STORY[0].message}</span>
        </p>
        <span ref={year} className="font-display text-[clamp(3rem,7vw,7rem)] leading-none text-transparent" style={{ WebkitTextStroke: `2px ${LANES[0].color}` }}>
          {timelineEvents[0].year}
        </span>
      </div>

      <div ref={track} className="relative mt-[10vh] will-change-transform" style={{ width }}>
        <HorizontalGraph n={n} width={width} dims={dims} />
        <ol className="relative flex items-start" style={{ paddingLeft: dims.pad, gap: dims.gap, paddingTop: STRIP_H + 18 }}>
          {timelineEvents.slice(0, n).map((event, i) => {
            const step = STORY[i];
            const lane = LANES[step.lane];
            const last = i === n - 1;
            return (
              <li key={`${event.title}-${i}`} data-hcard className="shrink-0" style={{ width: dims.card }}>
                <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[13px]">
                  <span className="text-[#ffd84d]">{hash(event.title + event.company + i)}</span>
                  {last && (
                    <span className="rounded-full border px-2 py-0.5 text-[11px]" style={{ borderColor: LANES[0].color, color: LANES[0].color }}>
                      HEAD → main
                    </span>
                  )}
                  <span className="rounded-full px-2 py-0.5 text-[11px] font-semibold text-[#111322]" style={{ background: lane.color }}>
                    {lane.name}
                  </span>
                  <span className="text-foreground/60">{event.year}</span>
                </p>
                <p className="mt-2 font-mono text-[14px] text-foreground/85">{step.message}</p>
                <h3 className="mt-3 font-art text-[clamp(1.3rem,5vw,1.75rem)] font-extrabold leading-tight tracking-[-0.02em] text-foreground">
                  {event.title} <span style={{ color: lane.color }}>@ {event.company}</span>
                </h3>
                <p className="mt-3 font-art text-sm font-medium leading-relaxed text-foreground/75 md:text-base">{event.description}</p>
                <ul className="mt-4 flex flex-wrap gap-2 font-mono text-xs">
                  {event.technologies.map((tech) => (
                    <li key={tech} className="inline-flex items-center gap-1.5 rounded-md border border-foreground/15 bg-foreground/[0.04] py-1 pl-1.5 pr-2.5 text-foreground/85">
                      <span className="text-[#5dffb3]">+</span>
                      <TechIcon name={tech} />
                      {tech}
                    </li>
                  ))}
                </ul>
                <Annotation color={lane.color} arrow="left" className="mt-4" rotate={i % 2 ? 3 : -4}>
                  {step.chapter}
                </Annotation>
              </li>
            );
          })}
          <li className="shrink-0 self-center" style={{ width: dims.end }}>
            <p className="font-mono text-sm text-foreground/60">$ git commit -m &quot;next chapter&quot;</p>
            <Link href="/contact" className="art-link mt-3 inline-block font-display uppercase text-[clamp(2rem,4vw,3.6rem)] leading-none text-foreground">
              Write it with me <span className="arrow"><Arrow /></span>
            </Link>
          </li>
        </ol>
      </div>
    </div>
  );
}

/** Every screen gets the pinned horizontal history; reduced motion reads it vertically. */
export default function GitJourney() {
  return (
    <>
      <div className="hidden motion-safe:block">
        <GitJourneyHorizontal />
      </div>
      <div className="container mx-auto max-w-5xl px-4 motion-safe:hidden">
        <GitJourneyVertical />
      </div>
    </>
  );
}
