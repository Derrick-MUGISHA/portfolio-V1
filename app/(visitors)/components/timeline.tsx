'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { Card, CardContent } from '@/app/(visitors)/components/ui/card';
import { GraduationCap, Palette, Code2, Server, Layers, Award } from 'lucide-react';
import { certificates } from '@/lib/credentials';
import type { LucideIcon } from 'lucide-react';

export type TimelineEvent = {
  year: string;
  title: string;
  company: string;
  description: string;
  technologies: string[];
  highlight: boolean;
  Icon: LucideIcon;
  credential?: (typeof certificates)[number];
};

const roles: TimelineEvent[] = [
  {
    year: '2023',
    title: 'Junior Developer Bootcamp',
    company: 'SheCanCode',
    description:
      'Completed a comprehensive Bootcamp focused on frontend development, React, Node.js, and modern web practices.',
    technologies: ['React', 'Node.js', 'Express', 'TypeScript', 'MongoDB'],
    highlight: true,
    Icon: GraduationCap,
  },
  {
    year: '2023',
    title: 'UI/UX Designer',
    company: 'Discover Rwanda',
    description:
      'Created visually appealing and user-friendly interfaces for web applications at Discover Rwanda.',
    technologies: ['Figma', 'Adobe XD', 'Sketch', 'InVision'],
    highlight: false,
    Icon: Palette,
  },
  {
    year: '2024',
    title: 'Frontend Developer',
    company: 'Discover Rwanda',
    description:
      'Built responsive, performant frontend features using React and modern tooling.',
    technologies: ['React', 'Redux', 'SASS', 'Webpack'],
    highlight: true,
    Icon: Code2,
  },
  {
    year: '2025',
    title: 'Backend Developer',
    company: 'Independent',
    description:
      'Completed a Bootcamp focused on backend development, APIs, and database design.',
    technologies: ['Node.js', 'Express', 'PostgreSQL', 'GraphQL', 'REST API'],
    highlight: false,
    Icon: Server,
  },
  {
    year: '2025',
    title: 'Frontend Developer',
    company: 'Vidaripay',
    description:
      'Worked as a frontend developer building financial product UIs with a focus on performance and accessibility.',
    technologies: ['Next.js', 'React', 'Tailwind CSS', 'Framer Motion', 'TypeScript', 'Shadcn UI'],
    highlight: true,
    Icon: Layers,
  },
  {
    year: '2025',
    title: 'Full-Stack Development Intern',
    company: 'Codveda Technologies',
    description: 'Worked on frontend features, backend APIs and database performance.',
    technologies: ['React', 'Node.js', 'MongoDB'],
    highlight: false,
    Icon: Layers,
  },
  {
    year: '2026',
    title: 'Software development & mentorship',
    company: 'IGIRE Rwanda Organization',
    description: 'Built web projects for IGIRE Rwanda and supported learners as they developed their own applications.',
    technologies: ['Web development', 'Mentoring'],
    highlight: true,
    Icon: Code2,
  },
];

export const timelineEvents: TimelineEvent[] = [
  ...roles,
  ...certificates.map((cert) => ({
    year: cert.date.slice(-4),
    title: cert.title,
    company: cert.issuer,
    description: cert.description,
    technologies: cert.skills,
    highlight: true,
    Icon: Award,
    credential: cert,
  })),
].sort((a, b) => a.year.localeCompare(b.year));


export default function Timeline() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="relative">
      {/* Vertical line */}
      <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 md:-translate-x-px bg-gradient-to-b from-border/20 via-border to-border/20" />

      <div className="space-y-10">
        {timelineEvents.map((event, index) => {
          const Icon = event.Icon;
          return (
            <div key={index} className="relative">
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                viewport={{ once: true, margin: '-40px' }}
                className={`flex flex-col md:flex-row items-start ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Icon circle */}
                <div
                  className="
                    absolute left-0 md:left-1/2 md:-translate-x-[22px] top-3 z-10
                    w-12 h-12 rounded-full flex items-center justify-center shrink-0
                    bg-secondary border border-border ring-4 ring-border/30 ring-offset-2 ring-offset-background
                    shadow-lg shadow-black/20
                  "
                >
                  <Icon className="w-5 h-5 text-foreground/80" />
                </div>

                {/* Year (mobile) */}
                <div className="md:hidden text-xs font-bold tracking-widest uppercase mb-1.5 ml-16 text-muted-foreground">
                  {event.year}
                </div>

                {/* Card */}
                <div
                  className={`w-[calc(100%-4rem)] md:w-[calc(50%-36px)] ml-16 md:ml-0 ${
                    index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'
                  }`}
                >
                  <motion.div
                    whileHover={prefersReducedMotion ? {} : { y: -3 }}
                    transition={{ duration: 0.25 }}
                  >
                    <Card
                      className={`glass transition-shadow duration-300 hover:shadow-lg hover:shadow-black/20 ${
                        event.highlight ? 'border-border/70 shadow-xs' : 'border-border/40'
                      }`}
                    >
                      <CardContent className="p-5">
                        {/* Year + company row (desktop) */}
                        <div className="hidden md:flex items-center justify-between mb-2.5">
                          <span className="text-xs font-bold tracking-widest uppercase text-muted-foreground">
                            {event.year}
                          </span>
                          <span className="text-[11px] font-medium text-muted-foreground/70 bg-muted/60 px-2.5 py-0.5 rounded-full border border-border/40">
                            {event.company}
                          </span>
                        </div>

                        {/* Company pill (mobile) */}
                        <div className="md:hidden mb-1.5">
                          <span className="text-[11px] font-medium text-muted-foreground/70 bg-muted/60 px-2 py-0.5 rounded-full border border-border/40">
                            {event.company}
                          </span>
                        </div>

                        <h3 className="text-base font-bold text-foreground mb-1.5">
                          {event.title}
                        </h3>
                        <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                          {event.description}
                        </p>

                        {event.technologies.length > 0 && (
                          <div className="flex flex-wrap gap-1.5">
                            {event.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="inline-block px-2.5 py-0.5 text-[11px] font-medium rounded-full border bg-secondary/50 text-muted-foreground border-border/50"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </motion.div>
                </div>

                {/* Desktop spacer */}
                <div className="hidden md:block w-[calc(50%-36px)]" />
              </motion.div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
