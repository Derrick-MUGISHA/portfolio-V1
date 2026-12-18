import type Lenis from 'lenis';

/** Shared handle to the page's Lenis instance (null when reduced motion is on). */
export const smoothScroll: { lenis: Lenis | null } = { lenis: null };

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

// Only intercept a repeat Home navigation. Next handles the route change
// from other pages, with any remaining scroll momentum cancelled.
export function navigateHome(event: { preventDefault(): void }) {
  const samePage = window.location.pathname === '/';
  if (samePage) {
    event.preventDefault();
    if (window.location.hash) {
      window.history.replaceState(window.history.state, '', window.location.pathname + window.location.search);
    }
  }

  const immediate = !samePage || prefersReducedMotion();
  if (smoothScroll.lenis) {
    smoothScroll.lenis.scrollTo(0, { immediate, duration: 1.1, force: true });
  } else {
    window.scrollTo({ top: 0, behavior: immediate ? 'instant' : 'smooth' });
  }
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
