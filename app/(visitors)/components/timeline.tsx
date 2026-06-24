"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Card, CardContent } from "@/app/(visitors)/components/ui/card";

const timelineEvents = [
  {
    year: "2023",
    title: "Junior Developer Bootcamp",
    description: "Completed a comprehensive Bootcamp focused on frontend development — React, Node.js, and modern web practices.",
    technologies: ["React", "Node.js", "Express", "TypeScript", "MongoDB"],
    highlight: true,
    accent: "bg-violet-500 dark:bg-violet-400",
    dot: "ring-violet-500/30",
  },
  {
    year: "2023",
    title: "UI/UX Designer",
    description: "Created visually appealing and user-friendly interfaces for web applications at Discover Rwanda.",
    technologies: ["Figma", "Adobe XD", "Sketch", "InVision"],
    highlight: false,
    accent: "bg-pink-500 dark:bg-pink-400",
    dot: "ring-pink-500/30",
  },
  {
    year: "2024",
    title: "Frontend Developer — Discover Rwanda",
    description: "Built responsive, performant frontend features using React and modern tooling.",
    technologies: ["React", "Redux", "SASS", "Webpack"],
    highlight: true,
    accent: "bg-sky-500 dark:bg-sky-400",
    dot: "ring-sky-500/30",
  },
  {
    year: "2025",
    title: "Backend Developer",
    description: "Completed a Bootcamp focused on backend development, APIs, and database design.",
    technologies: ["Node.js", "Express", "PostgreSQL", "GraphQL", "REST API"],
    highlight: false,
    accent: "bg-amber-500 dark:bg-amber-400",
    dot: "ring-amber-500/30",
  },
  {
    year: "2025",
    title: "Frontend Developer — Vidaripay",
    description: "Worked as a frontend developer building financial product UIs with a focus on performance and accessibility.",
    technologies: ["Next.js", "React", "Tailwind CSS", "Framer Motion", "TypeScript", "Shadcn UI"],
    highlight: true,
    accent: "bg-emerald-500 dark:bg-emerald-400",
    dot: "ring-emerald-500/30",
  },
];

export default function Timeline() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="relative">
      {/* Vertical line */}
      <div className="absolute left-3 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-border via-border/50 to-transparent md:-translate-x-px" />

      <div className="space-y-10">
        {timelineEvents.map((event, index) => (
          <div key={index} className="relative">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              viewport={{ once: true, margin: "-40px" }}
              className={`flex flex-col md:flex-row items-start ${
                index % 2 === 0 ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* Dot */}
              <div
                className={`absolute left-0 md:left-1/2 md:-translate-x-[11px] top-4 z-10 w-6 h-6 rounded-full ring-4 ${event.dot} ring-offset-2 ring-offset-background ${event.accent}`}
              />

              {/* Year (mobile) */}
              <div className="md:hidden text-xs font-bold text-muted-foreground tracking-widest uppercase mb-2 ml-10">
                {event.year}
              </div>

              {/* Card */}
              <div
                className={`w-full md:w-[calc(50%-28px)] ml-10 md:ml-0 ${
                  index % 2 === 0 ? "md:pr-10" : "md:pl-10"
                }`}
              >
                <motion.div
                  whileHover={prefersReducedMotion ? {} : { y: -3 }}
                  transition={{ duration: 0.25 }}
                >
                  <Card
                    className={`glass border transition-shadow duration-300 hover:shadow-lg ${
                      event.highlight
                        ? "border-border/60 shadow-sm"
                        : "border-border/30"
                    }`}
                  >
                    <CardContent className="p-5">
                      {/* Year (desktop) */}
                      <div className="hidden md:block text-xs font-bold text-muted-foreground tracking-widest uppercase mb-2">
                        {event.year}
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
                              className="inline-block px-2.5 py-0.5 text-[11px] font-medium rounded-full bg-muted text-muted-foreground border border-border/50"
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

              {/* Spacer */}
              <div className="hidden md:block w-[calc(50%-28px)]" />
            </motion.div>
          </div>
        ))}
      </div>
    </div>
  );
}
