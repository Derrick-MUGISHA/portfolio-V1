'use client';

import { useCallback, useMemo, useRef } from 'react';
import dynamic from 'next/dynamic';
import styles from './components/sections/hero.module.css';
import { useQuery } from '@tanstack/react-query';
import { fetchGitHubData } from '@/lib/github';
import { featuredProjects } from '@/lib/projects';
import { scrollToTarget } from '@/lib/smooth-scroll';
import SectionIndex from '@/app/(visitors)/components/art/SectionIndex';
import ScrollMarquee from '@/app/(visitors)/components/art/ScrollMarquee';
import StatementSection, { type Stat } from '@/app/(visitors)/components/art/StatementSection';

// ─── Static (above the fold — load immediately) ────────────────────────────
import HeroSection from '@/app/(visitors)/components/sections/HeroSection';

// ─── WebGL stage (three.js is large — load it on the client only) ───────────
const WebGLStage = dynamic(() => import('@/app/(visitors)/components/art/WebGLStage'), { ssr: false });

// ─── Dynamic (below the fold — lazy load for faster initial render) ─────────
const HorizontalWall = dynamic(() => import('@/app/(visitors)/components/art/HorizontalWall'), { ssr: false });
const ServicesSection = dynamic(() => import('@/app/(visitors)/components/sections/ServicesSection'), { ssr: false });
const JourneySection = dynamic(() => import('@/app/(visitors)/components/sections/JourneySection'), { ssr: false });
const GitHubSection = dynamic(() => import('@/app/(visitors)/components/sections/GitHubSection'), { ssr: false });
const SketchWall = dynamic(() => import('@/app/(visitors)/components/art/SketchWall'), { ssr: false });
const TestimonialsSection = dynamic(() => import('@/app/(visitors)/components/sections/TestimonialsSection'), { ssr: false });
const ContactCTASection = dynamic(() => import('@/app/(visitors)/components/sections/ContactCTASection'), { ssr: false });
const FooterSection = dynamic(() => import('@/app/(visitors)/components/sections/FooterSection'), { ssr: false });

// Chapter order shown in the fixed index rail (ids live on the sections below).
const chapters = [
  { id: 'approach', label: 'Approach' },
  { id: 'work', label: 'Work' },
  { id: 'services', label: 'Services' },
  { id: 'journey', label: 'Journey' },
  { id: 'github', label: 'Open source' },
  { id: 'testimonials', label: 'Testimonials' },
  { id: 'contact', label: 'Contact' },
];

const STACK = ['React', 'Next.js', 'TypeScript', 'Node.js', 'Three.js', 'Python', 'Java', 'Figma'];

// ─── Component ───────────────────────────────────────────────────────────────
export default function Homepage() {
  const { data: gitHubData, isLoading: loading } = useQuery({
    queryKey: ['github', 'Derrick-MUGISHA'],
    queryFn: () => fetchGitHubData('Derrick-MUGISHA'),
    staleTime: 1000 * 60 * 5, // Cache for 5 minutes
  });
  const approachRef = useRef<HTMLDivElement>(null);

  const scrollDown = useCallback(() => {
    if (approachRef.current) scrollToTarget(approachRef.current);
  }, []);

  const repos = gitHubData?.repositories;
  const stats = useMemo<Stat[]>(
    () => [
      { value: featuredProjects.length, label: 'Projects built' },
      { value: repos ? repos.length : null, label: 'Public repositories' },
      { value: repos ? repos.reduce((sum, r) => sum + r.stars, 0) : null, label: 'GitHub stars' },
      { value: 3, label: 'Disciplines · design, front, back' },
    ],
    [repos],
  );

  return (
    <main className={`relative min-h-screen ${styles.home}`}>
      <WebGLStage />
      <SectionIndex sections={chapters} />

      {/* ── Hero (three.js ring behind) ──────────────── */}
      <HeroSection onScrollDown={scrollDown} />

      {/* ── Content: transparent so the WebGL stage shows through ── */}
      <div className="relative z-10">
        {/* ── 01 Approach + figures ────────────────────── */}
        <div ref={approachRef}>
          <StatementSection stats={stats} />
        </div>

        {/* ── 02 Selected work: pinned horizontal wall (WebGL images) ── */}
        <HorizontalWall />

        {/* ── 03 Services ──────────────────────────────── */}
        <ServicesSection />

        {/* ── Interlude: scroll-driven type ────────────── */}
        <ScrollMarquee />

        {/* ── 04 Journey / Timeline ────────────────────── */}
        <div id="journey">
          <JourneySection />
        </div>

        {/* ── 05 GitHub Activity ───────────────────────── */}
        <div id="github">
          <GitHubSection data={gitHubData || null} loading={loading} />
        </div>

        {/* ── Interlude: master drawings, full screen ──── */}
        <SketchWall />

        {/* ── 06 Testimonials ──────────────────────────── */}
        <div id="testimonials">
          <TestimonialsSection />
        </div>

        {/* ── Interlude: stack ─────────────────────────── */}
        <ScrollMarquee words={STACK} />

        {/* ── 07 Contact CTA ───────────────────────────── */}
        <div id="contact">
          <ContactCTASection />
        </div>

        {/* ── Footer ───────────────────────────────────── */}
        <FooterSection />
      </div>
    </main>
  );
}
