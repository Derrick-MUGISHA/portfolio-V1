'use client';

import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { formatDistanceToNow } from 'date-fns';
import { Star, GitFork, Calendar, Clock, GitBranch, ArrowUpRight } from 'lucide-react';
import { SiGithub as Github } from 'react-icons/si';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/app/(visitors)/components/ui/card';
import { Badge } from '@/app/(visitors)/components/ui/badge';
import type { GitHubData } from '@/types/github';
import { GitHubCalendar } from 'react-github-calendar';
import { useTheme } from 'next-themes';

interface GitHubActivityProps {
  data: GitHubData | null;
  /** Hide the calendar when the scroll story (ContributionStory) already shows the year. */
  showCalendar?: boolean;
  showRepos?: boolean;
}

// Monochrome card styling — black / dark gray / light gray only
const CARD_STYLE = {
  chip: 'bg-secondary/60 border-border/60 text-muted-foreground group-hover:text-foreground',
  badge: 'bg-secondary/50 border border-border/50 text-muted-foreground',
  card: 'hover:border-foreground/25 hover:shadow-black/20',
  bar: 'from-foreground/30',
};

export default function GitHubActivity({ data, showCalendar = true, showRepos = true }: GitHubActivityProps) {
  const { theme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const gridRef = useRef<HTMLDivElement>(null);
  const calRef = useRef<HTMLDivElement>(null);
  const [blockSize, setBlockSize] = useState(14);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Size calendar blocks so 53 weeks exactly fill the card width — no gap
  useEffect(() => {
    const el = calRef.current;
    if (!el) return;
    const compute = () => {
      const width = el.clientWidth;
      if (!width) return;
      // total = 53 * blockSize + 52 * blockMargin(4)
      const size = Math.floor((width - 52 * 4) / 53);
      setBlockSize(Math.max(10, Math.min(22, size)));
    };
    compute();
    const observer = new ResizeObserver(compute);
    observer.observe(el);
    return () => observer.disconnect();
  }, [mounted]);

  // GSAP — staggered scroll entrance + interactive 3D tilt on each card
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || !data) return;
    gsap.registerPlugin(ScrollTrigger);
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    const cards = Array.from(
      grid.querySelectorAll<HTMLElement>('[data-repo-card]'),
    );
    const cleanups: Array<() => void> = [];

    const ctx = gsap.context(() => {
      if (!reduceMotion) {
        gsap.fromTo(
          cards,
          { autoAlpha: 0, y: 36 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.7,
            ease: 'power3.out',
            stagger: 0.08,
            scrollTrigger: { trigger: grid, start: 'top 85%' },
          },
        );
      }

      cards.forEach((card) => {
        if (reduceMotion) return;
        const handleMove = (e: PointerEvent) => {
          const rect = card.getBoundingClientRect();
          const px = (e.clientX - rect.left) / rect.width - 0.5;
          const py = (e.clientY - rect.top) / rect.height - 0.5;
          gsap.to(card, {
            rotateY: px * 8,
            rotateX: -py * 8,
            transformPerspective: 900,
            scale: 1.02,
            duration: 0.4,
            ease: 'power2.out',
          });
        };
        const handleLeave = () => {
          gsap.to(card, {
            rotateX: 0,
            rotateY: 0,
            scale: 1,
            duration: 0.6,
            ease: 'power3.out',
          });
        };
        card.addEventListener('pointermove', handleMove);
        card.addEventListener('pointerleave', handleLeave);
        cleanups.push(() => {
          card.removeEventListener('pointermove', handleMove);
          card.removeEventListener('pointerleave', handleLeave);
        });
      });
    }, grid);

    return () => {
      cleanups.forEach((fn) => fn());
      ctx.revert();
    };
  }, [data]);

  const isDark = mounted && (theme === 'dark' || resolvedTheme === 'dark');

  if (!data) {
    return (
      <Card className="bg-background/50 backdrop-blur-sm border-border">
        <CardContent className="p-6">
          <div className="text-center text-muted-foreground py-8">
            No GitHub data available. Please check back later.
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-12">
      {/* 1. Contributions Calendar First */}
      {showCalendar && (
      <div>
        <div className="flex items-center gap-2 mb-6">
          <Calendar className="h-5 w-5 text-muted-foreground" />
          <h3 className="text-2xl font-bold">GitHub Contributions</h3>
        </div>

        <Card className="bg-card/40 backdrop-blur-sm border-border overflow-hidden">
          <CardContent className="p-4 sm:p-6">
            <div ref={calRef} className="w-full overflow-x-auto">
              {mounted && (
                <GitHubCalendar
                  username={data.username}
                  colorScheme={isDark ? 'dark' : 'light'}
                  theme={{
                    light: [
                      '#ebedf0',
                      '#9be9a8',
                      '#40c463',
                      '#30a14e',
                      '#216e39',
                    ],
                    dark: [
                      '#161b22',
                      '#0e4429',
                      '#006d32',
                      '#26a641',
                      '#39d353',
                    ],
                  }}
                  blockSize={blockSize}
                  blockMargin={4}
                  fontSize={14}
                />
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      )}

      {showRepos && (
      <>
      {/* 2. Top Repositories — full-width grid */}
      <div>
        <div className="flex items-center gap-2 mb-6">
          <Github className="h-5 w-5 text-muted-foreground" />
          <h3 className="text-2xl font-bold">Top Repositories</h3>
        </div>

        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          style={{ perspective: 1200 }}
        >
          {data.repositories.slice(0, 3).map((repo) => {
            const accent = CARD_STYLE;
            return (
              <div
                key={repo.id}
                data-repo-card
                className="will-change-transform"
              >
                <a
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block h-full group"
                  aria-label={`${repo.name} on GitHub`}
                >
                  <Card
                    className={`relative h-full overflow-hidden bg-card/40 backdrop-blur-sm border-border hover:shadow-lg transition-colors duration-300 flex flex-col ${accent.card}`}
                  >
                    {/* Accent top bar */}
                    <span
                      className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${accent.bar} to-transparent opacity-60 group-hover:opacity-100 transition-opacity`}
                    />
                    <CardHeader className="pb-3">
                      <CardTitle className="flex items-start justify-between gap-2 text-base">
                        <span className="flex items-center gap-2 min-w-0">
                          <span
                            className={`w-9 h-9 shrink-0 rounded-lg border flex items-center justify-center ${accent.chip}`}
                          >
                            <Github className="h-4 w-4" />
                          </span>
                          <span className="font-semibold truncate">
                            {repo.name}
                          </span>
                        </span>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground/50 opacity-0 group-hover:opacity-100 group-hover:text-foreground transition-all" />
                      </CardTitle>
                      <CardDescription className="line-clamp-3 text-sm leading-relaxed mt-2 min-h-[60px]">
                        {repo.description || 'No description provided'}
                      </CardDescription>
                    </CardHeader>

                    <CardContent className="grow pb-3">
                      <div className="flex flex-wrap gap-1.5">
                        {repo.topics.slice(0, 4).map((topic) => (
                          <Badge
                            key={topic}
                            variant="secondary"
                            className={`text-[11px] px-2 py-0.5 font-normal ${accent.badge}`}
                          >
                            {topic}
                          </Badge>
                        ))}
                        {repo.topics.length > 4 && (
                          <Badge
                            variant="secondary"
                            className={`text-[11px] px-2 py-0.5 font-normal ${accent.badge}`}
                          >
                            +{repo.topics.length - 4}
                          </Badge>
                        )}
                      </div>
                    </CardContent>

                    <CardFooter className="flex items-center justify-between border-t border-border/50 pt-3 mt-auto">
                      <div className="flex items-center text-muted-foreground text-xs gap-4">
                        <span
                          className="flex items-center gap-1.5 font-medium"
                          title="Stars"
                        >
                          <Star className="h-3.5 w-3.5" />
                          {repo.stars}
                        </span>
                        <span
                          className="flex items-center gap-1.5 font-medium"
                          title="Forks"
                        >
                          <GitFork className="h-3.5 w-3.5" />
                          {repo.forks}
                        </span>
                        <span
                          className="hidden xl:flex items-center gap-1.5"
                          title="Default branch"
                        >
                          <GitBranch className="h-3.5 w-3.5" />
                          {repo.defaultBranch}
                        </span>
                      </div>
                      <span className="flex items-center gap-1.5 text-[11px] text-muted-foreground/70">
                        <Clock className="h-3.5 w-3.5" />
                        {formatDistanceToNow(new Date(repo.updatedAt))} ago
                      </span>
                    </CardFooter>
                  </Card>
                </a>
              </div>
            );
          })}
        </div>
      </div>
      </>
      )}
    </div>
  );
}
