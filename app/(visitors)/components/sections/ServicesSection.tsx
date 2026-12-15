'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Database, Globe, Palette, Rocket, Server, Smartphone } from 'lucide-react';
import Image from 'next/image';
import { STUDIES } from '@/lib/masterpieces';
import StudySides from '@/app/(visitors)/components/art/StudySides';
import ChapterHeading from '@/app/(visitors)/components/art/ChapterHeading';
import Doodle, { Annotation, type DoodleShape } from '@/app/(visitors)/components/art/Doodle';

const services: {
  title: string;
  description: string;
  tags: string[];
  icon: React.ReactNode;
  color: string;
  shape: DoodleShape;
  note: string;
}[] = [
  {
    title: 'Web Development',
    description: 'Creating responsive, modern websites and web applications using the latest technologies and best practices.',
    tags: ['React', 'Next.js', 'TypeScript'],
    icon: <Globe className="h-full w-full" strokeWidth={1.5} />,
    color: '#b8f55a',
    shape: 'star',
    note: 'most asked for',
  },
  {
    title: 'Mobile Development',
    description: 'Building native and cross-platform mobile applications for iOS and Android with seamless user experiences.',
    tags: ['iOS', 'Android', 'Cross-platform'],
    icon: <Smartphone className="h-full w-full" strokeWidth={1.5} />,
    color: '#7cc8ff',
    shape: 'spiral',
    note: 'fits in your pocket',
  },
  {
    title: 'UI/UX Design',
    description: 'Designing intuitive and engaging user interfaces and experiences that delight users and drive conversions.',
    tags: ['Figma', 'Prototyping', 'Design systems'],
    icon: <Palette className="h-full w-full" strokeWidth={1.5} />,
    color: '#ff7ac2',
    shape: 'heart',
    note: 'the fun part',
  },
  {
    title: 'Backend Development',
    description: 'Developing robust and scalable server-side applications, REST APIs, and microservices with security in mind.',
    tags: ['Node.js', 'Python', 'Java', 'REST APIs'],
    icon: <Server className="h-full w-full" strokeWidth={1.5} />,
    color: '#ffa94d',
    shape: 'zigzag',
    note: 'the engine room',
  },
  {
    title: 'Database Design',
    description: 'Creating efficient and secure database structures for optimal data management and query performance.',
    tags: ['Data modelling', 'Query performance', 'Security'],
    icon: <Database className="h-full w-full" strokeWidth={1.5} />,
    color: '#a98bff',
    shape: 'circle',
    note: 'tidy data',
  },
  {
    title: 'DevOps & Deployment',
    description: 'Setting up CI/CD pipelines and managing cloud infrastructure for seamless, reliable deployment.',
    tags: ['CI/CD', 'Cloud', 'Deployment'],
    icon: <Rocket className="h-full w-full" strokeWidth={1.5} />,
    color: '#ffd84d',
    shape: 'burst',
    note: 'ship it!',
  },
];

/**
 * Chapter 03 — stacking cards. Each service is a full-colour card that sticks
 * near the top; as the next one slides over it, the card underneath shrinks,
 * tilts and dims, so scrolling feels like dealing a deck.
 */
export default function ServicesSection() {
  const stack = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const root = stack.current;
    if (!root) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    // Which card is on top: drives the pencil studies in the side margins.
    const watchers = gsap.utils.toArray<HTMLElement>(root.querySelectorAll('[data-service-card]')).map((card, i) =>
      ScrollTrigger.create({
        trigger: card,
        start: 'top 60%',
        onEnter: () => setActive(i),
        onLeaveBack: () => setActive(Math.max(0, i - 1)),
      }),
    );

    media.add('(prefers-reduced-motion: no-preference)', () => {
      const cards = gsap.utils.toArray<HTMLElement>(root.querySelectorAll('[data-service-card]'));
      cards.forEach((card, i) => {
        const inner = card.querySelector<HTMLElement>('[data-service-inner]');
        const shade = card.querySelector<HTMLElement>('[data-service-shade]');
        const next = cards[i + 1];

        // Arrive: content rises in as the card slides up.
        gsap.from(card.querySelectorAll('[data-rise]'), {
          yPercent: 60,
          opacity: 0,
          stagger: 0.06,
          ease: 'power3.out',
          scrollTrigger: { trigger: card, start: 'top 85%', end: 'top 35%', scrub: 0.6 },
        });

        // Leave: the next card covers this one, which falls back into the deck.
        if (!next || !inner) return;
        gsap.to(inner, {
          scale: 0.88 + i * 0.012,
          rotate: i % 2 ? 2.5 : -2.5,
          ease: 'none',
          scrollTrigger: { trigger: next, start: 'top bottom', end: 'top 14%', scrub: true },
        });
        if (shade) {
          gsap.to(shade, {
            opacity: 0.55,
            ease: 'none',
            scrollTrigger: { trigger: next, start: 'top 60%', end: 'top 14%', scrub: true },
          });
        }
      });
    });

    return () => {
      watchers.forEach((w) => w.kill());
      media.revert();
    };
  }, []);

  return (
    <section id="services" className="relative py-24 md:py-32">
      <div className="container relative z-10 mx-auto px-4">
        <ChapterHeading
          index="03"
          eyebrow="What I do"
          title="Services"
          description="End-to-end product work, from interface design to the systems behind it, built to be fast, accessible and easy to grow."
        />

        <div className="relative">
        <StudySides active={active} accent={services[active].color} />
        <ol ref={stack} className="relative mx-auto max-w-6xl">
          {services.map((service, i) => (
            <li
              key={service.title}
              data-service-card
              className="sticky mb-[12vh] last:mb-0"
              style={{ top: `calc(12vh + ${i * 14}px)` }}
            >
              <div
                data-service-inner
                className="relative origin-top overflow-hidden rounded-[2rem] text-[#111322] shadow-[0_-20px_60px_rgba(0,0,0,0.35)] will-change-transform"
                style={{ background: service.color }}
              >
                {/* grain + doodles = printed-poster feel */}
                <span aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.12] [background-image:radial-gradient(#111322_1px,transparent_1px)] [background-size:14px_14px]" />
                <span data-service-shade aria-hidden className="pointer-events-none absolute inset-0 z-20 bg-[#0b0b0d] opacity-0" />

                {/* narrower screens: the card carries its own pencil study (wide screens pin them in the margins) */}
                <figure aria-hidden className="pointer-events-none absolute right-[clamp(8.5rem,12vw,11rem)] top-8 z-10 hidden w-[clamp(6rem,8.5vw,8rem)] rotate-3 rounded-lg bg-[#0b0b0d] p-2 pb-2 shadow-[0_18px_40px_-16px_rgba(0,0,0,0.6)] lg:block min-[1600px]:hidden">
                  <Image src={STUDIES[i * 2].src} alt="" width={STUDIES[i * 2].w} height={STUDIES[i * 2].h} sizes="192px" className="block h-auto w-full" />
                  <figcaption className="mt-1.5 truncate font-mono text-[8px] uppercase tracking-[0.16em] text-white/60">
                    {STUDIES[i * 2].title}
                  </figcaption>
                </figure>

                <div className="relative grid min-h-[62vh] content-between gap-6 p-7 md:grid-cols-12 md:gap-x-8 md:p-12">
                  {/* number + icon */}
                  <div className="flex items-start justify-between md:col-span-12">
                    <span data-rise className="font-display text-[clamp(4rem,10vw,9rem)] leading-[0.8]" style={{ WebkitTextStroke: '2px #111322', color: 'transparent' }}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span data-rise className="relative h-16 w-16 md:h-24 md:w-24">
                      {service.icon}
                      <Doodle shape={service.shape} color="#111322" weight={2.5} className="absolute -right-6 -top-6 h-12 w-12" delay={0.2} />
                    </span>
                  </div>

                  {/* title + copy */}
                  <div className="md:col-span-12 md:self-end">
                    <h3 data-rise className="font-display uppercase leading-[0.95] text-[clamp(1.75rem,5vw,4.8rem)]">
                      {service.title}
                    </h3>
                    <Doodle shape="squiggle" color="#111322" weight={3} className="mt-2 h-5 w-48" delay={0.3} />
                  </div>
                  <p data-rise className="font-art text-lg font-semibold leading-snug md:col-span-6 md:text-xl">
                    {service.description}
                  </p>
                  <div className="flex flex-col gap-6 md:col-span-5 md:col-start-8">
                    <ul data-rise className="flex flex-wrap gap-2">
                      {service.tags.map((tag) => (
                        <li key={tag} className="rounded-full border-2 border-[#111322] px-3 py-1 font-art text-sm font-bold">
                          {tag}
                        </li>
                      ))}
                    </ul>
                    <div data-rise className="flex flex-wrap items-center justify-between gap-4">
                      <Link
                        href="/services"
                        className="group inline-flex items-center gap-2 rounded-full bg-[#111322] px-5 py-3 font-art text-sm font-bold uppercase tracking-[0.08em] text-white transition-transform duration-300 hover:-rotate-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111322]"
                      >
                        Explore {service.title.split(' ')[0]}
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
                      </Link>
                      <Annotation color="#111322" arrow="left" rotate={-5}>
                        {service.note}
                      </Annotation>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ol>
        </div>
      </div>
    </section>
  );
}
