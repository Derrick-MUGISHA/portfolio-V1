'use client';

import { createTimeline } from 'animejs';
import { useCallback, useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import LineMosaic from '@/app/(visitors)/components/art/LineMosaic';
import Rule from '@/app/(visitors)/components/art/Rule';

// Each command types out, then prints its result, like the hero's intro terminal.
const STEPS = [
  { cmd: 'whoami', out: 'derrick mugisha · full stack developer & ui/ux designer' },
  { cmd: 'cd ~/portfolio', out: '' },
  { cmd: 'ls projects/', out: '12 projects · 10 repositories · 5 certificates' },
  { cmd: 'git status --short', out: 'nothing to commit, working tree clean' },
  { cmd: 'npm run open', out: 'ready · live from Kigali, Rwanda' },
];

/**
 * The loading screen: the same structure as the home intro. The tiny white-line
 * masterpieces cover the screen, the terminal types in the middle and the wavy
 * progress bar counts to 100.
 */
export function TerminalLoader({ onFinish }: { onFinish?: () => void }) {
  const screen = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setProgress(100);
      onFinish?.();
      return;
    }

    const counter = { value: 0 };
    const timeline = createTimeline({ autoplay: false, onComplete: () => onFinish?.() });
    timeline.add(counter, {
      value: 100,
      duration: 3200,
      ease: 'linear',
      onUpdate: () => setProgress(Math.floor(counter.value)),
      onComplete: () => setLeaving(true),
    });
    if (onFinish && screen.current) {
      timeline.add(screen.current, { opacity: 0, duration: 450 }, '+=500');
    }
    timeline.play();
    return () => {
      timeline.revert();
    };
  }, [onFinish]);

  const position = (progress * STEPS.length) / 100;
  const active = Math.min(Math.floor(position), STEPS.length - 1);
  const done = progress >= 100;

  return (
    <div ref={screen} className="fixed inset-0 z-[9999] overflow-hidden bg-[#0b0b0d]">
      <span role="status" className="sr-only">Loading Derrick’s portfolio</span>
      <LineMosaic leaving={leaving && !!onFinish} />

      <div aria-hidden className="terminal terminal--intro">
        <div className="terminal__bar">
          <span className="terminal__dots"><i /><i /><i /></span>
          <span>derrick@portfolio · zsh</span>
          <span className="terminal__skip">loading</span>
        </div>

        <div className="terminal__log">
          {STEPS.slice(0, active + 1).map((step, i) => {
            const typed = i < active || done ? step.cmd : step.cmd.slice(0, Math.ceil(step.cmd.length * (position - i) * 1.6));
            const finished = i < active || done;
            return (
              <div key={step.cmd}>
                <p className="terminal__line terminal__line--cmd">
                  <span className="terminal__prompt">~ $ </span>
                  {typed}
                  {i === active && !done && <span className="terminal__caret">▌</span>}
                </p>
                {finished && step.out && (
                  <p className="terminal__line terminal__line--ok">
                    <span className="terminal__tick">✓ </span>
                    {step.out}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <div className="flex items-center gap-4 border-t border-white/10 px-[1.1em] py-[0.9em]">
          <Rule color="#98d8ff" progress={progress / 100} />
          <span className="w-[3.5ch] text-right text-[0.85em] tabular-nums text-white/70">{progress}%</span>
        </div>
      </div>
    </div>
  );
}

export default function LoadingScreen() {
  const [visible, setVisible] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    // The home hero plays its own terminal build, so skip the full-screen intro there.
    if (pathname === '/') return;
    try {
      setVisible(!localStorage.getItem('hasVisitedPortfolio'));
    } catch {
      setVisible(true);
    }
  }, [pathname]);

  const finish = useCallback(() => {
    setVisible(false);
    try {
      localStorage.setItem('hasVisitedPortfolio', 'true');
    } catch {
      // The intro still finishes when browser storage is unavailable.
    }
  }, []);

  return visible ? <TerminalLoader onFinish={finish} /> : null;
}
