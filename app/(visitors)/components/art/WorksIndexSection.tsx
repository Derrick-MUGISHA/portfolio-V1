'use client';

import Link from 'next/link';
import { showcase } from '@/lib/showcase';
import ChapterHeading from '@/app/(visitors)/components/art/ChapterHeading';
import Arrow from '@/app/(visitors)/components/art/Arrow';

/**
 * Chapter 02 — numbered index of selected work. On pointer devices the
 * project image follows the cursor (rendered by the WebGL stage via
 * `data-gl-reveal`); on touch each row shows its thumbnail inline.
 */
export default function WorksIndexSection() {
  return (
    <section id="work" className="relative py-24 md:py-32">
      <div className="container mx-auto px-4">
        <ChapterHeading
          index="02"
          eyebrow="Selected work"
          title="Built to Be Used"
          description="Platforms, products and websites shipped for startups, non-profits and the open-source community."
        />

        <ol className="scroll-skew group/list border-b border-border">
          {showcase.map((item, i) => (
            <li key={item.id}>
              <Link
                href={`/project/${item.id}`}
                data-gl-reveal={item.image}
                className="group grid grid-cols-12 items-center gap-x-4 border-t border-border py-6 transition-opacity duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground md:py-8 [@media(hover:hover)]:group-hover/list:opacity-35 [@media(hover:hover)]:hover:!opacity-100"
              >
                <span className="col-span-2 font-mono text-xs tabular-nums text-muted-foreground md:col-span-1">
                  ({String(i + 1).padStart(2, '0')})
                </span>
                <span className="col-span-9 font-display uppercase leading-[1.05] text-[clamp(1.5rem,4.2vw,4rem)] text-foreground transition-transform duration-500 ease-out group-hover:translate-x-3 md:col-span-7">
                  {item.title}
                </span>
                <span className="hidden font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground md:col-span-3 md:block">
                  {item.category}
                </span>
                <span
                  aria-hidden
                  className="col-span-1 justify-self-end text-xl text-foreground transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                >
                  <Arrow />
                </span>
                <img
                  src={item.image}
                  alt=""
                  loading="lazy"
                  className="col-span-12 mt-5 aspect-[16/10] w-full object-cover [@media(hover:hover)]:hidden"
                />
              </Link>
            </li>
          ))}
        </ol>

        <div className="mt-12 flex justify-end">
          <Link href="/work" className="art-link font-display text-2xl uppercase text-foreground">
            All projects <span className="arrow"><Arrow /></span>
          </Link>
        </div>
      </div>
    </section>
  );
}
