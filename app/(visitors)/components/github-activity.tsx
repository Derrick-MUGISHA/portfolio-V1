'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { formatDistanceToNow } from 'date-fns';
import { Github, Star, GitFork, Calendar, Clock, ChevronLeft, ChevronRight } from 'lucide-react';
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
}

export default function GitHubActivity({ data }: GitHubActivityProps) {
  const { theme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const scroll = (dir: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir === 'right' ? 300 : -300, behavior: 'smooth' });
  };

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
      <div>
        <div className="flex items-center gap-2 mb-6">
          <Calendar className="h-5 w-5 text-emerald-500" />
          <h3 className="text-2xl font-bold">GitHub Contributions</h3>
        </div>

        <Card className="bg-card/40 backdrop-blur-sm border-border overflow-hidden">
          <CardContent className="p-4 sm:p-6 flex justify-center overflow-x-auto">
            <div className="min-w-fit">
              {mounted && (
                <GitHubCalendar
                  username={data.username}
                  colorScheme={isDark ? 'dark' : 'light'}
                  blockSize={14}
                  blockMargin={4}
                  fontSize={14}
                />
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 2. Top Repositories — horizontal scroll */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Github className="h-5 w-5 text-muted-foreground" />
            <h3 className="text-2xl font-bold">Top Repositories</h3>
          </div>
          {/* Scroll arrows */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => scroll('left')}
              className="w-8 h-8 rounded-full glass flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Scroll left"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="w-8 h-8 rounded-full glass flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Scroll right"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Horizontal scroll container */}
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto pb-3 snap-x snap-mandatory scroll-smooth"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          <style>{`.hide-scroll::-webkit-scrollbar { display: none; }`}</style>
          {data.repositories.slice(0, 9).map((repo, index) => (
            <motion.div
              key={repo.id}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              className="flex-shrink-0 w-72 snap-start"
            >
              <Card className="h-full bg-card/40 backdrop-blur-sm border-border hover:bg-muted/50 hover:border-border/80 transition-all flex flex-col group">
                <CardHeader className="pb-2">
                  <CardTitle className="flex items-center text-base">
                    <Github className="mr-2 h-4 w-4 shrink-0 text-muted-foreground group-hover:text-foreground transition-colors" />
                    <a
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline hover:text-primary transition-colors line-clamp-1 text-sm font-semibold"
                    >
                      {repo.name}
                    </a>
                  </CardTitle>
                  <CardDescription className="line-clamp-2 text-xs mt-1.5 min-h-[32px]">
                    {repo.description || 'No description provided'}
                  </CardDescription>
                </CardHeader>

                <CardContent className="flex-grow pb-2">
                  <div className="flex flex-wrap gap-1.5">
                    {repo.topics.slice(0, 3).map((topic) => (
                      <Badge key={topic} variant="secondary" className="bg-secondary/50 text-[10px] px-1.5 py-0">
                        {topic}
                      </Badge>
                    ))}
                    {repo.topics.length > 3 && (
                      <Badge variant="secondary" className="bg-secondary/50 text-[10px] px-1.5 py-0">
                        +{repo.topics.length - 3}
                      </Badge>
                    )}
                  </div>
                </CardContent>

                <CardFooter className="flex items-center justify-between border-t border-border/50 pt-3 mt-auto">
                  <div className="flex items-center text-muted-foreground text-xs gap-3">
                    <div className="flex items-center gap-1 font-medium">
                      <Star className="h-3 w-3 text-amber-500" />
                      {repo.stars}
                    </div>
                    <div className="flex items-center gap-1 font-medium">
                      <GitFork className="h-3 w-3" />
                      {repo.forks}
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-[11px] text-muted-foreground/70">
                    <Clock className="h-3 w-3" />
                    {formatDistanceToNow(new Date(repo.updatedAt))} ago
                  </div>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
