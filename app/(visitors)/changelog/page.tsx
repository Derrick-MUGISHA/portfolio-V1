'use client';

import { motion } from 'framer-motion';
import {
  Sparkles,
  Palette,
  LayoutGrid,
  BookOpen,
  Wrench,
  Rocket,
} from 'lucide-react';
import { Badge } from '@/app/(visitors)/components/ui/badge';
import { DemoOne } from '@/app/(visitors)/components/Newbg';
import FooterSection from '@/app/(visitors)/components/sections/FooterSection';

const releases = [
  {
    version: 'v2.0',
    date: 'July 20, 2026',
    title: 'The Monochrome Redesign',
    tag: 'Latest',
    intro:
      'A complete visual and structural overhaul of the portfolio — one consistent black, dark-gray, and light-gray design system, scroll-driven storytelling, and interactive 3D touches across every page.',
    sections: [
      {
        icon: Palette,
        heading: 'Design System',
        items: [
          'Unified monochrome palette across every page — black, dark gray, and light gray with white accents.',
          'New pill navigation with avatar, uppercase links, and an animated "Let\'s Talk" button.',
          'Full-screen mobile menu with staggered links and quick social access.',
          'One floating settings button replaces separate theme and chat widgets — theme toggle, WhatsApp, and contact in a single expandable control.',
          'Footer rebuilt with the complete social set — GitHub, LinkedIn, X, Instagram, YouTube, and WhatsApp with its real brand icon.',
        ],
      },
      {
        icon: LayoutGrid,
        heading: 'Pages',
        items: [
          'Home — GitHub activity with the exact github.com contribution palettes, a three-card repository grid with tilt-on-hover, a monochrome career timeline, and a CTA backed by an interactive grid pattern.',
          'Services — each service is now a full-width card that stacks over the previous one as you scroll, with detailed descriptions and a direct inquiry form.',
          'Work — projects, open-source repositories, and certificates mixed into one blur-fade grid; every tile opens a popout with the image on the left and the full story on the right.',
          'About — a scroll-driven story: a typewriter introduction, chapters that reveal word by word, photo cards between chapters, studies as points in time, and a draggable 3D cloud of every technology I use.',
          'Blog — full-length articles with real code rendered in animated terminal windows, drifting particle backgrounds, and scroll-triggered reveals.',
        ],
      },
      {
        icon: Rocket,
        heading: 'Motion & Interaction',
        items: [
          'GSAP ScrollTrigger powers the service stack, blog reveals, and repository grid entrances.',
          'Three.js particle scenes and interactive elements woven through the blog and tech stack.',
          'magicui components throughout — blur-fade, bento grid, text reveal, 3D flip text, icon cloud, terminal, interactive grid, and the interactive hover button.',
          'All motion respects the reduced-motion system preference.',
        ],
      },
      {
        icon: Wrench,
        heading: 'Fixes & Quality',
        items: [
          'Resolved hydration mismatches across the site, including render-time randomness and stale-bundle issues.',
          'Fixed a sequencing bug in the terminal component that could leave code blocks invisible.',
          'Stable layout for the contribution calendar — no shift while data loads.',
          'Faster, brighter page backgrounds with the texture clearly visible.',
        ],
      },
    ],
  },
  {
    version: 'v1.0',
    date: '2025',
    title: 'Initial Release',
    tag: null,
    intro:
      'The first public version of the portfolio — projects, services, blog, and contact, built with Next.js, Tailwind CSS, and Framer Motion.',
    sections: [
      {
        icon: BookOpen,
        heading: 'Foundation',
        items: [
          'Next.js App Router with a fully responsive layout.',
          'Project showcase, services overview, about, blog, and contact pages.',
          'GitHub activity integration and a WhatsApp contact channel.',
        ],
      },
    ],
  },
];

export default function ChangelogPage() {
  return (
    <div className="relative min-h-screen w-full">
      {/* Full Screen Background */}
      <div className="fixed inset-0 w-full h-full -z-10 brightness-[1.6]">
        <DemoOne />
      </div>

      <main className="pt-28 pb-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center mb-16"
            >
              <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-6 text-sm text-white/70">
                <Sparkles className="h-4 w-4" />
                What&apos;s New
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Changelog
              </h1>
              <p className="text-xl text-white/70 max-w-2xl mx-auto">
                Every version of this portfolio, documented. What changed, what
                improved, and what&apos;s new for you to explore.
              </p>
            </motion.div>

            {/* Releases */}
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-4 md:left-[7.5rem] top-0 bottom-0 w-0.5 bg-gradient-to-b from-white/25 via-white/10 to-transparent" />

              <div className="space-y-16">
                {releases.map((release, ri) => (
                  <motion.section
                    key={release.version}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.5, delay: ri * 0.1 }}
                    className="relative pl-12 md:pl-44"
                  >
                    {/* Version marker */}
                    <div className="absolute left-0 md:left-16 top-1">
                      <div className="hidden md:block text-right w-20 -translate-x-full pr-6 absolute">
                        <span className="font-mono text-sm text-white/50">
                          {release.date}
                        </span>
                      </div>
                      <span className="absolute left-[13px] md:left-[29px] top-1.5 w-3 h-3 rounded-full bg-white ring-4 ring-white/20" />
                    </div>

                    <div
                      className="rounded-2xl border border-white/15 overflow-hidden"
                      style={{ backgroundColor: 'rgba(10, 10, 12, 0.9)' }}
                    >
                      <div className="p-6 md:p-8 border-b border-white/10">
                        <div className="flex items-center gap-3 mb-2 flex-wrap">
                          <h2 className="font-mono text-2xl font-bold text-white">
                            {release.version}
                          </h2>
                          {release.tag && (
                            <Badge className="bg-white text-black hover:bg-white/90">
                              {release.tag}
                            </Badge>
                          )}
                          <span className="md:hidden font-mono text-sm text-white/50">
                            {release.date}
                          </span>
                        </div>
                        <h3 className="text-xl font-semibold text-white/90 mb-3">
                          {release.title}
                        </h3>
                        <p className="text-white/70 leading-relaxed">
                          {release.intro}
                        </p>
                      </div>

                      <div className="p-6 md:p-8 space-y-8">
                        {release.sections.map((section) => (
                          <div key={section.heading}>
                            <div className="flex items-center gap-2.5 mb-4">
                              <span className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
                                <section.icon className="h-4 w-4 text-white/70" />
                              </span>
                              <h4 className="text-sm font-bold text-white uppercase tracking-widest">
                                {section.heading}
                              </h4>
                            </div>
                            <ul className="space-y-2.5">
                              {section.items.map((item, i) => (
                                <li
                                  key={i}
                                  className="flex items-start gap-3 text-white/75 leading-relaxed"
                                >
                                  <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-white/40 shrink-0" />
                                  {item}
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.section>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
      <FooterSection />
    </div>
  );
}
