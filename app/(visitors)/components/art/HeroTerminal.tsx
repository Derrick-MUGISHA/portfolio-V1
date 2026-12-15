'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { gsap } from 'gsap';
import { Flip } from 'gsap/Flip';

export type BuildStep = 'wall' | 'nav' | 'name' | 'stickers' | 'cta';

type Line = { kind: 'cmd' | 'out' | 'ok' | 'err'; text: string; step?: BuildStep };

const SCRIPT: Line[] = [
  { kind: 'cmd', text: 'whoami' },
  { kind: 'out', text: 'derrick mugisha · full stack developer & ui/ux designer' },
  { kind: 'cmd', text: 'npm run build:portfolio' },
  { kind: 'ok', text: 'compiled wallpaper.glsl', step: 'wall' },
  { kind: 'ok', text: 'rendered <Navigation />', step: 'nav' },
  { kind: 'ok', text: 'rendered <Hero name="Derrick Mugisha" />', step: 'name' },
  { kind: 'ok', text: 'mounted stickers ×3', step: 'stickers' },
  { kind: 'ok', text: 'linked cta → /contact', step: 'cta' },
  { kind: 'out', text: 'ready · live from Kigali, Rwanda' },
];

const ROUTES: Record<string, string> = {
  work: '/work',
  about: '/about',
  services: '/services',
  blog: '/blog',
  contact: '/contact',
  home: '/',
};
const CHIPS = ['work', 'about', 'services', 'contact', 'help'];
/**
 * Set once the build has played. It lives in memory, so moving around the site
 * skips the intro, while a refresh (a new page load) plays it again.
 */
export const introState = { seen: false };

const wait = (ms: number, signal: AbortSignal) =>
  new Promise<void>((resolve, reject) => {
    const t = window.setTimeout(resolve, ms);
    signal.addEventListener('abort', () => { window.clearTimeout(t); reject(new DOMException('skip', 'AbortError')); }, { once: true });
  });

/**
 * The hero starts as a terminal running a "build": each completed line calls
 * `onStep` so the hero assembles itself. Any key / wheel / tap skips ahead.
 * When done the window docks into the hero and stays as a working command
 * line for navigation (work, about, services, contact, help, clear).
 */
export default function HeroTerminal({ onStep, onDone }: { onStep: (step: BuildStep) => void; onDone: () => void }) {
  const router = useRouter();
  const box = useRef<HTMLDivElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const flipState = useRef<Flip.FlipState | null>(null);
  const [lines, setLines] = useState<Line[]>([]);
  const [typing, setTyping] = useState('');
  const [docked, setDocked] = useState(false);
  const [input, setInput] = useState('');
  const fired = useRef(new Set<BuildStep>());
  const callbacks = useRef({ onStep, onDone });
  callbacks.current = { onStep, onDone };

  const fire = useCallback((step?: BuildStep) => {
    if (!step || fired.current.has(step)) return;
    fired.current.add(step);
    callbacks.current.onStep(step);
  }, []);

  const instant = useRef(false);
  const dock = useCallback(() => {
    // a repeat visit lands already docked, so there is no move to animate
    if (box.current && !instant.current) flipState.current = Flip.getState(box.current);
    setDocked(true);
    callbacks.current.onDone();
  }, []);

  // Play the build script.
  useEffect(() => {
    gsap.registerPlugin(Flip);
    const controller = new AbortController();
    const { signal } = controller;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const seen = introState.seen;
    // the build plays once per visit; coming back to the home page shows the finished hero
    instant.current = seen || reduce;

    const finishNow = () => {
      setTyping('');
      setLines(SCRIPT);
      SCRIPT.forEach((line) => fire(line.step));
    };

    async function run() {
      if (instant.current) throw new DOMException('skip', 'AbortError');
      await wait(250, signal);
      for (const line of SCRIPT) {
        if (line.kind === 'cmd') {
          for (let i = 1; i <= line.text.length; i++) {
            setTyping(line.text.slice(0, i));
            await wait(18 + Math.random() * 22, signal);
          }
          await wait(120, signal);
          setTyping('');
        } else {
          await wait(line.kind === 'ok' ? 190 : 110, signal);
        }
        setLines((prev) => [...prev, line]);
        fire(line.step);
      }
      await wait(450, signal);
    }

    const skip = () => controller.abort();
    const keys = (e: KeyboardEvent) => { if (!['Shift', 'Control', 'Alt', 'Meta', 'Tab'].includes(e.key)) skip(); };
    window.addEventListener('wheel', skip, { passive: true, once: true });
    window.addEventListener('touchstart', skip, { passive: true, once: true });
    window.addEventListener('keydown', keys);

    run()
      .catch(() => {
        if (signal.reason !== 'unmount') finishNow();
      })
      .finally(() => {
        window.removeEventListener('wheel', skip);
        window.removeEventListener('touchstart', skip);
        window.removeEventListener('keydown', keys);
        if (signal.reason === 'unmount') return;
        introState.seen = true;
        dock();
      });

    return () => controller.abort('unmount');
  }, [dock, fire]);

  // Animate the move from the centre to the docked corner.
  useLayoutEffect(() => {
    if (!docked || !flipState.current || !box.current) return;
    const toBottom = () => log.current?.scrollTo({ top: log.current.scrollHeight });
    const from = flipState.current;
    flipState.current = null;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      toBottom();
      return;
    }
    Flip.from(from, { duration: 0.9, ease: 'expo.inOut', scale: true, onComplete: toBottom });
  }, [docked]);

  useEffect(() => {
    const el = log.current;
    if (!el) return;
    // after docking the log shrinks: wait a frame so the new height is laid out
    const id = requestAnimationFrame(() => el.scrollTo({ top: el.scrollHeight }));
    return () => cancelAnimationFrame(id);
  }, [lines, typing, docked]);

  const run = (raw: string) => {
    const cmd = raw.trim().toLowerCase().replace(/^cd\s+/, '').replace(/^\//, '');
    if (!cmd) return;
    const echo: Line = { kind: 'cmd', text: raw.trim() };
    if (cmd === 'clear') { setLines([]); return; }
    if (cmd === 'help' || cmd === 'ls') {
      setLines((p) => [...p, echo, { kind: 'out', text: 'pages: work · about · services · blog · contact · also: clear' }]);
      return;
    }
    const route = ROUTES[cmd];
    if (route) {
      setLines((p) => [...p, echo, { kind: 'ok', text: `opening ${route}` }]);
      window.setTimeout(() => router.push(route), 280);
      return;
    }
    setLines((p) => [...p, echo, { kind: 'err', text: `command not found: ${cmd}. Try "help"` }]);
  };

  return (
    <div
      ref={box}
      data-terminal
      data-docked={docked ? '' : undefined}
      className={`terminal ${docked ? 'terminal--docked' : 'terminal--intro'}`}
    >
      <div className="terminal__bar">
        <span className="terminal__dots" aria-hidden><i /><i /><i /></span>
        <span>derrick@portfolio · zsh</span>
        {!docked && <span className="terminal__skip">press any key to skip</span>}
      </div>

      <div ref={log} className="terminal__log" data-lenis-prevent role="log" aria-live="polite" aria-label="Terminal output">
        {lines.map((line, i) => (
          <p key={i} className={`terminal__line terminal__line--${line.kind}`}>
            {line.kind === 'cmd' && <span className="terminal__prompt">~ $ </span>}
            {line.kind === 'ok' && <span className="terminal__tick">✓ </span>}
            {line.text}
          </p>
        ))}
        {!docked && (
          <p className="terminal__line terminal__line--cmd">
            <span className="terminal__prompt">~ $ </span>
            {typing}
            <span className="terminal__caret" aria-hidden>▌</span>
          </p>
        )}
      </div>

      {docked && (
        <>
          <form
            className="terminal__input"
            onSubmit={(e) => {
              e.preventDefault();
              run(input);
              setInput('');
            }}
          >
            <label htmlFor="hero-terminal-input" className="terminal__prompt">~ $</label>
            <input
              id="hero-terminal-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              autoComplete="off"
              spellCheck={false}
              placeholder="type help, work, contact…"
              aria-label="Terminal: type a page name (work, about, services, blog, contact) and press Enter"
            />
          </form>
          <div className="terminal__chips">
            {CHIPS.map((chip) => (
              <button key={chip} type="button" onClick={() => run(chip)}>{chip}</button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
