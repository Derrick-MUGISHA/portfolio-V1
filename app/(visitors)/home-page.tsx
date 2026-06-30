'use client';

import { useRef, useCallback } from 'react';
import dynamic from 'next/dynamic';
import { useQuery } from '@tanstack/react-query';
import { fetchGitHubData } from '@/lib/github';

// ─── Static (above the fold — load immediately) ────────────────────────────
import HeroSection from '@/app/(visitors)/components/sections/HeroSection';
import ServicesSection from '@/app/(visitors)/components/sections/ServicesSection';

// ─── Dynamic (below the fold — lazy load for faster initial render) ─────────
const GitHubSection = dynamic(
  () => import('@/app/(visitors)/components/sections/GitHubSection'),
  { ssr: false },
);
const JourneySection = dynamic(
  () => import('@/app/(visitors)/components/sections/JourneySection'),
  { ssr: false },
);
const ProjectsSection = dynamic(
  () => import('@/app/(visitors)/components/sections/ProjectsSection'),
  { ssr: false },
);
const TestimonialsSection = dynamic(
  () => import('@/app/(visitors)/components/sections/TestimonialsSection'),
  { ssr: false },
);
const ContactCTASection = dynamic(
  () => import('@/app/(visitors)/components/sections/ContactCTASection'),
  { ssr: false },
);
const FooterSection = dynamic(
  () => import('@/app/(visitors)/components/sections/FooterSection'),
  { ssr: false },
);

// ─── Component ───────────────────────────────────────────────────────────────
export default function Homepage() {
  const { data: gitHubData, isLoading: loading } = useQuery({
    queryKey: ['github', 'Derrick-MUGISHA'],
    queryFn: () => fetchGitHubData('Derrick-MUGISHA'),
    staleTime: 1000 * 60 * 5, // Cache for 5 minutes
  });
  const servicesRef = useRef<HTMLDivElement>(null);

  const scrollToServices = useCallback(() => {
    servicesRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  return (
    <main className="relative min-h-screen">
      {/* ── Hero ─────────────────────────────────────── */}
      <div className="sticky top-0 h-screen w-full -z-10">
        <HeroSection onScrollDown={scrollToServices} />
      </div>

      {/* ── Content Wrapper (Scrolls over Hero) ──────── */}
      <div className="relative z-10 bg-background rounded-t-[1.5rem] sm:rounded-t-[2.5rem] lg:rounded-t-[3rem] border-t border-white/10 dark:border-white/5 shadow-[0_-20px_50px_rgba(0,0,0,0.15)] dark:shadow-[0_-20px_50px_rgba(0,0,0,0.4)]">
        {/* ── Services ─────────────────────────────────── */}
        <div ref={servicesRef}>
          <ServicesSection />
        </div>

        {/* ── GitHub Activity ──────────────────────────── */}
        <GitHubSection data={gitHubData || null} loading={loading} />

        {/* ── Journey / Timeline ───────────────────────── */}
        <JourneySection />

        {/* ── Featured Projects ────────────────────────── */}
        <ProjectsSection />

        {/* ── Testimonials ─────────────────────────────── */}
        <TestimonialsSection />

        {/* ── Contact CTA ──────────────────────────────── */}
        <ContactCTASection />

        {/* ── Footer ───────────────────────────────────── */}
        <FooterSection />
      </div>
    </main>
  );
}
