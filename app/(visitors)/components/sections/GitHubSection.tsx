'use client';

import { useCallback, useState } from 'react';
import { SiGithub as Github } from 'react-icons/si';
import GitHubActivity from '@/app/(visitors)/components/github-activity';
import type { GitHubData } from '@/types/github';
import ChapterHeading from '@/app/(visitors)/components/art/ChapterHeading';
import ContributionStory from '@/app/(visitors)/components/art/ContributionStory';
import RepoGallery from '@/app/(visitors)/components/art/RepoGallery';
import Arrow from '@/app/(visitors)/components/art/Arrow';

const USERNAME = 'Derrick-MUGISHA';

function GitHubSkeleton() {
  return (
    <div className="space-y-4 animate-pulse">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="glass rounded-2xl h-24 shimmer" />
        ))}
      </div>
      <div className="glass rounded-2xl h-48 shimmer" />
    </div>
  );
}

interface GitHubSectionProps {
  data: GitHubData | null;
  loading: boolean;
}

export default function GitHubSection({ data, loading }: GitHubSectionProps) {
  // if the live contribution data can't load, fall back to the plain calendar
  const [storyFailed, setStoryFailed] = useState(false);
  const onFailed = useCallback(() => setStoryFailed(true), []);

  return (
    <section className="relative pt-24">
      <div className="absolute inset-0 bg-muted/30 dark:bg-card/50" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Chapter heading */}
        <ChapterHeading
          index="05"
          eyebrow="In the open"
          title="Open Source"
          description="A year of real GitHub activity, replayed day by day as you scroll."
        />
      </div>

      {/* pinned scroll story — outside any transformed wrapper so the pin works */}
      {!storyFailed && (
        <div className="relative z-10">
          <ContributionStory username={USERNAME} onFailed={onFailed} />
        </div>
      )}

      {/* the repos panel slides up over the finished contribution wall */}
      <div className={`relative z-20 flex flex-col rounded-t-[2.5rem] bg-background pb-6 pt-24 shadow-[0_-40px_80px_-20px_rgba(0,0,0,0.6)] md:h-[100svh] md:min-h-[640px] ${storyFailed ? '' : 'motion-safe:-mt-[100svh]'}`}>
        <div className="mx-auto flex min-h-0 w-full max-w-[1700px] flex-1 flex-col px-3 md:px-8">
          <div className="mb-4 flex shrink-0 flex-wrap items-end justify-between gap-4 px-1">
            <h3 className="font-display text-[clamp(1.8rem,4vw,3.6rem)] uppercase leading-none text-foreground">
              What&apos;s in the <span className="text-[#a98bff]">repos</span>
            </h3>
            <a
              href={`https://github.com/${USERNAME}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-semibold transition-colors hover:bg-foreground hover:text-background"
            >
              <Github className="h-4 w-4" /> View GitHub profile <Arrow />
            </a>
          </div>

          {storyFailed && data && <GitHubActivity data={data} showCalendar showRepos={false} />}
          {loading ? (
            <GitHubSkeleton />
          ) : data?.repositories.length ? (
            <RepoGallery repos={data.repositories.slice(0, 10)} username={USERNAME} />
          ) : (
            <p className="px-1 text-foreground/60">Repositories couldn&apos;t load right now. They&apos;re all on GitHub.</p>
          )}
        </div>
      </div>
    </section>
  );
}
