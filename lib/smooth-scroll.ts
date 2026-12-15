import type Lenis from 'lenis';

/** Shared handle to the page's Lenis instance (null when reduced motion is on). */
export const smoothScroll: { lenis: Lenis | null } = { lenis: null };

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Scroll to an element or element id, using Lenis when it is running. */
export function scrollToTarget(target: HTMLElement | string, offset = 0) {
  const el = typeof target === 'string' ? document.getElementById(target) : target;
  if (!el) return;
  if (smoothScroll.lenis) {
    smoothScroll.lenis.scrollTo(el, { offset, duration: 1.2 });
    return;
  }
  const top = el.getBoundingClientRect().top + window.scrollY + offset;
  window.scrollTo({ top, behavior: prefersReducedMotion() ? 'instant' : 'smooth' });
}

/** Pause / resume smooth scrolling, e.g. while a full-screen menu is open. */
export function setScrollLocked(locked: boolean) {
  if (!smoothScroll.lenis) return;
  if (locked) smoothScroll.lenis.stop();
  else smoothScroll.lenis.start();
}
