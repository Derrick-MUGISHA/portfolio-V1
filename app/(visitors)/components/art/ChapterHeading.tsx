'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { Annotation, chapterColor } from './Doodle';
import Rule from '@/app/(visitors)/components/art/Rule';


interface ChapterHeadingProps {
  /** Two-digit chapter number, e.g. "01". */
  index: string;
  /** Small label on the rule line, e.g. "What I do". */
  eyebrow: string;
  title: string;
  description?: string;
  /** Handwritten margin note; defaults per chapter, `false` to hide. */
  note?: string | false;
  /** `h1` for a page title (inner pages), `h2` for a home chapter. */
  as?: 'h1' | 'h2';
  /** `page` sets the title larger, for the top of an inner page. */
  size?: 'chapter' | 'page';
}

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Editorial section header: numbered rule line, oversized display title that
 * rises word by word out of a mask, and a short description set to the side.
 */
export default function ChapterHeading({ index, eyebrow, title, description, note, as = 'h2', size = 'chapter' }: ChapterHeadingProps) {
  const Title = as === 'h1' ? motion.h1 : motion.h2;
  const reduce = useReducedMotion();
  const words = title.split(' ');
  const color = chapterColor(index);
  // headings stay clean: no default handwritten note, only an explicit one
  const noteText = typeof note === 'string' ? note : null;

  return (
    <header className="scroll-skew relative mb-14 md:mb-20 [&_*::selection]:bg-[var(--accent)] [&_*::selection]:text-[#111322]" style={{ '--accent': color } as React.CSSProperties}>
      <div className="flex items-center gap-4 font-art text-sm font-semibold uppercase tracking-[0.18em]">
        <span className="rounded-full px-3 py-1 tabular-nums text-[#111322]" style={{ background: color }}>{index}</span>
        <Rule color={color} />
        <span data-ink style={{ color }}>{eyebrow}</span>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-end">
        <Title
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className={`relative font-display uppercase leading-[1.05] text-foreground ${size === 'page' ? 'text-[clamp(2.6rem,8vw,8rem)] lg:col-span-12' : 'text-[clamp(2.1rem,5.6vw,5.5rem)] lg:col-span-8'}`}
        >
          <span className="sr-only">{title}</span>
          <span aria-hidden>
            {words.map((word, i) => (
              <span key={`${word}-${i}`} className="-ml-[0.12em] mr-[0.18em] inline-block overflow-hidden pb-[0.14em] pl-[0.12em] pr-[0.12em] pt-[0.12em] align-bottom last:mr-0">
                {/* Observe the heading, not the words: words start clipped by their mask. */}
                <motion.span
                  className="inline-block"
                  style={i === words.length - 1 && words.length > 1 ? { color } : undefined}
                  variants={{
                    hidden: { y: reduce ? 0 : '110%' },
                    show: { y: 0, transition: { duration: 0.9, delay: i * 0.08, ease } },
                  }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </span>
        </Title>
        {description && (
          <motion.p
            initial={{ opacity: 0, y: reduce ? 0 : 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: 0.25, ease }}
            className={`max-w-md font-art text-lg font-medium leading-snug text-foreground/80 ${size === 'page' ? 'lg:col-span-6 md:text-xl' : 'lg:col-span-4 lg:justify-self-end'}`}
          >
            {description}
          </motion.p>
        )}
        {noteText && (
          <Annotation color={color} arrow="left" className="lg:col-span-12 lg:-mt-2 lg:ml-[28%]" rotate={-5}>
            {noteText}
          </Annotation>
        )}
      </div>
    </header>
  );
}
