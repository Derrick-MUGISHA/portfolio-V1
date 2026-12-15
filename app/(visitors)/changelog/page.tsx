'use client';

import { motion } from 'framer-motion';
import {
  Palette,
  LayoutGrid,
  BookOpen,
  Wrench,
  Rocket,
} from 'lucide-react';
import PageHead from '@/app/(visitors)/components/art/PageHead';
import FooterSection from '@/app/(visitors)/components/sections/FooterSection';

const releases = [
  {
    version: 'v3.0',
    date: 'December 15, 2026',
    title: 'The Studio Redesign',
    tag: 'Latest',
    intro:
      'The portfolio becomes a studio: numbered chapters in display type, one colour per chapter, a WebGL project wall, and public-domain master drawings and paintings woven through every page.',
    sections: [
      {
        icon: Palette,
        heading: 'Art direction',
        items: [
          'Numbered chapters with the Dynamix display face and one accent colour each, shared by every inner page.',
          'Pencil studies after famous paintings pinned beside the Services deck and every page title.',
          'Repositories wear tattoo-flash covers drawn from Leonardo, Dürer and Michelangelo; a full-screen sketch wall sits before the testimonials.',
          'The hero scrolls out in black and white while a line drawing of Medusa, after Caravaggio, grows from the centre.',
        ],
      },
      {
        icon: LayoutGrid,
        heading: 'Pages',
        items: [
          'Home: a terminal-built hero over a WebGL project wall, a git-history journey that scrolls sideways, and a contribution story that fills a year of real GitHub activity square by square.',
          'Work: one filterable gallery wall for projects, repositories and certificates.',
          'Services, About, Blog and Contact rebuilt in the same editorial language, with underline forms and a social-only footer.',
        ],
      },
      {
        icon: Wrench,
        heading: 'Fixes',
        items: [
          'Selected text stays readable on display headings.',
          'Pointer events from text nodes no longer crash the WebGL stage.',
          'Marquee flicker and clipped display glyphs fixed.',
        ],
      },
    ],
  },
  {
    version: 'v2.0',
    date: 'July 20, 2026',
    title: 'The Monochrome Redesign',
    tag: null,
    intro:
      'A complete visual and structural overhaul of the portfolio, one consistent black, dark-gray, and light-gray design system, scroll-driven storytelling, and interactive 3D touches across every page.',
    sections: [
      {
        icon: Palette,
        heading: 'Design System',
        items: [
          'Unified monochrome palette across every page: black, dark gray, and light gray with white accents.',
          'New pill navigation with avatar, uppercase links, and an animated "Let\'s Talk" button.',
          'Full-screen mobile menu with staggered links and quick social access.',
          'One floating settings button replaces separate theme and chat widgets: theme toggle, WhatsApp, and contact in a single expandable control.',
          'Footer rebuilt with the complete social set: GitHub, LinkedIn, X, Instagram, YouTube, and WhatsApp with its real brand icon.',
        ],
      },
      {
        icon: LayoutGrid,
        heading: 'Pages',
        items: [
          'Home: GitHub activity with the exact github.com contribution palettes, a three-card repository grid with tilt-on-hover, a monochrome career timeline, and a CTA backed by an interactive grid pattern.',
          'Services: each service is now a full-width card that stacks over the previous one as you scroll, with detailed descriptions and a direct inquiry form.',
          'Work: projects, open-source repositories, and certificates mixed into one blur-fade grid; every tile opens a popout with the image on the left and the full story on the right.',
          'About: a scroll-driven story: a typewriter introduction, chapters that reveal word by word, photo cards between chapters, studies as points in time, and a draggable 3D cloud of every technology I use.',
          'Blog: full-length articles with real code rendered in animated terminal windows, drifting particle backgrounds, and scroll-triggered reveals.',
        ],
      },
      {
        icon: Rocket,
        heading: 'Motion & Interaction',
        items: [
          'GSAP ScrollTrigger powers the service stack, blog reveals, and repository grid entrances.',
          'Three.js particle scenes and interactive elements woven through the blog and tech stack.',
          'magicui components throughout: blur-fade, bento grid, text reveal, 3D flip text, icon cloud, terminal, interactive grid, and the interactive hover button.',
          'All motion respects the reduced-motion system preference.',
        ],
      },
      {
        icon: Wrench,
        heading: 'Fixes & Quality',
        items: [
          'Resolved hydration mismatches across the site, including render-time randomness and stale-bundle issues.',
          'Fixed a sequencing bug in the terminal component that could leave code blocks invisible.',
          'Stable layout for the contribution calendar, with no shift while data loads.',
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
      'The first public version of the portfolio, projects, services, blog, and contact, built with Next.js, Tailwind CSS, and Framer Motion.',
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

const CORAL = '#ff6b6b';

export default function ChangelogPage() {
  return (
    <div className="relative min-h-screen w-full">
      <main className="pb-24">
        <PageHead
          index="07"
          eyebrow="Changelog"
          title="Release Notes"
          description="Every version of this portfolio, documented: what changed, what improved, and what's new to explore."
          study={9}
          meta={[`${releases.length} releases`, `Latest · ${releases[0].version}`, releases[0].date]}
        />

        <div className="mx-auto max-w-[1700px] px-4 md:px-8">
          {releases.map((release, ri) => (
            <motion.section
              key={release.version}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: ri * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="grid gap-8 border-t border-border/70 py-14 lg:grid-cols-12 lg:gap-12"
            >
              <div className="lg:col-span-4">
                <div className="lg:sticky lg:top-32">
                  <h2
                    className="font-display text-[clamp(3.5rem,8vw,7.5rem)] leading-[1.15]"
                    style={{ WebkitTextStroke: `2px ${CORAL}`, color: ri === 0 ? CORAL : 'transparent' }}
                  >
                    {release.version}
                  </h2>
                  <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.24em] text-muted-foreground">
                    {release.date}
                    {release.tag && (
                      <span className="ml-3 rounded-full px-2 py-0.5 text-[#111322]" style={{ background: CORAL }}>
                        {release.tag}
                      </span>
                    )}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-8">
                <h3 className="font-display text-[clamp(1.6rem,3vw,2.8rem)] uppercase leading-[1.18] text-foreground">{release.title}</h3>
                <p className="mt-4 max-w-3xl font-art text-lg leading-relaxed text-foreground/75">{release.intro}</p>

                <div className="mt-10 grid gap-10 md:grid-cols-2">
                  {release.sections.map((section) => (
                    <div key={section.heading}>
                      <p className="mb-4 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.24em]" style={{ color: CORAL }}>
                        <section.icon aria-hidden className="h-4 w-4" />
                        {section.heading}
                      </p>
                      <ul className="border-t border-border/60">
                        {section.items.map((item, i) => (
                          <li key={i} className="border-b border-border/60 py-3 font-art text-[15px] leading-relaxed text-foreground/75">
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
      </main>
      <FooterSection />
    </div>
  );
}
