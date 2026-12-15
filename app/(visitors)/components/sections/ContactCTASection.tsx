'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useParallax } from '@/hooks/use-parallax';
import { tattoo, SKETCHES } from '@/lib/masterpieces';
import Rule from '@/app/(visitors)/components/art/Rule';

const ease = [0.22, 1, 0.36, 1] as const;

// "Design for a Flying Machine": an idea on paper, waiting to be built
const PLATE = tattoo(SKETCHES.findIndex((s) => s.title === 'Design for a Flying Machine'));

const STEPS = [
  { n: '01', title: 'Tell me the idea', body: 'Your product, your users, your timeline. Rough notes are fine.' },
  { n: '02', title: 'Get a clear plan', body: 'I reply within a day with next steps, scope and a proposal.' },
  { n: '03', title: 'We build it', body: 'Design, code and launch, with progress you can see every week.' },
];

export default function ContactCTASection() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  useParallax(ref);

  const rise = (delay = 0) => ({
    initial: { opacity: 0, y: reduce ? 0 : 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-60px' },
    transition: { duration: 0.8, delay, ease },
  });

  return (
    <section ref={ref} aria-labelledby="contact-title" className="relative overflow-hidden py-28 md:py-36">
      <div className="mx-auto max-w-[1500px] px-4 md:px-8">
        <div className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
          <span className="tabular-nums text-foreground">(07)</span>
          <Rule color="#5dffb3" />
          <span className="flex items-center gap-2 text-foreground/75">
            <span aria-hidden className="inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            Available for new projects
          </span>
        </div>

        <div className="mt-14 grid items-center gap-12 lg:grid-cols-12">
          {/* statement */}
          <div className="lg:col-span-7">
            <h2 id="contact-title" className="font-display uppercase text-foreground">
              <motion.span {...rise(0)} className="block text-[clamp(2.4rem,6.2vw,6.6rem)] leading-[1.28]">
                Have an idea?
              </motion.span>
              <motion.span {...rise(0.12)} className="mt-4 block text-[clamp(1.8rem,4.4vw,4.6rem)] leading-[1.28] text-outline">
                Let&apos;s build it.
              </motion.span>
            </h2>

            <motion.div {...rise(0.25)} className="mt-12 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 rounded-full bg-foreground px-8 py-4 text-sm font-semibold uppercase tracking-[0.15em] text-background transition-transform duration-300 hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
              >
                Start a project
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/work"
                className="rounded-full border border-border px-8 py-4 text-sm font-semibold uppercase tracking-[0.15em] text-foreground transition-colors hover:bg-foreground hover:text-background focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
              >
                See the work
              </Link>
            </motion.div>
          </div>

          {/* the plate */}
          <motion.figure {...rise(0.15)} className="relative mx-auto w-full max-w-md lg:col-span-5">
            <div data-speed="-8" className="will-change-transform">
              <div className="rotate-[2deg] bg-[#f4ead7] p-3 shadow-[0_40px_70px_-30px_rgba(0,0,0,0.9)] ring-1 ring-black/10">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={PLATE.src}
                    alt={`${PLATE.title} by ${PLATE.artist}, as tattoo flash`}
                    fill
                    sizes="(min-width:1024px) 30vw, 90vw"
                    className="object-cover"
                    style={{ objectPosition: PLATE.focus }}
                  />
                </div>
                <figcaption className="flex items-baseline justify-between gap-4 border-t border-[#141010]/15 px-1 pt-3 text-[#141010]">
                  <span className="font-art text-sm font-bold">Every build starts as a sketch.</span>
                  <span className="shrink-0 text-[11px] text-[#5c5244]">
                    after {PLATE.artist.replace(' da Vinci', '')}, {PLATE.year}
                  </span>
                </figcaption>
              </div>
            </div>
          </motion.figure>
        </div>

        {/* how it goes */}
        <ol className="mt-20 grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-3">
          {STEPS.map((step, i) => (
            <motion.li key={step.n} {...rise(0.1 * i)} className="bg-background p-6 md:p-8">
              <span className="font-mono text-xs tracking-[0.2em] text-foreground/50">{step.n}</span>
              <h3 className="mt-3 font-art text-xl font-bold text-foreground">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
