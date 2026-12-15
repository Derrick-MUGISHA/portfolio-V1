'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Search } from 'lucide-react';
import { motion, useReducedMotion, useTransform } from 'framer-motion';
import { useScrollProgress } from '@/hooks/use-scroll-progress';
import PageHead from '@/app/(visitors)/components/art/PageHead';
import FooterSection from '@/app/(visitors)/components/sections/FooterSection';
import { blogPosts } from './data';
import Arrow from '@/app/(visitors)/components/art/Arrow';

export default function BlogPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const listRef = useRef<HTMLDivElement>(null);

  // GSAP — staggered entrance for post cards as they scroll into view
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-post-card]').forEach((el) => {
        gsap.fromTo(
          el,
          { autoAlpha: 0, y: 32 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.6,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 90%' },
          },
        );
      });
    }, list);

    return () => ctx.revert();
  }, [searchQuery]);

  const filteredPosts = blogPosts.filter(
    (post) =>
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags.some((tag) =>
        tag.toLowerCase().includes(searchQuery.toLowerCase()),
      ) ||
      post.category.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const categories = Array.from(
    new Set(blogPosts.map((post) => post.category)),
  );
  const allTags = Array.from(new Set(blogPosts.flatMap((post) => post.tags)));

  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  const VIOLET = '#a98bff';
  const reduce = useReducedMotion();
  // featured image: wipes open, then drifts slower than the page
  const featRef = useRef<HTMLAnchorElement>(null);
  const featP = useScrollProgress(featRef, ['start end', 'end start']);
  const featY = useTransform(featP, [0, 1], reduce ? ['0%', '0%'] : ['-8%', '8%']);
  const featClip = useTransform(
    featP,
    [0, 0.32],
    reduce ? ['inset(0% 0% 0% 0% round 28px)', 'inset(0% 0% 0% 0% round 28px)'] : ['inset(0% 100% 0% 0% round 28px)', 'inset(0% 0% 0% 0% round 28px)'],
  );
  const [featured, ...rest] = filteredPosts;
  const sorted = [...blogPosts].sort((a, b) => +new Date(b.date) - +new Date(a.date));

  return (
    <div className="relative min-h-screen w-full">
      <main className="pb-24" style={{ '--accent': VIOLET } as React.CSSProperties}>
        <PageHead
          variant="masthead"
          index="05"
          eyebrow="Journal"
          title="The Blog"
          description="Notes and tutorials on building for the web: interfaces, backends and the craft in between."
          study={2}
          meta={[`${blogPosts.length} articles`, `${categories.length} topics`, `Latest · ${formatDate(sorted[0].date)}`]}
        />

        <div className="mx-auto max-w-[1700px] px-4 md:px-8">
          {/* search + topics */}
          <div className="mb-14 grid gap-8 lg:grid-cols-12 lg:items-end">
            <label className="relative block lg:col-span-5">
              <span className="sr-only">Search articles</span>
              <Search aria-hidden className="absolute left-0 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by title, tag or topic"
                className="w-full border-0 border-b-2 border-border bg-transparent py-3 pl-8 font-art text-lg text-foreground placeholder:text-muted-foreground/60 focus:border-[var(--accent)] focus:outline-hidden focus:ring-0"
              />
            </label>
            <div className="flex flex-wrap gap-2 lg:col-span-7 lg:justify-end">
              {['All', ...categories].map((cat) => {
                const on = cat === 'All' ? searchQuery === '' : searchQuery === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setSearchQuery(cat === 'All' ? '' : cat)}
                    className={`inline-flex items-center gap-2 rounded-full border-2 px-4 py-2 font-art text-sm font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${
                      on ? 'border-[var(--accent)] bg-[var(--accent)] text-[#111322]' : 'border-border text-foreground/80 hover:border-foreground/60'
                    }`}
                  >
                    {cat}
                    <span className="font-mono text-[11px] tabular-nums opacity-60">
                      {cat === 'All' ? blogPosts.length : blogPosts.filter((p) => p.category === cat).length}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div ref={listRef}>
            {featured ? (
              <>
                {/* featured: the first match, big */}
                <Link
                  ref={featRef}
                  href={`/blog/${featured.id}`}
                  className="group mb-16 grid gap-8 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-8 lg:grid-cols-12 lg:items-end"
                >
                  <motion.div
                    style={{ clipPath: featClip }}
                    className="relative aspect-[16/10] overflow-hidden rounded-[1.75rem] bg-black lg:col-span-7"
                  >
                    <motion.img style={{ y: featY, scale: 1.18 }} src={featured.image} alt="" className="absolute inset-0 h-full w-full object-cover" />
                    <span className="absolute left-4 top-4 rounded-full bg-[var(--accent)] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#111322]">
                      Featured · {featured.category}
                    </span>
                  </motion.div>
                  <div className="lg:col-span-5">
                    <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-muted-foreground">
                      {formatDate(featured.date)} · {featured.readTime}
                    </p>
                    <h2 className="mt-4 font-display text-[clamp(1.5rem,2.4vw,2.4rem)] uppercase leading-[1.22] text-foreground">
                      {featured.title}
                    </h2>
                    <p className="mt-4 max-w-xl font-art text-lg leading-relaxed text-foreground/75">{featured.excerpt}</p>
                    <span className="mt-6 inline-flex items-center gap-2 font-art text-sm font-bold uppercase tracking-[0.12em] text-foreground">
                      Read the article <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1"><Arrow dir="right" /></span>
                    </span>
                  </div>
                </Link>

                {/* the rest: numbered rows. Hovering one lights it and opens its picture
                    in its own slot, so nothing ever covers the words. */}
                <ol className="group/list relative border-t border-border/70">
                  {rest.map((post, i) => (
                    <motion.li
                      key={post.id}
                      initial={{ opacity: 0, y: reduce ? 0 : 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-40px' }}
                      transition={{ duration: 0.7, delay: (i % 4) * 0.06, ease: [0.22, 1, 0.36, 1] }}
                      className="group relative border-b border-border/70 transition-opacity duration-500 [@media(hover:hover)]:group-hover/list:opacity-45 [@media(hover:hover)]:hover:!opacity-100"
                    >
                      <Link
                        href={`/blog/${post.id}`}
                        className="grid items-center gap-x-8 gap-y-3 py-8 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 md:grid-cols-12"
                      >
                        <span className="font-mono text-sm tabular-nums text-foreground/50 transition-colors duration-300 group-hover:text-[var(--accent)] md:col-span-1">
                          {String(i + 2).padStart(2, '0')}
                        </span>
                        <div className="md:col-span-6">
                          <h3 className="font-art text-[clamp(1.25rem,2vw,1.85rem)] font-bold leading-snug text-foreground">{post.title}</h3>
                          <p className="mt-3 line-clamp-2 max-w-2xl font-art text-[15px] leading-relaxed text-foreground/75">{post.excerpt}</p>
                        </div>
                        <div aria-hidden className="hidden md:col-span-3 md:block">
                          <div className="relative ml-auto aspect-[16/10] w-full max-w-[15rem] overflow-hidden rounded-xl [clip-path:inset(0_0_0_100%_round_12px)] transition-[clip-path] duration-700 ease-studio group-hover:[clip-path:inset(0_0_0_0_round_12px)] group-focus-visible:[clip-path:inset(0_0_0_0_round_12px)]">
                            <img src={post.image} alt="" loading="lazy" className="absolute inset-0 h-full w-full scale-110 object-cover transition-transform duration-700 group-hover:scale-100" />
                          </div>
                        </div>
                        <div className="flex items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.18em] text-foreground/65 md:col-span-2 md:flex-col md:items-end md:justify-center">
                          <span>{post.category}</span>
                          <span className="flex items-center gap-2">
                            {post.readTime}
                            <span aria-hidden className="inline-block text-[var(--accent)] transition-transform duration-300 group-hover:translate-x-1"><Arrow dir="right" /></span>
                          </span>
                        </div>
                      </Link>
                      <span aria-hidden className="pointer-events-none absolute bottom-[-1px] left-0 h-px w-full origin-left scale-x-0 bg-[var(--accent)] transition-transform duration-700 ease-studio group-hover:scale-x-100" />
                    </motion.li>
                  ))}
                </ol>
              </>
            ) : (
              <div className="border-y border-border/70 py-20 text-center">
                <p className="font-art text-lg text-foreground/70">Nothing matches “{searchQuery}”.</p>
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="mt-6 rounded-full border-2 border-border px-5 py-2 font-art text-sm font-bold text-foreground hover:border-foreground/60"
                >
                  Clear the search
                </button>
              </div>
            )}
          </div>

          {/* tags + author */}
          <div className="mt-20 grid gap-10 border-t border-border/70 pt-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.24em] text-muted-foreground">Tags</p>
              <div className="flex flex-wrap gap-x-4 gap-y-2">
                {allTags.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setSearchQuery(tag)}
                    className="font-art text-sm text-foreground/70 underline-offset-4 transition-colors hover:text-[var(--accent)] hover:underline"
                  >
                    #{tag}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex items-start gap-4 lg:col-span-5">
              <img
                src="https://clone-15su.onrender.com/images/IMG-20231225-WA0019-removebg-preview__1_-removebg-preview.png"
                alt=""
                className="h-14 w-14 shrink-0 rounded-full bg-[#efe7d6] object-cover"
              />
              <div>
                <p className="font-display text-xl uppercase text-foreground">Derrick Mugisha</p>
                <p className="mt-1 font-art text-sm leading-relaxed text-foreground/70">
                  Full-stack developer writing about web development, design patterns and what I learn shipping real products.
                </p>
                <Link href="/about" className="mt-3 inline-block font-art text-sm font-bold text-foreground underline-offset-4 hover:underline">
                  More about me <Arrow dir="right" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
      <FooterSection />
    </div>
  );
}
