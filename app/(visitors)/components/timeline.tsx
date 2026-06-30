'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { Card, CardContent } from '@/app/(visitors)/components/ui/card';
import { GraduationCap, Palette, Code2, Server, Layers } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

type TimelineEvent = {
  year: string;
  title: string;
  company: string;
  description: string;
  technologies: string[];
  highlight: boolean;
  Icon: LucideIcon;
  dotBg: string;
  dotText: string;
  dotRing: string;
  tagStyle: string;
  hex: string;
};

const timelineEvents: TimelineEvent[] = [
  {
    year: '2023',
    title: 'Junior Developer Bootcamp',
    company: 'SheCanCode',
    description:
      'Completed a comprehensive Bootcamp focused on frontend development — React, Node.js, and modern web practices.',
    technologies: ['React', 'Node.js', 'Express', 'TypeScript', 'MongoDB'],
    highlight: true,
    Icon: GraduationCap,
    dotBg: 'bg-violet-600 dark:bg-violet-500',
    dotText: 'text-white',
    dotRing: 'ring-violet-400/35',
    tagStyle: 'bg-violet-500/10 text-violet-700 dark:text-violet-300 border-violet-500/25',
    hex: '#7c3aed',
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
    dotBg: 'bg-pink-600 dark:bg-pink-500',
    dotText: 'text-white',
    dotRing: 'ring-pink-400/35',
    tagStyle: 'bg-pink-500/10 text-pink-700 dark:text-pink-300 border-pink-500/25',
    hex: '#db2777',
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
    dotBg: 'bg-sky-600 dark:bg-sky-500',
    dotText: 'text-white',
    dotRing: 'ring-sky-400/35',
    tagStyle: 'bg-sky-500/10 text-sky-700 dark:text-sky-300 border-sky-500/25',
    hex: '#0284c7',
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
    dotBg: 'bg-amber-500 dark:bg-amber-400',
    dotText: 'text-white',
    dotRing: 'ring-amber-400/35',
    tagStyle: 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/25',
    hex: '#d97706',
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
    dotBg: 'bg-emerald-600 dark:bg-emerald-500',
    dotText: 'text-white',
    dotRing: 'ring-emerald-400/35',
    tagStyle: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/25',
    hex: '#059669',
  },
];

const lineGradient = `linear-gradient(to bottom, ${timelineEvents.map((e) => e.hex).join(', ')})`;

export default function Timeline() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="relative">
      {/* Vertical line — gradient flows through all brand colors */}
      <div
        className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 md:-translate-x-px opacity-70"
        style={{ background: lineGradient }}
      />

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
                {/* Icon circle — brand colored with glow */}
                <div
                  className={`
                    absolute left-0 md:left-1/2 md:-translate-x-[22px] top-3 z-10
                    w-12 h-12 rounded-full flex items-center justify-center shrink-0
                    ring-4 ring-offset-2 ring-offset-background
                    ${event.dotBg} ${event.dotRing}
                  `}
                  style={{ boxShadow: `0 0 18px ${event.hex}60` }}
                >
                  <Icon className={`w-5 h-5 ${event.dotText}`} />
                </div>

                {/* Year (mobile) */}
                <div className="md:hidden text-xs font-bold tracking-widest uppercase mb-1.5 ml-16" style={{ color: event.hex }}>
                  {event.year}
                </div>

                {/* Card */}
                <div
                  className={`w-full md:w-[calc(50%-36px)] ml-16 md:ml-0 ${
                    index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'
                  }`}
                >
                  <motion.div
                    whileHover={prefersReducedMotion ? {} : { y: -3 }}
                    transition={{ duration: 0.25 }}
                  >
                    <Card
                      className={`glass border transition-shadow duration-300 hover:shadow-lg ${
                        event.highlight ? 'shadow-sm' : 'border-border/30'
                      }`}
                      style={{
                        borderColor: `${event.hex}30`,
                      }}
                    >
                      <CardContent className="p-5">
                        {/* Year + company row (desktop) */}
                        <div className="hidden md:flex items-center justify-between mb-2.5">
                          <span className="text-xs font-bold tracking-widest uppercase" style={{ color: event.hex }}>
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
                                className={`inline-block px-2.5 py-0.5 text-[11px] font-medium rounded-full border ${event.tagStyle}`}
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
