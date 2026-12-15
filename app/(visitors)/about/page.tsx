'use client';

import { useScrollProgress } from '@/hooks/use-scroll-progress';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion, useTransform, type MotionValue } from 'framer-motion';
import { IconCloud } from '@/components/ui/icon-cloud';
import ChapterHeading from '@/app/(visitors)/components/art/ChapterHeading';
import TechIcon from '@/app/(visitors)/components/art/TechIcon';
import FooterSection from '@/app/(visitors)/components/sections/FooterSection';
import { STUDIES } from '@/lib/masterpieces';
import Rule from '@/app/(visitors)/components/art/Rule';
import Arrow from '@/app/(visitors)/components/art/Arrow';

const storyImages = [
  {
    src: 'https://clone-15su.onrender.com/images/IMG-20231225-WA0019-removebg-preview__1_-removebg-preview.png',
    alt: 'Me during a coding session',
    caption:
      'Deep in the zone, debugging a particularly tricky recursive function.',
  },
  {
    src: 'https://res.cloudinary.com/dvl1iht4u/image/upload/f_auto,q_auto,w_1600,c_limit/v1750875742/IMG_20250622_160124_375_vgbjus.jpg',
    alt: 'Speaking at the VidariPay conference',
    caption: 'Sharing my insights on my work at VidariPay, 2025.',
  },
  {
    src: 'https://res.cloudinary.com/dvl1iht4u/image/upload/f_auto,q_auto,w_1600,c_limit/v1750875741/Snapchat-1742999027_kri1xv.jpg',
    alt: 'My working space',
    caption:
      'My workspace where the magic happens, coffee, code, and creativity.',
  },
  {
    src: 'https://res.cloudinary.com/dvl1iht4u/image/upload/f_auto,q_auto,w_1600,c_limit/v1750876131/Snapchat-272213231_i0ghvp.jpg',
    alt: 'Kigali corner',
    caption: 'Where ideas come to life, coding in the heart of Kigali.',
  },
  {
    src: 'https://res.cloudinary.com/dvl1iht4u/image/upload/f_auto,q_auto,w_1600,c_limit/v1750876541/Snapchat-1388004638_grkyes.jpg',
    alt: 'VidariPay team',
    caption:
      'Proud to be part of VidariPay, revolutionizing digital payments in Africa.',
  },
  {
    src: 'https://res.cloudinary.com/dvl1iht4u/image/upload/f_auto,q_auto,w_1600,c_limit/v1751402101/IMG_2194.JPEG_fouw7g.jpg',
    alt: 'Conference speech',
    caption: 'On stage, my speech at the VidariPay conference.',
  },
];

// Studies as points in time — grounded in real certifications and programs
const studies = [
  {
    year: '2020',
    title: 'Responsive Web Design',
    place: 'freeCodeCamp',
    description:
      'The first structured step of the journey: HTML, CSS, and the discipline of building pages that work on every screen. Roughly 300 hours of hands-on work.',
    image:
      'https://i.postimg.cc/C56qwhtF/www-freecodecamp-org-certification-MUGISHA-Derrick-responsive-web-design.png',
  },
  {
    year: '2021',
    title: 'JavaScript Algorithms & Data Structures',
    place: 'freeCodeCamp',
    description:
      'Going deeper than syntax, learning how to think in algorithms, structure data, and solve problems before writing a single line.',
    image:
      'https://i.postimg.cc/XJsZgNnw/www-freecodecamp-org-certification-MUGISHA-Derrick-javascript-algorithms-and-data-structures-v8.png',
  },
  {
    year: '2021',
    title: 'Digital Skills Certificate',
    place: 'Rwanda Education Board',
    description:
      'National recognition of digital competency, the foundation that opened the door to everything that followed.',
    image: 'https://i.postimg.cc/sDhFYncX/0479290133-MD.png',
  },
  {
    year: '2022',
    title: 'Web Development Bootcamp',
    place: 'SheCanCode',
    description:
      'Twelve intensive weeks of web development fundamentals: UI/UX design, HTML, CSS, JavaScript, and shipping real projects with a real team.',
    image: 'https://i.postimg.cc/gkVp9S67/Derrick-MUGISHA.png',
  },
  {
    year: '2025',
    title: 'Full-Stack Development Intern',
    place: 'Codveda Technologies',
    description:
      'Putting it all together in production: frontend and backend work across diverse projects, APIs, database performance, and robust, user-friendly solutions.',
    image: 'https://i.postimg.cc/BncDhf9V/internship-offer-letter.png',
  },
];

const funFacts = [
  'I once debugged a production issue while on a roller coaster. Talk about debugging under pressure!',
  "My first computer had less processing power than today's smart toasters. It took 5 minutes to load Minesweeper.",
  "I've written so many lines of code that if printed, they would stretch from my desk to the coffee machine and back 42 times.",
  "I name my development branches after sci-fi characters. My team knows when I'm working on something complex when they see a pull request from 'HAL9000'.",
  'I have a rubber duck named Quackers that has helped me solve more bugs than Stack Overflow.',
  'My personal record for consecutive hours coding is 18. My personal record for consecutive hours debugging a single issue is also 18. Coincidence? I think not.',
  'I can type at 120 WPM, but only when writing code. Ask me to type normal English and I suddenly forget how keyboards work.',
];

// All languages & tools shown in the icon cloud (simpleicons slugs)
const techs = [
  { name: 'JavaScript', slug: 'javascript' },
  { name: 'TypeScript', slug: 'typescript' },
  { name: 'React', slug: 'react' },
  { name: 'Next.js', slug: 'nextdotjs' },
  { name: 'Three.js', slug: 'threedotjs' },
  { name: 'Tailwind CSS', slug: 'tailwindcss' },
  { name: 'Framer Motion', slug: 'framer' },
  { name: 'Redux', slug: 'redux' },
  { name: 'SASS', slug: 'sass' },
  { name: 'HTML', slug: 'html5' },
  { name: 'CSS', slug: 'css' },
  { name: 'Node.js', slug: 'nodedotjs' },
  { name: 'Express', slug: 'express' },
  { name: 'MongoDB', slug: 'mongodb' },
  { name: 'PostgreSQL', slug: 'postgresql' },
  { name: 'Firebase', slug: 'firebase' },
  { name: 'GraphQL', slug: 'graphql' },
  { name: 'Python', slug: 'python' },
  { name: 'Java', slug: 'openjdk' },
  { name: 'Git', slug: 'git' },
  { name: 'GitHub', slug: 'github' },
  { name: 'Docker', slug: 'docker' },
  { name: 'Vercel', slug: 'vercel' },
  { name: 'Jest', slug: 'jest' },
  { name: 'Webpack', slug: 'webpack' },
  { name: 'Figma', slug: 'figma' },
];

const ORANGE = '#ffa94d';
const ease = [0.22, 1, 0.36, 1] as const;

/** Scroll ranges must sit inside 0..1 and only go up (the browser rejects anything else). */
const span = (...xs: number[]) => {
  const out: number[] = [];
  xs.forEach((x, i) => {
    const v = Math.min(1, Math.max(0, x));
    out.push(i === 0 ? v : Math.max(v, out[i - 1] + 0.0001));
  });
  return out;
};

const CHAPTERS = [
  {
    label: 'The beginning',
    text: "My journey in tech began at 16, when I took apart my first computer, much to my parents' dismay. Putting it back together taught me the lesson that still drives me: nothing about technology is magic. It can all be understood, and it can all be built.",
    photos: [0, 2, 3],
  },
  {
    label: 'The craft',
    text: 'Curiosity became a craft. Today I work across the entire stack: pixel-perfect frontends with React and Three.js, and backend systems in Node.js that stay reliable under real traffic. Every project sharpens the same goal: software that makes a difference.',
    photos: [1, 5, 4],
  },
  {
    label: 'Beyond the code',
    text: "Away from the keyboard you'll find me hiking, experimenting in the kitchen, or lost in a good sci-fi novel. The best solutions rarely come from staring at the screen longer.",
    photos: [3, 1, 2],
  },
];

/* ── 1 · Opening: portrait grows out of a circle while the title splits ── */
function Opening() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const scrollYProgress = useScrollProgress(ref, ['start start', 'end end']);
  const p = scrollYProgress;
  const clip = useTransform(p, [0, 0.6], ['circle(14% at 50% 52%)', 'circle(75% at 50% 52%)']);
  const leftX = useTransform(p, [0, 0.55], ['0vw', '-60vw']);
  const rightX = useTransform(p, [0, 0.55], ['0vw', '60vw']);
  const artY = useTransform(p, [0, 1], ['10%', '-20%']);
  const artO = useTransform(p, [0, 0.3, 0.7], [0.15, 0.45, 0]);
  const captionO = useTransform(p, [0.6, 0.8], [0, 1]);
  const photoScale = useTransform(p, [0, 1], [1.25, 1]);
  const wanderer = STUDIES[8];

  if (reduce) {
    return (
      <section className="mx-auto max-w-[1700px] px-4 pb-16 pt-32 md:px-8">
        <h1 className="font-display text-[clamp(3rem,12vw,11rem)] uppercase leading-[1.08] text-foreground">
          About <span style={{ color: ORANGE }}>me</span>
        </h1>
        <p className="mt-6 max-w-2xl font-art text-xl leading-snug text-foreground/80">
          Full-stack developer and UI/UX designer in Kigali. I build products people can trust, from the interface down to the server.
        </p>
      </section>
    );
  }

  return (
    <section ref={ref} className="relative h-[260svh]">
      <h1 className="sr-only">About me</h1>
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <motion.div aria-hidden style={{ y: artY, opacity: artO }} className="absolute inset-0 flex items-center justify-center">
          <div className="relative h-[90svh] w-[min(90vw,70svh)]">
            <Image src={wanderer.src} alt="" fill sizes="70vh" priority className="object-contain" />
          </div>
        </motion.div>

        <motion.div style={{ clipPath: clip }} className="absolute inset-0">
          <motion.img
            src="https://res.cloudinary.com/dvl1iht4u/image/upload/f_auto,q_auto,w_1600,c_limit/v1750875742/IMG_20250622_160124_375_vgbjus.jpg"
            alt="Derrick Mugisha speaking at the VidariPay conference"
            style={{ scale: photoScale }}
            className="h-full w-full object-cover grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/30" />
        </motion.div>

        <div aria-hidden className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-[2vh] font-display uppercase leading-none text-[clamp(3.6rem,18.5vw,17rem)] md:flex-row md:gap-[3vw] md:text-[clamp(4rem,16vw,17rem)]">
          <motion.span style={{ x: leftX }} className="text-foreground mix-blend-difference">About</motion.span>
          <motion.span style={{ x: rightX, color: ORANGE }}>Me</motion.span>
        </div>

        <div className="absolute left-0 right-0 top-28 mx-auto flex max-w-[1700px] items-center gap-4 px-4 font-mono text-[11px] uppercase tracking-[0.24em] md:px-8">
          <span style={{ color: ORANGE }}>My story</span>
          <Rule color={ORANGE} />
          <span className="rounded-full px-3 py-1 font-art text-sm font-semibold text-[#111322]" style={{ background: ORANGE }}>04</span>
        </div>

        <motion.div style={{ opacity: captionO }} className="absolute inset-x-0 bottom-0 mx-auto grid max-w-[1700px] gap-6 px-4 pb-12 md:grid-cols-12 md:px-8">
          <p className="font-display text-[clamp(2rem,4.5vw,4.4rem)] uppercase leading-[1.12] text-white md:col-span-7">Derrick Mugisha</p>
          <p className="font-art text-lg leading-snug text-white/85 md:col-span-5 md:self-end">
            Full-stack developer and UI/UX designer in Kigali. I build products people can trust, from the interface down to the server.
          </p>
        </motion.div>

        <p className="absolute bottom-6 left-1/2 -translate-x-1/2 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Scroll · the story unfolds</p>
      </div>
    </section>
  );
}

/* ── 2 · The story: one pinned stage, chapters light up word by word ── */
function Word({ progress, range, children }: { progress: MotionValue<number>; range: [number, number]; children: string }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <motion.span style={{ opacity }} className="mr-[0.28em] inline-block">
      {children}
    </motion.span>
  );
}

function Chapter({ progress, index, total }: { progress: MotionValue<number>; index: number; total: number }) {
  const ch = CHAPTERS[index];
  const a = index / total;
  const b = (index + 1) / total;
  // strictly one chapter at a time: out over the last 4% of its slot, in over the first 4% of the next
  const opacity = useTransform(progress, span(a, a + 0.04, b - 0.04, b), index === 0 ? [1, 1, 1, 0] : index === total - 1 ? [0, 1, 1, 1] : [0, 1, 1, 0]);
  const y = useTransform(progress, span(a, a + 0.04, b - 0.04, b), index === 0 ? ['0%', '0%', '0%', '-6%'] : ['8%', '0%', '0%', index === total - 1 ? '0%' : '-6%']);
  const words = ch.text.split(' ');
  const start = a + 0.04;
  const reach = (b - a) * 0.75;
  return (
    <motion.div style={{ opacity, y }} className="absolute inset-0 grid items-center gap-10 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <p className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.24em]">
          <span style={{ color: ORANGE }}>Chapter {String(index + 1).padStart(2, '0')}</span>
          <Rule color={ORANGE} className="max-w-[7rem]" />
          <span className="text-muted-foreground">{ch.label}</span>
        </p>
        <p className="mt-8 font-art text-[clamp(1.5rem,2.8vw,2.7rem)] font-semibold leading-[1.3] text-foreground">
          {words.map((w, i) => (
            <Word key={i} progress={progress} range={span(start + (i / words.length) * reach, start + ((i + 1) / words.length) * reach) as [number, number]}>
              {w}
            </Word>
          ))}
        </p>
      </div>
      <div className="relative hidden h-[60svh] lg:col-span-5 lg:block">
        {ch.photos.map((pi, k) => (
          <Photo key={pi} progress={progress} at={a + (k / 3) * (b - a) * 0.7} k={k} src={storyImages[pi].src} alt={storyImages[pi].alt} />
        ))}
      </div>
    </motion.div>
  );
}

function Photo({ progress, at, k, src, alt }: { progress: MotionValue<number>; at: number; k: number; src: string; alt: string }) {
  const rot = [-8, 5, -2][k];
  const x = useTransform(progress, span(at - 0.03, at + 0.03), [`${(k - 1) * 30 + 40}%`, `${(k - 1) * 14}%`]);
  const r = useTransform(progress, span(at - 0.03, at + 0.03), [rot * 3, rot]);
  const o = useTransform(progress, span(at - 0.03, at + 0.01), [0, 1]);
  return (
    <motion.figure style={{ x, rotate: r, opacity: o, top: `${k * 12}%` }} className="absolute left-[12%] w-[62%] bg-[#efe7d6] p-2 pb-8 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.9)]">
      <img src={src} alt={alt} loading="lazy" className="aspect-[4/5] w-full object-cover" />
      <figcaption className="absolute bottom-2 left-3 font-mono text-[9px] uppercase tracking-[0.16em] text-[#3a352c]">{alt}</figcaption>
    </motion.figure>
  );
}

function Story() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const scrollYProgress = useScrollProgress(ref, ['start start', 'end end']);

  if (reduce) {
    return (
      <section className="mx-auto max-w-4xl space-y-16 px-4 py-24 md:px-8">
        {CHAPTERS.map((ch, i) => (
          <div key={ch.label}>
            <p className="font-mono text-[11px] uppercase tracking-[0.24em]" style={{ color: ORANGE }}>Chapter {String(i + 1).padStart(2, '0')} · {ch.label}</p>
            <p className="mt-6 font-art text-2xl font-semibold leading-snug text-foreground">{ch.text}</p>
          </div>
        ))}
      </section>
    );
  }

  return (
    <section ref={ref} aria-label="My story" className="relative h-[420svh]">
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden">
        <div className="relative mx-auto h-[70svh] w-full max-w-[1700px] px-4 md:px-8">
          {CHAPTERS.map((_, i) => (
            <Chapter key={i} progress={scrollYProgress} index={i} total={CHAPTERS.length} />
          ))}
        </div>
        <div className="mx-auto mt-6 flex w-full max-w-[1700px] items-center gap-4 px-4 font-mono text-[10px] uppercase tracking-[0.24em] text-muted-foreground md:px-8">
          <span>01</span>
          <Rule color={ORANGE} progress={scrollYProgress} />
          <span>03</span>
        </div>
      </div>
    </section>
  );
}

/* ── 3 · Studies: a pinned timeline that moves sideways ── */
function Timeline() {
  const ref = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);
  const reduce = useReducedMotion();
  const scrollYProgress = useScrollProgress(ref, ['start start', 'end end']);
  const x = useTransform(scrollYProgress, [0, 1], [0, -dist]);

  useLayoutEffect(() => {
    const measure = () => {
      if (track.current) setDist(Math.max(0, track.current.scrollWidth - window.innerWidth));
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  const cards = studies.map((study, index) => (
    <article key={`${study.year}-${study.title}`} className="flex w-[min(82vw,440px)] shrink-0 flex-col">
      <span className="font-display text-[clamp(4rem,8vw,7rem)] leading-[1.1]" style={{ WebkitTextStroke: `2px ${ORANGE}`, color: 'transparent' }}>
        {study.year}
      </span>
      <div className={`mt-4 bg-[#efe7d6] p-2 pb-3 shadow-[0_24px_50px_-24px_rgba(0,0,0,0.9)] ${index % 2 ? 'rotate-[1.5deg]' : '-rotate-[1.5deg]'}`}>
        <div className="relative aspect-[16/10] overflow-hidden bg-white">
          <img src={study.image} alt={study.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover object-[50%_35%]" />
        </div>
      </div>
      <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.24em]" style={{ color: ORANGE }}>
        {String(index + 1).padStart(2, '0')} · {study.place}
      </p>
      <h3 className="mt-2 font-display text-[clamp(1.3rem,2vw,1.9rem)] uppercase leading-[1.22] text-foreground">{study.title}</h3>
      <p className="mt-2 font-art text-base leading-relaxed text-foreground/70">{study.description}</p>
    </article>
  ));

  const heading = (
    <div className="flex w-[min(82vw,420px)] shrink-0 flex-col justify-center">
      <p className="font-mono text-[11px] uppercase tracking-[0.24em]" style={{ color: ORANGE }}>Studies</p>
      <h2 className="mt-4 font-display text-[clamp(2.6rem,5vw,5rem)] uppercase leading-[1.12] text-foreground">Points in time</h2>
      <p className="mt-4 font-art text-lg leading-snug text-foreground/70">Every skill has a date it was earned. Keep scrolling: the years move past.</p>
    </div>
  );

  if (reduce) {
    return (
      <section className="mx-auto max-w-[1700px] px-4 py-24 md:px-8">
        {heading}
        <div className="mt-12 grid gap-12 md:grid-cols-2 xl:grid-cols-3">{cards}</div>
      </section>
    );
  }

  return (
    <section ref={ref} style={{ height: `calc(100svh + ${dist}px)` }} className="relative">
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
        <motion.div ref={track} style={{ x }} className="flex items-start gap-16 px-4 md:gap-24 md:px-8">
          {heading}
          {cards}
          <div className="w-[10vw] shrink-0" />
        </motion.div>
      </div>
    </section>
  );
}

export default function AboutPage() {
  // Picked on the client after mount so server and client HTML always match
  const [funFact, setFunFact] = useState(funFacts[0]);
  useEffect(() => {
    setFunFact(funFacts[Math.floor(Math.random() * funFacts.length)]);
  }, []);
  const adam = STUDIES[5];

  return (
    <div className="relative min-h-screen w-full">
      <main>
        <Opening />
        <Story />
        <Timeline />

        {/* ── Toolbox ── */}
        <section className="mx-auto max-w-[1700px] px-4 py-24 md:px-8 md:py-32">
          <ChapterHeading index="04" eyebrow="Toolbox" title="Tools of the trade" description="Languages, frameworks and tools I ship with. Drag the sphere to turn it." />
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="relative flex items-center justify-center overflow-hidden lg:col-span-6">
              <IconCloud images={techs.map((t) => `https://cdn.simpleicons.org/${t.slug}/ffffff`)} />
            </div>
            <ul className="flex flex-wrap gap-2 lg:col-span-6">
              {techs.map((t, i) => (
                <motion.li
                  key={t.name}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.025, ease }}
                  className="inline-flex items-center gap-2 rounded-full border border-border/80 px-3.5 py-2 font-art text-sm font-semibold text-foreground/85 transition-colors hover:border-foreground/60"
                >
                  <TechIcon name={t.name} className="h-4 w-4" />
                  {t.name}
                </motion.li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Off the record ── */}
        <section className="mx-auto max-w-5xl px-4 pb-24 md:px-8 md:pb-32">
          <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-muted-foreground">Off the record</p>
          <blockquote className="relative mt-6 border-l-4 pl-6 md:pl-10" style={{ borderColor: ORANGE }}>
            <p className="font-art text-[clamp(1.4rem,2.8vw,2.4rem)] font-semibold leading-snug text-foreground">{funFact}</p>
          </blockquote>
        </section>

        {/* ── Closing: the next chapter ── */}
        <section className="relative overflow-hidden border-t border-border/70">
          <div aria-hidden className="pointer-events-none absolute inset-x-0 top-1/2 mx-auto w-[min(1100px,95vw)] -translate-y-1/2 opacity-40">
            <Image src={adam.src} alt="" width={adam.w} height={adam.h} sizes="1100px" className="h-auto w-full" />
          </div>
          <div className="relative mx-auto max-w-[1700px] px-4 py-32 text-center md:px-8 md:py-44">
            <p className="font-mono text-[11px] uppercase tracking-[0.24em]" style={{ color: ORANGE }}>Chapter 04 · Not written yet</p>
            <h2 className="mx-auto mt-6 max-w-5xl font-display text-[clamp(2.4rem,7vw,7rem)] uppercase leading-[1.12] text-foreground">
              The next chapter could be <span style={{ color: ORANGE }}>yours</span>
            </h2>
            <Link
              href="/contact"
              className="mt-10 inline-flex items-center gap-3 rounded-full px-7 py-4 font-art text-sm font-bold uppercase tracking-[0.12em] text-[#111322] transition-transform duration-300 hover:-rotate-1"
              style={{ background: ORANGE }}
            >
              Start a project <span aria-hidden><Arrow dir="right" /></span>
            </Link>
            <p className="mt-10 font-mono text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
              Behind: {adam.title}, after {adam.artist}
            </p>
          </div>
        </section>
      </main>
      <FooterSection />
    </div>
  );
}
