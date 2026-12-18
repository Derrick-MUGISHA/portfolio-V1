'use client';

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Arrow from '@/app/(visitors)/components/art/Arrow';

/**
 * "In the open" as a scroll story: the section pins, a single bright green
 * square walks through the last year day by day and every day behind it
 * settles into its real contribution level. Every number shown is computed
 * from the live contribution data — nothing is hard-coded.
 */

type Day = { date: string; count: number; level: number };

const DARK = ['#161b22', '#0e4429', '#006d32', '#26a641', '#39d353'];
const LIGHT = ['#ebedf0', '#9be9a8', '#40c463', '#30a14e', '#216e39'];
const PEN = '#5dffb3';
const FILL_SHARE = 0.86; // the last 14% of the fill holds the finished year
/** Scroll distance (in screens) the wall stays put while the year fills. The
 *  wrapper is FILL_SCREENS + 2 screens tall: 1 for the wall itself and 1 for
 *  the next panel to slide over it (it uses a -100svh top margin). */
const FILL_SCREENS = 3.2;

const fmt = (n: number) => n.toLocaleString('en-US');
const fmtDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

function useContributions(username: string) {
  const [days, setDays] = useState<Day[] | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    fetch(`https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`, {
      signal: controller.signal,
    })
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((json: { contributions: Day[] }) => {
        const list = (json.contributions ?? []).filter((d) => d.date <= new Date().toISOString().slice(0, 10));
        if (list.length) setDays(list);
        else setFailed(true);
      })
      .catch((error) => {
        if (error?.name !== 'AbortError') setFailed(true);
      });
    return () => controller.abort();
  }, [username]);
  return { days, failed };
}

function analyse(days: Day[]) {
  const cumulative: number[] = [];
  const activeSoFar: number[] = [];
  let total = 0;
  let active = 0;
  days.forEach((d) => {
    total += d.count;
    if (d.count > 0) active += 1;
    cumulative.push(total);
    activeSoFar.push(active);
  });

  let best = 0;
  days.forEach((d, i) => {
    if (d.count > days[best].count) best = i;
  });

  let streakStart = 0;
  let streakLen = 0;
  let runStart = 0;
  days.forEach((d, i) => {
    if (d.count === 0) {
      runStart = i + 1;
      return;
    }
    const len = i - runStart + 1;
    if (len > streakLen) {
      streakLen = len;
      streakStart = runStart;
    }
  });

  // busiest month by total
  const months = new Map<string, number>();
  days.forEach((d) => months.set(d.date.slice(0, 7), (months.get(d.date.slice(0, 7)) ?? 0) + d.count));
  const [busiestMonth, busiestTotal] = [...months.entries()].sort((a, b) => b[1] - a[1])[0];

  return { cumulative, activeSoFar, total, active, best, streakStart, streakLen, busiestMonth, busiestTotal };
}

type Step = { at: number; kicker: string; title: React.ReactNode; body: string; focus?: 'streak' | 'best' };

export default function ContributionStory({ username, onFailed }: { username: string; onFailed?: () => void }) {
  const { days, failed } = useContributions(username);
  const root = useRef<HTMLDivElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const dateLabel = useRef<HTMLSpanElement>(null);
  const activeLabel = useRef<HTMLSpanElement>(null);
  const wash = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (failed) onFailed?.();
  }, [failed, onFailed]);

  const stats = useMemo(() => (days ? analyse(days) : null), [days]);

  const steps: Step[] = useMemo(() => {
    if (!days || !stats) return [];
    const monthName = new Date(`${stats.busiestMonth}-01T00:00:00`).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    const list: Step[] = [
      {
        at: 0,
        kicker: '01 · how to read it',
        title: <>One square is one day.</>,
        body: 'This is my last year on GitHub, drawn as it happened. Keep scrolling and every day fills in with how much I actually shipped.',
      },
      {
        at: Math.floor(days.length * 0.18),
        kicker: '02 · the habit',
        title: <>Most squares don&apos;t stay empty.</>,
        body: 'Commits, pull requests, reviews and issues all count. The darker the green, the busier the day.',
      },
      {
        at: stats.streakStart,
        kicker: '03 · the streak',
        title: (
          <>
            <span className="text-[#5dffb3]">{stats.streakLen} days</span> without missing one.
          </>
        ),
        body: `From ${fmtDate(days[stats.streakStart].date)} to ${fmtDate(days[stats.streakStart + stats.streakLen - 1].date)}: something shipped every single day.`,
        focus: 'streak',
      },
      {
        at: stats.best,
        kicker: '04 · the loudest day',
        title: (
          <>
            <span className="text-[#5dffb3]">{fmt(days[stats.best].count)}</span> contributions in one day.
          </>
        ),
        body: `${fmtDate(days[stats.best].date)}. ${monthName} was the busiest month overall, with ${fmt(stats.busiestTotal)}.`,
        focus: 'best',
      },
      {
        at: days.length - 1,
        kicker: '05 · the year',
        title: (
          <>
            <span className="text-[#5dffb3]">{fmt(stats.total)}</span> contributions, all in the open.
          </>
        ),
        body: `${stats.active} of ${days.length} days had work in them. The code is public. Have a look around.`,
      },
    ];
    return list.sort((a, b) => a.at - b.at);
  }, [days, stats]);

  // Full-screen wall: weeks are columns, and the year is split into stacked
  // bands of 7 rows so the cells stay close to square at any aspect ratio.
  const [bands, setBands] = useState(2);
  useEffect(() => {
    const pick = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      let best = 1;
      let score = Infinity;
      for (let n = 1; n <= 8; n += 1) {
        const ratio = w / Math.ceil(53 / n) / (h / (7 * n));
        const off = Math.abs(Math.log(ratio));
        if (off < score) {
          score = off;
          best = n;
        }
      }
      setBands(best);
    };
    pick();
    window.addEventListener('resize', pick);
    return () => window.removeEventListener('resize', pick);
  }, []);

  const layout = useMemo(() => {
    if (!days) return { cols: 27, rows: 14, cells: [] as (Day & { i: number; col: number; row: number; month?: string })[] };
    const lead = new Date(`${days[0].date}T00:00:00`).getDay();
    const weeks = Math.ceil((days.length + lead) / 7);
    const cols = Math.ceil(weeks / bands);
    const cells = days.map((d, i) => {
      const week = Math.floor((i + lead) / 7);
      const dow = (i + lead) % 7;
      const date = new Date(`${d.date}T00:00:00`);
      return {
        ...d,
        i,
        col: (week % cols) + 1,
        row: Math.floor(week / cols) * 7 + dow + 1,
        month: date.getDate() === 1 ? date.toLocaleDateString('en-US', { month: 'short' }) : undefined,
      };
    });
    return { cols, rows: bands * 7, cells };
  }, [days, bands]);

  useLayoutEffect(() => {
    const section = root.current;
    const board = grid.current;
    if (!section || !board || !days || !stats || !steps.length) return;
    gsap.registerPlugin(ScrollTrigger);

    const dayEls = Array.from(board.querySelectorAll<HTMLElement>('[data-day]'));
    const palette = () => (document.documentElement.classList.contains('dark') ? DARK : LIGHT);
    let shown = -1; // index of the last filled day
    let stepIndex = -1;

    const paint = (target: number) => {
      const colors = palette();
      // the old pen square gets its real colour back before the pen moves on
      if (shown >= 0 && shown <= target && dayEls[shown]) {
        dayEls[shown].style.background = colors[days[shown].level];
        dayEls[shown].style.borderColor = 'transparent';
        dayEls[shown].style.boxShadow = '';
      }
      if (target > shown) {
        for (let i = shown + 1; i <= target; i += 1) {
          const el = dayEls[i];
          el.style.background = colors[days[i].level];
          el.style.borderColor = 'transparent';
          el.style.boxShadow = '';
        }
      } else if (target < shown) {
        for (let i = shown; i > target; i -= 1) {
          const el = dayEls[i];
          el.style.background = '';
          el.style.borderColor = '';
          el.style.boxShadow = '';
        }
      }
      shown = target;
      // the pen: one bright square at the front
      if (target >= 0 && target < days.length - 1) {
        dayEls[target].style.background = PEN;
        dayEls[target].style.boxShadow = `0 0 0 2px ${PEN}55, 0 0 18px 2px ${PEN}aa`;
      } else if (target === days.length - 1) {
        dayEls[target].style.background = colors[days[target].level];
      }

      const safe = Math.max(0, target);
      // the screen turns green as the year fills
      if (wash.current) wash.current.style.opacity = String(Math.max(0, (target + 1) / days.length));
      if (counter.current) counter.current.textContent = fmt(target < 0 ? 0 : stats.cumulative[safe]);
      if (dateLabel.current) dateLabel.current.textContent = fmtDate(days[safe].date);
      if (activeLabel.current) activeLabel.current.textContent = `${target < 0 ? 0 : stats.activeSoFar[safe]} active days`;

      let next = 0;
      steps.forEach((s, i) => {
        if (target >= s.at) next = i;
      });
      if (next !== stepIndex) {
        stepIndex = next;
        setStep(next);
      }
    };

    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      // Measure the sticky stage in svh so mobile browser chrome cannot
      // change the scroll distance independently of the calendar.
      const stage = section.querySelector<HTMLElement>('[data-stage]');
      if (!stage) return;
      const fillDistance = () => stage.offsetHeight * FILL_SCREENS;
      const sync = (self: ScrollTrigger) => {
        const p = Math.min(1, self.progress / FILL_SHARE);
        paint(Math.round(p * days.length) - 1);
      };
      const trigger = ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: () => `+=${fillDistance()}`,
        onUpdate: sync,
        onRefresh: sync,
      });
      sync(trigger);
      const sink = gsap.to(stage, {
        scale: 0.92,
        opacity: 0.35,
        ease: 'none',
        force3D: true,
        scrollTrigger: {
          trigger: section,
          start: () => `top+=${fillDistance()} top`,
          end: () => `+=${stage.offsetHeight}`,
          scrub: true,
        },
      });
      return () => {
        paint(-1);
        trigger.kill();
        sink.scrollTrigger?.kill();
        sink.kill();
        gsap.set(stage, { clearProps: 'transform,opacity' });
      };
    });
    media.add('(prefers-reduced-motion: reduce)', () => {
      paint(days.length - 1);
      return () => paint(-1);
    });

    return () => media.revert();
  }, [days, stats, steps, layout]);

  if (failed) return null;

  const current = steps[step];
  const focus = current?.focus;

  return (
    <div ref={root} className="relative motion-safe:h-[520svh]">
    <div data-stage className="sticky top-0 h-[100svh] w-full origin-top overflow-hidden">
      {/* the year — the whole screen */}
      <div
        ref={grid}
        data-focus={focus ?? ''}
        role="img"
        aria-label={stats ? `${fmt(stats.total)} contributions in the last year` : 'Contribution calendar'}
        className="group/grid absolute inset-0 grid gap-[3px] p-[3px] md:gap-1 md:p-1"
        style={{
          gridTemplateColumns: `repeat(${layout.cols}, minmax(0, 1fr))`,
          gridTemplateRows: `repeat(${layout.rows}, minmax(0, 1fr))`,
        }}
      >
        {layout.cells.map((cell) => (
          <span
            key={cell.date}
            data-day
            data-streak={stats && cell.i >= stats.streakStart && cell.i < stats.streakStart + stats.streakLen ? '' : undefined}
            data-best={stats && cell.i === stats.best ? '' : undefined}
            title={`${cell.count} contributions · ${fmtDate(cell.date)}`}
            style={{ gridColumn: cell.col, gridRow: cell.row }}
            className="relative rounded-[4px] border border-foreground/[0.07] transition-opacity duration-500 md:rounded-md
              group-data-[focus=streak]/grid:opacity-20 data-[streak]:group-data-[focus=streak]/grid:opacity-100
              group-data-[focus=best]/grid:opacity-25 data-[best]:group-data-[focus=best]/grid:opacity-100
              data-[best]:group-data-[focus=best]/grid:outline data-[best]:group-data-[focus=best]/grid:outline-2 data-[best]:group-data-[focus=best]/grid:-outline-offset-2 data-[best]:group-data-[focus=best]/grid:outline-white"
          >
            {cell.month && (
              <span className="pointer-events-none absolute left-1.5 top-1 font-mono text-[10px] uppercase tracking-wider text-foreground/45 md:text-[11px]">
                {cell.month}
              </span>
            )}
            {stats && cell.i === stats.best && (
              <span className="pointer-events-none absolute inset-0 grid place-items-center font-display text-[clamp(.7rem,1.3vw,1.3rem)] text-[#04210f] opacity-0 transition-opacity duration-500 group-data-[focus=best]/grid:opacity-100">
                {fmt(cell.count)}
              </span>
            )}
          </span>
        ))}
      </div>

      {/* green wash: grows with the fill */}
      <div
        ref={wash}
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 mix-blend-screen"
        style={{ background: 'radial-gradient(120% 90% at 50% 40%, rgba(57,211,83,.30), rgba(57,211,83,.12) 60%, rgba(14,68,41,.25))' }}
      />

      {/* story + counter, docked at the bottom */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/95 via-background/75 to-transparent pb-20 pt-16 md:pb-24 md:pt-28">
        <div className="pointer-events-auto mx-auto grid max-w-[1600px] items-end gap-3 px-5 md:gap-6 md:grid-cols-12 md:px-[4vw]">
          <div className="relative md:min-h-[9.5rem] md:col-span-7">
            {steps.map((s, i) => (
              <div
                key={s.kicker}
                aria-hidden={i !== step}
                className={`transition-all duration-500 ease-studio ${
                  i === step ? 'relative translate-y-0 opacity-100' : 'pointer-events-none absolute inset-x-0 bottom-0 translate-y-6 opacity-0'
                }`}
              >
                <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#5dffb3]">{s.kicker}</p>
                <h3 className="mt-3 font-art text-[clamp(1.6rem,3vw,2.9rem)] font-extrabold leading-[1.05] tracking-[-0.02em] text-foreground">
                  {s.title}
                </h3>
                <p className="mt-3 max-w-xl font-art text-base font-medium leading-relaxed text-foreground/75 md:text-lg">{s.body}</p>
              </div>
            ))}
            {!days && <p className="font-mono text-sm text-foreground/60">$ git log --since=&quot;1 year ago&quot; …</p>}
          </div>

          <div className="md:col-span-5 md:text-right">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-foreground/60">contributions so far</p>
            <span
              ref={counter}
              className="mt-2 block font-display text-[clamp(3rem,6.5vw,6.5rem)] leading-[1.3] text-[#5dffb3] [font-variant-numeric:tabular-nums]"
            >
              {stats ? fmt(stats.total) : '…'}
            </span>
            <p className="mt-2 flex flex-wrap items-center gap-x-2 font-mono text-xs md:mt-5 md:text-sm text-foreground/70 md:justify-end">
              <span ref={dateLabel}>{days ? fmtDate(days[days.length - 1].date) : ''}</span>
              <span className="text-foreground/30">/</span>
              <span ref={activeLabel}>{stats ? `${stats.active} active days` : ''}</span>
              <span className="text-foreground/30">/</span>
              <a
                href={`https://github.com/${username}`}
                target="_blank"
                rel="noopener noreferrer"
                className="art-link text-foreground"
              >
                github <Arrow />
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
    </div>
  );
}
