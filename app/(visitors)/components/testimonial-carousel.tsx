'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@/app/(visitors)/components/ui/avatar';

export const testimonials = [
  {
    id: 1,
    name: 'KENT',
    role: 'Full Stack Developer, Vidaripay',
    image: '/placeholder.svg?height=100&width=100',
    content:
      'Working with Derrick was an absolute pleasure. His technical expertise and attention to detail resulted in a product that exceeded our expectations. He was communicative throughout the entire process and delivered on time.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Kevin',
    role: 'Product Manager, Vidaripay',
    image: '/placeholder.svg?height=100&width=100',
    content:
      "Derrick's ability to understand our business needs and translate them into elegant technical solutions was impressive. He's not just a developer, but a true problem solver who adds value to any project.",
    rating: 5,
  },
  {
    id: 3,
    name: 'Eric Hirwa',
    role: 'Full Stack Developer, Sonarwa Insurance',
    image: '/placeholder.svg?height=100&width=100',
    content:
      'We worked with Derrick to rebuild our company website and the results were outstanding. His technical skills combined with an eye for design created a website that perfectly represents our brand.',
    rating: 5,
  },
  {
    id: 4,
    name: 'David Wilson',
    role: 'CTO, FinTech Solutions',
    image: '/placeholder.svg?height=100&width=100',
    content:
      'Derrick helped us develop a complex financial application with strict security requirements. His code quality and attention to security best practices were exceptional. Highly recommended.',
    rating: 5,
  },
];

const slideVariants = {
  enter: (dir: number) => ({
    x: dir > 0 ? 80 : -80,
    opacity: 0,
    scale: 0.97,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (dir: number) => ({
    x: dir > 0 ? -80 : 80,
    opacity: 0,
    scale: 0.97,
  }),
};

export default function TestimonialCarousel() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const go = useCallback((dir: number) => {
    setDirection(dir);
    setCurrent((c) => (c + dir + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;
    const id = setInterval(() => go(1), 5000);
    return () => clearInterval(id);
  }, [go, isPaused, prefersReducedMotion]);

  const t = testimonials[current];

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Main card */}
      <div className="overflow-hidden relative h-[380px] sm:h-[280px]">
        <AnimatePresence custom={direction} mode="wait">
          <motion.div
            key={current}
            custom={direction}
            variants={prefersReducedMotion ? {} : slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <div className="glass rounded-2xl p-6 sm:p-8 h-full flex flex-col border border-border/50">
              {/* Quote icon */}
              <div className="text-violet-500/40 dark:text-violet-400/40 mb-4">
                <Quote className="h-8 w-8" />
              </div>

              {/* Content */}
              <p className="text-foreground/80 text-sm sm:text-base leading-relaxed flex-1 mb-6">
                &quot;{t.content}&quot;
              </p>

              {/* Author row */}
              <div className="flex items-center gap-4">
                <Avatar className="h-11 w-11 ring-2 ring-border">
                  <AvatarImage src={t.image} alt={t.name} />
                  <AvatarFallback className="bg-muted text-foreground text-sm font-semibold">
                    {t.name
                      .split(' ')
                      .map((n) => n[0])
                      .join('')}
                  </AvatarFallback>
                </Avatar>

                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-bold text-foreground truncate">
                    {t.name}
                  </h4>
                  <p className="text-xs text-muted-foreground truncate">
                    {t.role}
                  </p>
                </div>

                {/* Stars */}
                <div className="flex gap-0.5 shrink-0">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-3.5 w-3.5 text-amber-400 fill-amber-400"
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between mt-5">
        {/* Prev */}
        {/* <motion.button
          onClick={() => go(-1)}
          className="w-9 h-9 rounded-full glass border border-border/50 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          aria-label="Previous testimonial"
        >
          <ChevronLeft className="h-4 w-4" />
        </motion.button> */}

        {/* Dots */}
        {/* <div className="flex gap-1.5">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setDirection(i > current ? 1 : -1);
                setCurrent(i);
              }}
              aria-label={`Go to testimonial ${i + 1}`}
              className={`rounded-full transition-all duration-300 ${
                i === current
                  ? 'w-5 h-2 bg-foreground'
                  : 'w-2 h-2 bg-muted-foreground/30 hover:bg-muted-foreground/60'
              }`}
            />
          ))}
        </div> */}

        {/* Next */}
        {/* <motion.button
          onClick={() => go(1)}
          className="w-9 h-9 rounded-full glass border border-border/50 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          aria-label="Next testimonial"
        >
          <ChevronRight className="h-4 w-4" />
        </motion.button> */}
      </div>
    </div>
  );
}
