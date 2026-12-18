'use client';

import { useScrollProgress } from '@/hooks/use-scroll-progress';
import Image from 'next/image';
import Link from 'next/link';
import { navigateHome } from '@/lib/smooth-scroll';
import { useRef } from 'react';
import { motion, useReducedMotion, useTransform } from 'framer-motion';
import ChapterHeading from './ChapterHeading';
import { chapterColor } from './Doodle';
import { STUDIES } from '@/lib/masterpieces';
import Rule from '@/app/(visitors)/components/art/Rule';
import Arrow from '@/app/(visitors)/components/art/Arrow';

interface PageHeadProps {
  /** Two-digit page number, matching the nav (Services 02, Work 03…). */
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  /** Which pencil study (STUDIES index) is pinned beside the title. */
  study?: number;
  /** Short mono facts under the heading, e.g. ["6 services", "Kigali, RW"]. */
  meta?: string[];
  /**
   * How the page opens, so pages don't all start the same way:
   * split (title left, study pinned right), center (huge centred title over a
   * giant drifting study), marquee (title runs sideways with the scroll),
   * masthead (newspaper front page).
   */
  variant?: 'split' | 'center' | 'marquee' | 'masthead';
}

/**
 * The opening of every inner page: its label, the numbered display
 * title (an h1), and a small pencil study after a famous painting pinned in
 * the top-right corner, so inner pages speak the same language as home.
 */
export default function PageHead(props: PageHeadProps) {
  const { variant = 'split' } = props;
  if (variant === 'center') return <CenterHead {...props} />;
  if (variant === 'marquee') return <MarqueeHead {...props} />;
  if (variant === 'masthead') return <MastheadHead {...props} />;
  return <SplitHead {...props} />;
}

const ease = [0.22, 1, 0.36, 1] as const;

/** The page's label with a short measuring rule; no way back, the top bar is the navigation. */
function Crumb({ eyebrow, color }: { eyebrow: string; color: string }) {
  return (
    <p className="inline-flex w-[min(22rem,70vw)] items-center gap-4 font-mono text-[11px] uppercase tracking-[0.24em]">
      <span className="shrink-0" style={{ color }}>{eyebrow}</span>
      <Rule color={color} />
    </p>
  );
}

function Meta({ meta, className = '' }: { meta?: string[]; className?: string }) {
  if (!meta?.length) return null;
  return (
    <ul className={`flex flex-wrap gap-x-8 gap-y-2 font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground ${className}`}>
      {meta.map((m) => (
        <li key={m}>{m}</li>
      ))}
    </ul>
  );
}

/** Title words rising out of masks (h1). */
function RisingTitle({ title, color, className }: { title: string; color: string; className: string }) {
  const reduce = useReducedMotion();
  const words = title.split(' ');
  return (
    <h1 className={className}>
      <span className="sr-only">{title}</span>
      <span aria-hidden>
        {words.map((w, i) => (
          <span key={`${w}-${i}`} className="-ml-[0.12em] mr-[0.18em] inline-block overflow-hidden pb-[0.14em] pl-[0.12em] pr-[0.12em] pt-[0.12em] align-bottom last:mr-0">
            <motion.span
              className="inline-block"
              style={i === words.length - 1 && words.length > 1 ? { color } : undefined}
              initial={{ y: reduce ? 0 : '110%' }}
              animate={{ y: 0 }}
              transition={{ duration: 1, delay: 0.15 + i * 0.1, ease }}
            >
              {w}
            </motion.span>
          </span>
        ))}
      </span>
    </h1>
  );
}

function CenterHead({ index, eyebrow, title, description, study = 0, meta }: PageHeadProps) {
  const color = chapterColor(index);
  const art = STUDIES[study % STUDIES.length];
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const scrollYProgress = useScrollProgress(ref, ['start start', 'end start']);
  const artY = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['0%', '22%']);
  const artScale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [1, 1.25]);
  const titleY = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['0%', '-40%']);
  return (
    <section ref={ref} className="relative flex min-h-[92svh] flex-col items-center justify-center overflow-hidden px-4 pb-16 pt-32 text-center">
      <motion.div aria-hidden className="pointer-events-none absolute inset-0 flex items-center justify-center" style={{ y: artY, scale: artScale }}>
        <motion.div
          initial={{ opacity: 0, clipPath: 'circle(0% at 50% 50%)' }}
          animate={{ opacity: 0.32, clipPath: 'circle(75% at 50% 50%)' }}
          transition={{ duration: 2.2, ease }}
          className="relative h-[82svh] w-[min(92vw,80svh)]"
        >
          <Image src={art.src} alt="" fill sizes="80vh" priority className="object-contain" />
        </motion.div>
      </motion.div>
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,hsl(var(--background))_75%)]" />

      <motion.div className="relative z-10 flex flex-col items-center" style={{ y: titleY }}>
        <Crumb eyebrow={eyebrow} color={color} />
        <span className="mt-10 rounded-full px-3 py-1 font-art text-sm font-semibold tabular-nums text-[#111322]" style={{ background: color }}>{index}</span>
        <RisingTitle title={title} color={color} className="mt-6 font-display uppercase leading-[1.08] text-foreground text-[clamp(3rem,12vw,12rem)]" />
        {description && (
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease }}
            className="mt-6 max-w-2xl font-art text-lg font-medium leading-snug text-foreground/80 md:text-xl"
          >
            {description}
          </motion.p>
        )}
        <Meta meta={meta} className="mt-10 justify-center" />
        <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
          Drawing after {art.artist}, {art.title}, {art.year}
        </p>
      </motion.div>
    </section>
  );
}

function MarqueeHead({ index, eyebrow, title, description, study = 0, meta }: PageHeadProps) {
  const color = chapterColor(index);
  const art = STUDIES[study % STUDIES.length];
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const scrollYProgress = useScrollProgress(ref, ['start start', 'end start']);
  const x1 = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['0%', '-35%']);
  const x2 = useTransform(scrollYProgress, [0, 1], reduce ? ['-20%', '-20%'] : ['-20%', '10%']);
  const row = Array.from({ length: 4 }, () => title).join('  ✦  ');
  return (
    <section ref={ref} className="relative overflow-hidden pb-12 pt-32 md:pt-40">
      <div className="mx-auto flex max-w-[1700px] items-center justify-between gap-6 px-4 md:px-8">
        <Crumb eyebrow={eyebrow} color={color} />
        <span className="rounded-full px-3 py-1 font-art text-sm font-semibold tabular-nums text-[#111322]" style={{ background: color }}>{index}</span>
      </div>
      <h1 className="sr-only">{title}</h1>
      <div aria-hidden className="mt-10 select-none space-y-2 whitespace-nowrap font-display uppercase leading-[1.1]">
        <motion.p style={{ x: x1 }} className="text-[clamp(4rem,13vw,13rem)] text-foreground">{row}</motion.p>
        <motion.p style={{ x: x2, WebkitTextStroke: `2px ${color}`, color: 'transparent' }} className="text-[clamp(4rem,13vw,13rem)]">{row}</motion.p>
      </div>
      <div className="mx-auto mt-10 grid max-w-[1700px] items-end gap-8 px-4 md:px-8 lg:grid-cols-12">
        <p className="font-art text-lg font-medium leading-snug text-foreground/80 md:text-xl lg:col-span-6">{description}</p>
        <figure aria-hidden className="hidden items-end justify-end gap-4 lg:col-span-6 lg:flex">
          <figcaption className="text-right font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            {art.title}
            <br />after {art.artist}
          </figcaption>
          <Image src={art.src} alt="" width={art.w} height={art.h} sizes="160px" className="h-auto w-40" />
        </figure>
      </div>
      <Meta meta={meta} className="mx-auto mt-8 max-w-[1700px] border-t border-border/60 px-4 pt-5 md:px-8" />
    </section>
  );
}

function MastheadHead({ index, eyebrow, title, description, study = 0, meta }: PageHeadProps) {
  const color = chapterColor(index);
  const art = STUDIES[study % STUDIES.length];
  const today = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  return (
    <section className="mx-auto max-w-[1700px] px-4 pb-10 pt-32 md:px-8 md:pt-40">
      <Crumb eyebrow={eyebrow} color={color} />
      <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-y-2 border-foreground py-2 font-mono text-[11px] uppercase tracking-[0.24em] text-foreground">
        <span>Issue No. {index}</span>
        <span className="hidden md:inline">Kigali · Remote</span>
        <span>{today}</span>
      </div>
      <motion.div
        initial={{ clipPath: 'inset(0 0 100% 0)' }}
        animate={{ clipPath: 'inset(0 0 0% 0)' }}
        transition={{ duration: 1.1, delay: 0.1, ease }}
      >
        <h1 className="whitespace-nowrap pb-10 pt-4 text-center font-display uppercase leading-[1.15] text-[clamp(3rem,11.5vw,12rem)] text-foreground">
          {title.split(' ').map((w, i, all) => (
            <span key={w} style={i === all.length - 1 && all.length > 1 ? { color } : undefined}>
              {w}
              {i < all.length - 1 ? ' ' : ''}
            </span>
          ))}
        </h1>
      </motion.div>
      <div className="grid gap-8 border-t border-foreground/40 pt-6 md:grid-cols-12">
        <p className="font-art text-lg font-medium leading-snug text-foreground/80 md:col-span-6 md:text-xl">{description}</p>
        <Meta meta={meta} className="flex-col !gap-y-1 md:col-span-3" />
        <figure aria-hidden className="hidden md:col-span-3 md:block">
          <Image src={art.src} alt="" width={art.w} height={art.h} sizes="240px" className="ml-auto h-auto max-h-40 w-auto" />
          <figcaption className="mt-2 text-right font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            Cover: after {art.artist}
          </figcaption>
        </figure>
      </div>
      <div aria-hidden className="mt-6 h-[3px] border-y border-foreground/60" />
    </section>
  );
}

function SplitHead({ index, eyebrow, title, description, study = 0, meta }: PageHeadProps) {
  const reduce = useReducedMotion();
  const color = chapterColor(index);
  const art = STUDIES[study % STUDIES.length];
  return (
    <section className="relative mx-auto max-w-[1700px] px-4 pb-10 pt-32 md:px-8 md:pt-40">
      <Link
        href="/"
        onNavigate={navigateHome}
        className="mb-10 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.24em] text-muted-foreground transition-colors hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        <span aria-hidden><Arrow dir="left" /></span> Home <span aria-hidden className="opacity-40">/</span> <span style={{ color }}>{eyebrow}</span>
      </Link>

      <div className="relative">
        <div className="lg:pr-[17rem]">
          <ChapterHeading as="h1" size="page" index={index} eyebrow={eyebrow} title={title} description={description} />
        </div>

        <motion.figure
          aria-hidden
          className="pointer-events-none absolute -top-6 right-0 hidden w-[13rem] lg:block"
          initial={{ opacity: 0, y: reduce ? 0 : 30, rotate: reduce ? 4 : 12 }}
          animate={{ opacity: 1, y: 0, rotate: 4 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="drop-shadow-[0_0_18px_rgba(255,255,255,0.08)]">
            <Image src={art.src} alt="" width={art.w} height={art.h} sizes="208px" priority className="block h-auto w-full" />
            <figcaption className="mt-2 truncate font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground">{art.title}</figcaption>
          </div>
          <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
            after {art.artist}, {art.year}
          </p>
        </motion.figure>
      </div>

      {meta && meta.length > 0 && (
        <ul className="-mt-4 flex flex-wrap gap-x-8 gap-y-2 border-t border-border/60 pt-5 font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
          {meta.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
      )}
    </section>
  );
}
