'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { formatDistanceToNow } from 'date-fns';
import { ChevronLeft, ChevronRight, GitBranch, GitFork, Star, X } from 'lucide-react';
import type { Repository } from '@/types/github';
import { tattoo, type Masterpiece } from '@/lib/masterpieces';
import { setScrollLocked } from '@/lib/smooth-scroll';
import Arrow from '@/app/(visitors)/components/art/Arrow';

/**
 * Repositories as a phone photo library: an edge-to-edge grid of square
 * tiles (each repo wears a public-domain master painting as its cover), and
 * a full-screen viewer that zooms out of the tapped tile with the whole
 * story of the repo — full description, every topic, stats, cover credit.
 */

type Sort = 'recent' | 'popular' | 'az';
type Item = Repository & { art: Masterpiece };

const ago = (iso: string) => `${formatDistanceToNow(new Date(iso))} ago`;

export default function RepoGallery({ repos, username }: { repos: Repository[]; username: string }) {
  const reduce = useReducedMotion();
  const [sort, setSort] = useState<Sort>('recent');
  const [open, setOpen] = useState<number | null>(null);

  // the cover belongs to the repo, not to its position, so it survives sorting
  const items: Item[] = useMemo(() => repos.map((repo, i) => ({ ...repo, art: tattoo(i) })), [repos]);
  const sorted = useMemo(() => {
    const list = [...items];
    if (sort === 'popular') list.sort((a, b) => b.stars + b.forks - (a.stars + a.forks));
    else if (sort === 'az') list.sort((a, b) => a.name.localeCompare(b.name));
    else list.sort((a, b) => +new Date(b.updatedAt) - +new Date(a.updatedAt));
    return list;
  }, [items, sort]);

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (dir: number) => setOpen((i) => (i === null ? i : (i + dir + sorted.length) % sorted.length)),
    [sorted.length],
  );

  useEffect(() => {
    if (open === null) return;
    setScrollLocked(true);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      setScrollLocked(false);
      window.removeEventListener('keydown', onKey);
    };
  }, [open, close, step]);

  if (!repos.length) return null;
  const latest = sorted[0];
  const active = open === null ? null : sorted[open];

  return (
    <div className="flex h-full min-h-0 flex-col font-sans">
      {/* Library header */}
      <div className="mb-5 flex shrink-0 flex-wrap items-end justify-between gap-4 px-1">
        <div>
          <h3 className="text-[clamp(2rem,4vw,3.2rem)] font-bold leading-none tracking-[-0.03em] text-foreground">Library</h3>
          <p className="mt-2 text-sm text-foreground/60">
            {repos.length} repositories · last push {ago(latest.updatedAt)}
          </p>
        </div>
        {/* segmented control */}
        <div role="tablist" aria-label="Sort repositories" className="flex rounded-full bg-foreground/[0.08] p-1 text-[13px] font-semibold backdrop-blur">
          {(
            [
              ['recent', 'Recent'],
              ['popular', 'Popular'],
              ['az', 'A–Z'],
            ] as [Sort, string][]
          ).map(([key, label]) => (
            <button
              key={key}
              role="tab"
              aria-selected={sort === key}
              onClick={() => setSort(key)}
              className={`rounded-full px-4 py-1.5 transition-colors ${
                sort === key ? 'bg-foreground text-background shadow' : 'text-foreground/70 hover:text-foreground'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* the grid */}
      <motion.ul layout className="grid min-h-0 flex-1 auto-rows-[minmax(9rem,1fr)] grid-cols-2 gap-[3px] overflow-hidden rounded-[28px] bg-[#e9e2d2] sm:grid-cols-3 md:auto-rows-fr lg:grid-cols-5">
        {sorted.map((repo, i) => (
          <motion.li layout key={repo.id} className="relative aspect-square md:aspect-auto">
            <button
              type="button"
              onClick={() => setOpen(i)}
              aria-label={`Open ${repo.name}`}
              className="group absolute inset-0 block overflow-hidden text-left focus-visible:outline-hidden focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-[#98d8ff]"
              style={{ background: repo.art.tone }}
            >
              <motion.span layoutId={reduce ? undefined : `repo-art-${repo.id}`} className="absolute inset-x-0 top-0 bottom-[3.6rem] md:bottom-16">
                <Image
                  src={repo.art.src}
                  alt=""
                  fill
                  sizes="(min-width:1024px) 20vw, (min-width:640px) 33vw, 50vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                  style={{ objectPosition: repo.art.focus }}
                />
              </motion.span>
              {/* paper label, like a caption pencilled under a study */}
              <span className="absolute inset-x-0 bottom-0 flex h-[3.6rem] flex-col justify-center border-t border-[#3a2f20]/15 bg-[#f7f2e6] px-3 md:h-16 md:px-4">
                <span className="block truncate text-[14px] font-semibold leading-tight text-[#231d15] md:text-[15px]">{repo.name}</span>
                <span className="mt-1 flex items-center gap-3 text-[11px] font-medium text-[#6b5f4d]">
                  <span className="flex items-center gap-1">
                    <Star className="h-3 w-3" /> {repo.stars}
                  </span>
                  <span className="truncate">{ago(repo.updatedAt)}</span>
                </span>
              </span>
              {repo.topics.length > 0 && (
                <span className="absolute right-2.5 top-2.5 rounded-full bg-[#231d15]/70 px-2 py-0.5 text-[11px] font-semibold text-[#f7f2e6] backdrop-blur">
                  {repo.topics.length} {repo.topics.length === 1 ? 'tag' : 'tags'}
                </span>
              )}
            </button>
          </motion.li>
        ))}
      </motion.ul>

      <p className="mt-3 shrink-0 px-1 text-xs text-foreground/50">
        Covers are tattoo-flash renderings of public-domain master drawings. Tap a repository to read all of it.{' '}
        <a href={`https://github.com/${username}?tab=repositories`} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
          Every repo on GitHub <Arrow />
        </a>
      </p>

      {/* full-screen viewer — portalled to <body> so no transformed ancestor can trap position:fixed */}
      {typeof document !== 'undefined' && createPortal(
      <AnimatePresence>
        {active && open !== null && (
          <motion.div
            key="viewer"
            role="dialog"
            aria-modal="true"
            aria-label={`${active.name} details`}
            data-lenis-prevent
            className="fixed inset-0 z-[120] flex flex-col bg-black text-white"
            initial={{ backgroundColor: 'rgba(0,0,0,0)' }}
            animate={{ backgroundColor: 'rgba(0,0,0,1)' }}
            exit={{ backgroundColor: 'rgba(0,0,0,0)' }}
            transition={{ duration: 0.3 }}
          >
            {/* top bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center justify-between gap-4 px-4 pb-2 pt-4 md:px-6"
            >
              <button onClick={close} className="flex items-center gap-1 rounded-full px-2 py-1 text-[15px] font-medium text-[#0a84ff] hover:bg-white/10">
                <ChevronLeft className="h-5 w-5" /> Library
              </button>
              <div className="min-w-0 text-center">
                <p className="truncate text-[15px] font-semibold">{active.name}</p>
                <p className="text-xs text-white/55">
                  {open + 1} of {sorted.length} · updated {ago(active.updatedAt)}
                </p>
              </div>
              <button onClick={close} aria-label="Close" className="rounded-full p-2 hover:bg-white/10">
                <X className="h-5 w-5" />
              </button>
            </motion.div>

            <div className="grid min-h-0 flex-1 gap-6 overflow-y-auto px-4 pb-4 md:grid-cols-[1.35fr_1fr] md:overflow-hidden md:px-6">
              {/* the picture */}
              <div className="relative min-h-[42vh] md:min-h-0">
                <motion.div
                  layoutId={reduce ? undefined : `repo-art-${active.id}`}
                  className="absolute inset-0 overflow-hidden rounded-2xl"
                  style={{ background: '#efe8d8' }}
                >
                  <Image src={active.art.src} alt={`${active.art.title} by ${active.art.artist}`} fill sizes="60vw" className="object-contain p-4 mix-blend-multiply" priority />
                </motion.div>
                <button
                  onClick={() => step(-1)}
                  aria-label="Previous repository"
                  className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/45 p-2 backdrop-blur hover:bg-black/70"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  onClick={() => step(1)}
                  aria-label="Next repository"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/45 p-2 backdrop-blur hover:bg-black/70"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              {/* info sheet */}
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 24 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col rounded-2xl bg-[#1c1c1e] p-5 md:overflow-y-auto md:p-7"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/45">Repository</p>
                <h4 className="mt-1 break-words text-[clamp(1.6rem,2.6vw,2.4rem)] font-bold leading-tight tracking-[-0.02em]">{active.name}</h4>
                <p className="mt-4 text-[15px] leading-relaxed text-white/80">{active.description || 'No description yet: the code says the rest.'}</p>

                {active.topics.length > 0 && (
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {active.topics.map((topic) => (
                      <li key={topic} className="rounded-full bg-white/10 px-3 py-1 text-[13px] text-white/85">
                        {topic}
                      </li>
                    ))}
                  </ul>
                )}

                <dl className="mt-6 grid grid-cols-3 overflow-hidden rounded-xl bg-white/[0.06] text-center">
                  {[
                    [<Star key="s" className="mx-auto h-4 w-4" />, active.stars, 'stars'],
                    [<GitFork key="f" className="mx-auto h-4 w-4" />, active.forks, 'forks'],
                    [<GitBranch key="b" className="mx-auto h-4 w-4" />, active.defaultBranch, 'branch'],
                  ].map(([icon, value, label]) => (
                    <div key={label as string} className="border-white/10 px-2 py-3 [&:not(:first-child)]:border-l">
                      <dt className="sr-only">{label as string}</dt>
                      <dd className="text-white/60">{icon}</dd>
                      <dd className="mt-1 truncate text-[15px] font-semibold">{value as string}</dd>
                      <dd className="text-[11px] text-white/45">{label as string}</dd>
                    </div>
                  ))}
                </dl>

                <a
                  href={active.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center justify-center rounded-full bg-[#0a84ff] px-5 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-[#3d9cff]"
                >
                  Open on GitHub <Arrow />
                </a>

                <p className="mt-auto pt-6 text-xs leading-relaxed text-white/45">
                  Cover: after <i>{active.art.title}</i>, {active.art.artist}, {active.art.year}. {active.art.medium}. Original in the public domain.
                </p>
              </motion.div>
            </div>

            {/* thumbnail scrubber */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="flex justify-center gap-1 overflow-x-auto px-4 pb-5 pt-2"
            >
              {sorted.map((repo, i) => (
                <button
                  key={repo.id}
                  onClick={() => setOpen(i)}
                  aria-label={repo.name}
                  aria-current={i === open}
                  className={`relative h-12 shrink-0 overflow-hidden rounded-md transition-all duration-300 ${
                    i === open ? 'w-16 ring-2 ring-white' : 'w-8 opacity-60 hover:opacity-100'
                  }`}
                >
                  <Image src={repo.art.src} alt="" fill sizes="64px" className="object-cover" style={{ objectPosition: repo.art.focus }} />
                </button>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>,
      document.body,
      )}
    </div>
  );
}
