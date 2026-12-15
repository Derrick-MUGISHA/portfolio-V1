'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { useParallax } from '@/hooks/use-parallax';
import { testimonials } from '@/app/(visitors)/components/testimonial-carousel';
import { MASTERPIECES, type Masterpiece } from '@/lib/masterpieces';
import { Star } from 'lucide-react';

/**
 * Testimonials hung salon-style: each quote is a framed letter between
 * public-domain master paintings, every piece with a museum wall label.
 * Frames drift at different speeds (data-speed) and swing in on arrival.
 */

const art = (title: string) => MASTERPIECES.find((m) => m.title === title) as Masterpiece;

type Piece =
  | { kind: 'quote'; index: number; area: string; speed: number; tilt: number }
  | { kind: 'art'; art: Masterpiece; area: string; speed: number; tilt: number; ratio: string };

// 12-column salon hang; `area` is the tailwind placement at lg and up
const HANG: Piece[] = [
  { kind: 'art', art: art('The Great Wave off Kanagawa'), area: 'lg:col-span-4 lg:mt-10', speed: 10, tilt: -1.5, ratio: 'aspect-[3/2]' },
  { kind: 'quote', index: 0, area: 'lg:col-span-5', speed: -4, tilt: 0.8 },
  { kind: 'art', art: art('Girl with a Pearl Earring'), area: 'lg:col-span-3 lg:mt-24', speed: 14, tilt: 1.5, ratio: 'aspect-[4/5]' },
  { kind: 'quote', index: 1, area: 'lg:col-span-5 lg:-mt-10', speed: 6, tilt: -1 },
  { kind: 'art', art: art('The Kiss'), area: 'lg:col-span-3 lg:mt-6', speed: -8, tilt: 0.5, ratio: 'aspect-square' },
  { kind: 'quote', index: 2, area: 'lg:col-span-4 lg:mt-16', speed: 8, tilt: 1.2 },
  { kind: 'art', art: art('Wanderer above the Sea of Fog'), area: 'lg:col-span-3 lg:-mt-6', speed: -10, tilt: -1.2, ratio: 'aspect-[3/4]' },
  { kind: 'quote', index: 3, area: 'lg:col-span-6 lg:mt-4', speed: 4, tilt: -0.6 },
  { kind: 'art', art: art('Impression, Sunrise'), area: 'lg:col-span-3 lg:mt-20', speed: 12, tilt: 1, ratio: 'aspect-[4/3]' },
];

function Label({ title, lines }: { title: React.ReactNode; lines: string[] }) {
  return (
    <div className="mt-4 w-fit max-w-full bg-[#f4efe4] px-3 py-2 text-[#2a241c] shadow-[0_6px_14px_-6px_rgba(0,0,0,0.6)]">
      <p className="font-art text-[13px] font-bold leading-tight">{title}</p>
      {lines.map((line) => (
        <p key={line} className="text-[11px] leading-snug text-[#5c5244]">
          {line}
        </p>
      ))}
    </div>
  );
}

export default function TestimonialWall() {
  const wall = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  useParallax(wall);

  return (
    <div
      ref={wall}
      className="relative overflow-hidden rounded-[2rem] px-5 py-14 md:px-10 md:py-20"
      style={{
        // a warm gallery wall with a soft picture-light falloff
        background:
          'radial-gradient(70% 55% at 50% 0%, rgba(255,228,180,0.10), transparent 70%), linear-gradient(180deg, #24201c, #1a1714)',
      }}
    >
      <ul className="grid grid-cols-1 gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-y-16">
        {HANG.map((piece, i) => (
          <li key={i} data-speed={piece.speed} className={`${piece.area} will-change-transform`}>
            <motion.figure
              initial={reduce ? false : { opacity: 0, y: 40, rotate: piece.tilt * 4 }}
              whileInView={{ opacity: 1, y: 0, rotate: piece.tilt }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: (i % 3) * 0.08 }}
              className="origin-top"
            >
              {/* the hanging wire */}
              <svg aria-hidden viewBox="0 0 100 14" preserveAspectRatio="none" className="mx-auto mb-1 h-4 w-1/2 opacity-40">
                <path d="M2 14 L50 1 L98 14" stroke="#d8c7a3" strokeWidth="0.8" fill="none" />
              </svg>

              {piece.kind === 'art' ? (
                <>
                  <div className="bg-[#1b140c] p-2.5 shadow-[0_30px_50px_-20px_rgba(0,0,0,0.9)] ring-1 ring-[#b89a5a]/60 md:p-3">
                    <div className={`relative ${piece.ratio} overflow-hidden`} style={{ background: piece.art.tone }}>
                      <Image
                        src={piece.art.src}
                        alt={`${piece.art.title} by ${piece.art.artist}`}
                        fill
                        sizes="(min-width:1024px) 30vw, (min-width:640px) 50vw, 100vw"
                        className="object-cover"
                        style={{ objectPosition: piece.art.focus }}
                      />
                    </div>
                  </div>
                  <Label title={<i>{piece.art.title}</i>} lines={[`${piece.art.artist}, ${piece.art.year}`, `${piece.art.medium} · public domain`]} />
                </>
              ) : (
                (() => {
                  const t = testimonials[piece.index];
                  if (!t) return null;
                  return (
                    <>
                      <blockquote className="relative bg-[#b89a5a] p-2 shadow-[0_30px_50px_-20px_rgba(0,0,0,0.9)] md:p-2.5">
                        <div className="bg-[#f6f0e3] px-6 py-7 text-[#231d15] md:px-8 md:py-9">
                          <span aria-hidden className="block font-display text-5xl leading-[0.6] text-[#b89a5a]">“</span>
                          <p className="mt-2 font-art text-[clamp(1rem,1.25vw,1.2rem)] font-semibold leading-relaxed">{t.content}</p>
                          <footer className="mt-6 flex items-end justify-between gap-4 border-t border-[#231d15]/15 pt-4">
                            <span>
                              <span className="block font-hand text-2xl font-bold leading-none">{t.name}</span>
                              <span className="mt-1 block text-xs text-[#5c5244]">{t.role}</span>
                            </span>
                            <span role="img" aria-label={`${t.rating} out of 5`} className="flex shrink-0 gap-0.5 text-[#a8833a]">
                              {Array.from({ length: t.rating }, (_, k) => (
                                <Star key={k} aria-hidden className="h-3.5 w-3.5 fill-current" strokeWidth={0} />
                              ))}
                            </span>
                          </footer>
                        </div>
                      </blockquote>
                      <Label title={`Kind words, No. ${String(piece.index + 1).padStart(2, '0')}`} lines={[`${t.name}, ${t.role}`]} />
                    </>
                  );
                })()
              )}
            </motion.figure>
          </li>
        ))}
      </ul>
    </div>
  );
}
