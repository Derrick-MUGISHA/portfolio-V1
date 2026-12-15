'use client';

import { useEffect, type RefObject } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * Scroll-linked parallax for every descendant of `ref` carrying
 * `data-speed` (vertical, in yPercent) or `data-speed-x` (horizontal, in
 * xPercent). The value is the travel either side of rest while the container
 * crosses the viewport: `data-speed="12"` moves from +12% to -12%.
 * Negative values move the other way. No-op under reduced motion.
 * force3D keeps each layer on the GPU for the whole scroll (the default
 * 'auto' drops back to 2D between scrolls, which re-rasterises big type and
 * flickers).
 */
export function useParallax(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    gsap.registerPlugin(ScrollTrigger);

    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const scrollTrigger = {
        trigger: root,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      };
      root.querySelectorAll<HTMLElement>('[data-speed]').forEach((node) => {
        const speed = Number(node.dataset.speed) || 0;
        gsap.fromTo(node, { yPercent: speed }, { yPercent: -speed, ease: 'none', force3D: true, scrollTrigger });
      });
      root.querySelectorAll<HTMLElement>('[data-speed-x]').forEach((node) => {
        const speed = Number(node.dataset.speedX) || 0;
        gsap.fromTo(node, { xPercent: speed }, { xPercent: -speed, ease: 'none', force3D: true, scrollTrigger });
      });
    });

    return () => media.revert();
  }, [ref]);
}
