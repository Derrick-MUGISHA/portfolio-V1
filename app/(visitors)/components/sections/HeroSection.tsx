'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Link from 'next/link';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import SpinBadge from '@/app/(visitors)/components/art/SpinBadge';
import HeroTerminal, { introState, type BuildStep } from '@/app/(visitors)/components/art/HeroTerminal';
import styles from './hero.module.css';
import LineMosaic from '@/app/(visitors)/components/art/LineMosaic';

/** Deterministic pseudo-random in [-1, 1] so animations are stable between runs. */
const rand = (i: number, k: number) => {
  const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453;
  return (x - Math.floor(x)) * 2 - 1;
};

function Letters({ text, className = '' }: { text: string; className?: string }) {
  return (
    <span aria-hidden className={`${styles.line} ${className}`}>
      {Array.from(text).map((char, i) => (
        // outer span: scroll explosion · inner span: build-in (separate elements so tweens never fight)
        <span key={i} data-char className={styles.char} style={{ '--i': i } as React.CSSProperties}>
          <span data-char-in className={styles.charIn}>{char}</span>
        </span>
      ))}
    </span>
  );
}

// onScrollDown is kept for the caller; the hero no longer shows a scroll button.
export default function HeroSection(_props: { onScrollDown?: () => void }) {
  const hero = useRef<HTMLElement>(null);
  const [intro, setIntro] = useState<'pending' | 'running'>('pending');
  const [built, setBuilt] = useState(false);
  const [wall, setWall] = useState(false);
  // the tiles leave the page once they have cleared (and never come on a repeat visit)
  const [mosaic, setMosaic] = useState(true);

  // Hide every build target before first paint; the terminal reveals them.
  useLayoutEffect(() => {
    const section = hero.current;
    if (!section) return;
    const q = (sel: string) => section.querySelectorAll(sel);
    gsap.set(q('[data-build]'), { autoAlpha: 0 });
    gsap.set(q('[data-build="nav"]'), { y: -18 });
    gsap.set(q('[data-build="cta"]'), { y: 24 });
    gsap.set(q('[data-char-in]'), { yPercent: 120, rotate: (i: number) => rand(i, 9) * 25 });
    gsap.set(q('[data-sticker-in]'), { scale: 0, rotate: (i: number) => rand(i, 4) * 40 });
    if (introState.seen) setMosaic(false);
    setIntro('running');
  }, []);

  const reveal = useCallback((step: BuildStep) => {
    const section = hero.current;
    if (!section) return;
    const d = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 1;
    const q = (sel: string) => section.querySelectorAll(sel);
    switch (step) {
      case 'wall':
        section.dataset.wall = 'on';
        setWall(true);
        window.setTimeout(() => setMosaic(false), 1400);
        break;
      case 'nav':
        gsap.to(q('[data-build="nav"]'), { autoAlpha: 1, y: 0, duration: 0.8 * d, ease: 'expo.out', stagger: 0.08 });
        break;
      case 'name':
        gsap.to(q('[data-build="name"]'), { autoAlpha: 1, duration: 0.2 * d });
        gsap.to(q('[data-char-in]'), { yPercent: 0, rotate: 0, duration: 1.1 * d, ease: 'expo.out', stagger: 0.035 * d });
        break;
      case 'stickers':
        gsap.to(q('[data-build="stickers"]'), { autoAlpha: 1, duration: 0.1 * d });
        gsap.to(q('[data-sticker-in]'), { scale: 1, rotate: 0, duration: 0.8 * d, ease: 'back.out(2)', stagger: 0.12 * d });
        break;
      case 'cta':
        gsap.to(q('[data-build="cta"]'), { autoAlpha: 1, y: 0, duration: 0.8 * d, ease: 'expo.out', stagger: 0.1 * d });
        break;
    }
  }, []);

  // Pinned scroll exit, created once the build is done: letters explode,
  // stickers fly, the WebGL wall twists into a tunnel (reads --exit).
  useEffect(() => {
    const section = hero.current;
    if (!section || !built) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add('(prefers-reduced-motion: no-preference)', () => {
      const chars = gsap.utils.toArray<HTMLElement>(section.querySelectorAll('[data-char]'));
      const stickers = gsap.utils.toArray<HTMLElement>(section.querySelectorAll('[data-sticker]'));
      const exit = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=110%',
          pin: true,
          scrub: 0.6,
          refreshPriority: 1,
          onUpdate: (self) => {
            section.style.setProperty('--exit', self.progress.toFixed(4));
            section.toggleAttribute('data-exiting', self.progress > 0.01);
          },
          onLeaveBack: () => {
            section.style.setProperty('--exit', '0');
            section.removeAttribute('data-exiting');
          },
        },
      });
      exit.to(
        chars,
        {
          x: (i) => `${rand(i, 1) * 70}vw`,
          y: (i) => `${rand(i, 2) * 70 - 25}vh`,
          rotate: (i) => rand(i, 3) * 260,
          scale: (i) => 0.6 + Math.abs(rand(i, 5)) * 2.2,
          opacity: 0,
          stagger: { each: 0.012, from: 'center' },
        },
        0,
      );
      exit.to(stickers, { y: (i) => `${-60 - i * 25}vh`, rotate: (i) => rand(i, 7) * 90, opacity: 0 }, 0);
      exit.fromTo(section.querySelectorAll('[data-fade]'), { opacity: 1, y: 0 }, { opacity: 0, y: -40 }, 0);
      const terminal = section.querySelector('[data-terminal]');
      if (terminal) exit.fromTo(terminal, { opacity: 1 }, { opacity: 0 }, 0);

      // Triggers further down were measured without this pin: re-sort and re-measure.
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
      return () => {
        section.style.removeProperty('--exit');
        section.removeAttribute('data-exiting');
      };
    });

    return () => media.revert();
  }, [built]);

  return (
    <section ref={hero} data-gl-hero data-wall="off" data-intro={intro} className={styles.hero}>
      {/* scroll-out: Medusa, drawn in white lines, grows from the centre */}
      {mosaic && <LineMosaic leaving={wall} className={styles.mosaicLayer} />}
      <div aria-hidden className={styles.medusa}>
        <span className={styles.ink} />
        <span className={styles.pen} />
      </div>
      {/* the top bar lives in the layout (shared/site-header) so it stays on scroll; this keeps its room */}
      <div aria-hidden className={styles.header} />

      <nav aria-label="Services" className={styles.services} data-build="nav" data-fade>
        <span className={styles.servicesLabel}>(Services)</span>
        <Link href="/services#frontend-development" className="art-link">Web development</Link>
        <Link href="/services#ui-ux-design" className="art-link">UI/UX design</Link>
        <Link href="/services#backend-development" className="art-link">Backend engineering</Link>
      </nav>

      <HeroTerminal onStep={reveal} onDone={() => setBuilt(true)} />

      <div className={styles.intro}>
        <p className={styles.kicker} data-build="name" data-fade><span className={styles.kickerSmall}>(Portfolio {new Date().getFullYear()})</span> <b>Kigali, Rwanda</b></p>
        <h1 className={styles.name} data-build="name">
          <span className="sr-only">Derrick Mugisha, full stack developer and UI/UX designer</span>
          <Letters text="Derrick" />
          <Letters text="Mugisha" className={styles.signature} />
        </h1>
        <span aria-hidden data-sticker data-build="stickers" className={`${styles.stickerPos} ${styles.s1}`}><span data-sticker-in className={styles.sticker}>Full stack developer</span></span>
        <span aria-hidden data-sticker data-build="stickers" className={`${styles.stickerPos} ${styles.s2}`}><span data-sticker-in className={styles.sticker}>UI/UX designer</span></span>
        <span aria-hidden data-sticker data-build="stickers" className={`${styles.stickerPos} ${styles.s3}`}><span data-sticker-in className={styles.sticker}>✦ Kigali, RW</span></span>
        <p className={styles.statement} data-build="cta" data-fade>
          <span className={styles.stSmall}>I design &amp; engineer</span>{' '}
          <span className={styles.stBig}>digital products</span>{' '}
          <span className={styles.stMid}>
            <em>interfaces people enjoy</em> &amp; <em>systems that hold up.</em>
          </span>
        </p>
      </div>

      <div className={styles.badge} data-build="cta" data-fade>
        <SpinBadge href="/contact" label="Start a project" />
      </div>

      <footer className={styles.footer} data-ready={built} data-build="cta" aria-hidden="true">
        <span className={styles.prompt}>~/derrick $</span>
        <code className={styles.command}>
          <span>render</span>(<em>scene</em>, scroll)
        </code>
        <span className={styles.progress} />
        <span className={styles.percent} />
      </footer>
    </section>
  );
}
