'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { smoothScroll } from '@/lib/smooth-scroll';

/**
 * Inertial page scrolling (Lenis) driven by GSAP's ticker so every
 * ScrollTrigger parallax stays in sync. Disabled for reduced motion and
 * inside the admin area.
 */
export default function SmoothScroll() {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith('/admin') ?? false;

  useEffect(() => {
    if (isAdmin) return;
    gsap.registerPlugin(ScrollTrigger);

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let lenis: Lenis | null = null;
    // Expose scroll speed to CSS each frame: --scroll-skew (deg, decays to 0
    // at rest) and --scroll-rot (accumulated deg, for spinning badges).
    const root = document.documentElement.style;
    let rotation = 0;
    let lastSkew = '';
    const tick = (time: number) => {
      if (!lenis) return;
      lenis.raf(time * 1000);
      const v = Math.max(-40, Math.min(40, lenis.velocity || 0));
      const skew = (v * -0.12).toFixed(2);
      if (skew !== lastSkew) {
        lastSkew = skew;
        root.setProperty('--scroll-skew', skew);
      }
      if (v !== 0) {
        rotation += v * 0.5;
        root.setProperty('--scroll-rot', rotation.toFixed(1));
      }
    };

    function start() {
      if (lenis || motion.matches) return;
      lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 0.9, anchors: true });
      lenis.on('scroll', ScrollTrigger.update);

      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      smoothScroll.lenis = lenis;
    }
    function stop() {
      gsap.ticker.remove(tick);
      lenis?.destroy();
      lenis = null;
      document.documentElement.style.removeProperty('--scroll-skew');
      smoothScroll.lenis = null;
    }
    function onMotionChange() {
      if (motion.matches) stop();
      else start();
    }

    start();
    motion.addEventListener('change', onMotionChange);

    // Lazily loaded sections change the page height after first paint:
    // re-measure every ScrollTrigger when the document grows or shrinks.
    let frame = 0;
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    });
    observer.observe(document.body);

    return () => {
      motion.removeEventListener('change', onMotionChange);
      observer.disconnect();
      cancelAnimationFrame(frame);
      stop();
    };
  }, [isAdmin]);

  return null;
}
