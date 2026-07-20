'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ExternalLink, Github, ChevronRight, Pause, Play } from 'lucide-react';
import { featuredProjects } from '@/lib/projects';

const AUTOPLAY_DELAY = 4500;

const total = featuredProjects.length;

function ProjectImage({
  src,
  alt,
  fill = false,
  className = '',
}: {
  src: string;
  alt: string;
  fill?: boolean;
  className?: string;
}) {
  if (!src) {
    return (
      <div
        className={`bg-gradient-to-br from-violet-600/40 via-zinc-800 to-sky-600/30 flex items-center justify-center ${fill ? 'absolute inset-0' : 'w-full h-full'} ${className}`}
      >
        <span className="text-white/40 text-xs font-mono">{alt}</span>
      </div>
    );
  }
  if (src.startsWith('data:')) {
    // next/image can't optimize data URIs — render directly
    return (
      <img
        src={src}
        alt={alt}
        className={`${fill ? 'absolute inset-0 w-full h-full' : 'w-full h-full'} object-cover ${className}`}
      />
    );
  }
  // Remote URLs go through next/image so they're downscaled + served as AVIF/WebP
  if (fill) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 1000px"
        className={`object-cover ${className}`}
      />
    );
  }
  return (
    <Image
      src={src}
      alt={alt}
      width={112}
      height={112}
      sizes="56px"
      className={`w-full h-full object-cover ${className}`}
    />
  );
}

export default function ProjectsSection() {
  const prefersReducedMotion = useReducedMotion();
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const progressRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const project = featuredProjects[current];
  const nextIndex = (current + 1) % total;
  const nextProject = featuredProjects[nextIndex];

  const goTo = useCallback(
    (index: number, dir?: number) => {
      setDirection(dir ?? (index > current ? 1 : -1));
      setCurrent(index);
      setProgress(0);
    },
    [current],
  );

  const goNext = useCallback(() => {
    goTo(nextIndex, 1);
  }, [goTo, nextIndex]);

  // Auto-play
  const startTimers = useCallback(() => {
    if (prefersReducedMotion) return;

    if (intervalRef.current) clearInterval(intervalRef.current);
    if (progressRef.current) clearInterval(progressRef.current);

    setProgress(0);

    const tick = Math.floor(AUTOPLAY_DELAY / 100);
    let count = 0;
    progressRef.current = setInterval(() => {
      count++;
      setProgress((count / tick) * 100);
    }, 100);

    intervalRef.current = setInterval(() => {
      goNext();
    }, AUTOPLAY_DELAY);
  }, [goNext, prefersReducedMotion]);

  useEffect(() => {
    if (!paused) startTimers();
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (progressRef.current) clearInterval(progressRef.current);
    };
  }, [paused, startTimers]);

  // Restart timers when project changes
  useEffect(() => {
    if (!paused) startTimers();
  }, [current]);

  const slideVariants = {
    enter: (dir: number) => ({
      x: prefersReducedMotion ? 0 : dir > 0 ? '100%' : '-100%',
      opacity: prefersReducedMotion ? 0 : 1,
    }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({
      x: prefersReducedMotion ? 0 : dir > 0 ? '-30%' : '30%',
      opacity: prefersReducedMotion ? 0 : 0.4,
      scale: 0.96,
    }),
  };

  const transition = {
    duration: prefersReducedMotion ? 0 : 0.5,
    ease: [0.32, 0.72, 0, 1] as [number, number, number, number],
  };

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background/60" />

      <div className="w-full px-[30px] relative z-10">
        {/* ── Section header ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mx-auto text-center mb-12"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35 }}
            className="inline-block text-xs font-bold tracking-widest uppercase text-muted-foreground mb-4 px-4 py-1.5 glass rounded-full"
          >
            Featured Work
          </motion.span>
          <h2 className="section-title">My Projects</h2>
          <p className="text-muted-foreground mt-2 text-sm sm:text-base leading-relaxed">
            A selection of things I&apos;ve designed and built from full-stack
            platforms to polished interfaces.
          </p>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.25 }}
            className="font-mono text-xs text-green-500 dark:text-green-400 mt-3"
          >
            {`// shipping ideas, one commit at a time`}
          </motion.p>
        </motion.div>

        {/* ── Card wrapper ── */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55, delay: 0.15 }}
          className="w-full"
        >
          {/* Counter + pause/play */}
          <div className="flex items-center justify-between mb-3 px-1">
            {/* <span className="text-xs font-mono font-bold text-muted-foreground tabular-nums">
              {String(current + 1).padStart(2, '0')}&nbsp;/&nbsp;
              {String(total).padStart(2, '0')}
            </span> */}

            {/* <button
              onClick={() => setPaused((p) => !p)}
              className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
              aria-label={paused ? 'Resume autoplay' : 'Pause autoplay'}
            >
              {paused ? (
                <Play className="w-3.5 h-3.5" />
              ) : (
                <Pause className="w-3.5 h-3.5" />
              )}
              <span>{paused ? 'Resume' : 'Auto'}</span>
            </button> */}
          </div>

          {/* ── The card ── */}
          {/* Taller on phones so the image and description both have room; widescreen on desktop */}
          <div
            className="relative rounded-3xl overflow-hidden shadow-2xl shadow-black/25 dark:shadow-black/60 w-full aspect-[3/4] sm:aspect-[16/10] lg:aspect-video"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            {/* Background image layer with slide animation */}
            <AnimatePresence
              mode="popLayout"
              custom={direction}
              initial={false}
            >
              <motion.div
                key={`bg-${project.id}`}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={transition}
                className="absolute inset-0"
              >
                <ProjectImage src={project.image} alt={project.title} fill />
              </motion.div>
            </AnimatePresence>

            {/* Gradient overlays for readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/50 z-10" />

            {/* Auto-play progress bar */}
            {!paused && !prefersReducedMotion && (
              <div className="absolute top-0 left-0 right-0 h-0.5 z-30 bg-white/10">
                <motion.div
                  className="h-full bg-white/70"
                  style={{ width: `${progress}%` }}
                  transition={{ duration: 0 }}
                />
              </div>
            )}

            {/* ── Top pill ── */}
            <div className="absolute top-4 left-4 right-4 z-20">
              <div className="flex items-center justify-between bg-black/60 backdrop-blur-md rounded-full px-5 py-2.5 border border-white/10">
                <span className="text-white font-bold text-sm sm:text-base tracking-tight truncate">
                  <span className="text-white/40 font-mono text-xs mr-2">
                    {String(current + 1).padStart(2, '0')}
                  </span>
                  {project.title}
                </span>

                <div className="flex items-center gap-2.5 shrink-0 ml-3">
                  {project.demoLink && (
                    <a
                      href={project.demoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Live demo of ${project.title}`}
                      className="text-white/50 hover:text-white transition-colors"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                  {project.githubLink && (
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`GitHub for ${project.title}`}
                      className="text-white/50 hover:text-white transition-colors"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* ── Bottom row: description + next-preview button ── */}
            <div className="absolute bottom-0 left-0 right-0 z-20 px-4 pb-5 pt-2 flex items-end gap-3">
              {/* Description + tech tags */}
              <div className="flex-1 min-w-0 bg-black/40 backdrop-blur-md rounded-2xl px-4 py-3 border border-white/10">
                <p className="text-white/85 text-xs sm:text-sm leading-relaxed line-clamp-2 sm:line-clamp-3">
                  {project.description}
                </p>
                {project.technologies && project.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="text-[10px] font-semibold font-mono px-2 py-0.5 rounded-full bg-white/10 text-white/55"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 4 && (
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/10 text-white/40">
                        +{project.technologies.length - 4}
                      </span>
                    )}
                  </div>
                )}
              </div>

              {/* Next project circle — shows the upcoming project's image */}
              <button
                onClick={goNext}
                aria-label={`Next: ${nextProject.title}`}
                className="relative w-14 h-14 shrink-0 rounded-full overflow-hidden border-2 border-white/20 shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 active:scale-95 transition-transform duration-150"
              >
                {/* Next project's image */}
                <ProjectImage src={nextProject.image} alt={nextProject.title} />

                {/* Dark overlay + arrow icon */}
                <div className="absolute inset-0 bg-black/45 flex items-center justify-center hover:bg-black/30 transition-colors duration-200">
                  <ChevronRight className="w-5 h-5 text-white drop-shadow" />
                </div>
              </button>
            </div>

            {/* ── Bottom home-indicator handle ── */}
            <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 z-20">
              <div className="w-10 h-1 rounded-full bg-white/25" />
            </div>
          </div>

          {/* ── Dot indicators ── */}
          {/* <div className="flex justify-center gap-2 mt-5">
            {featuredProjects.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                aria-label={`Project ${i + 1}: ${featuredProjects[i].title}`}
                className={`rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/50 ${
                  i === current
                    ? 'w-6 h-2 bg-zinc-800 dark:bg-zinc-200'
                    : 'w-2 h-2 bg-zinc-300 dark:bg-zinc-600 hover:bg-zinc-500 dark:hover:bg-zinc-400'
                }`}
              />
            ))}
          </div> */}
        </motion.div>
      </div>
    </section>
  );
}
