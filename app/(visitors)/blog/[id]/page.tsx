'use client';

import { useEffect, useRef, useState, use } from 'react';
import Link from 'next/link';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Bookmark, Share2, ThumbsUp } from 'lucide-react';
import {
  Terminal,
  TypingAnimation,
  AnimatedSpan,
} from '@/components/ui/terminal';
import FooterSection from '@/app/(visitors)/components/sections/FooterSection';
import { blogPosts, getPostById, type ContentBlock } from '../data';
import Rule from '@/app/(visitors)/components/art/Rule';
import Arrow from '@/app/(visitors)/components/art/Arrow';

const author = {
  name: 'DERRICK MUGISHA',
  avatar:
    'https://clone-15su.onrender.com/images/IMG-20231225-WA0019-removebg-preview__1_-removebg-preview.png',
  bio: 'Full Stack Developer specializing in React and Node.js. Passionate about creating beautiful, responsive web applications.',
};

function BlockRenderer({ block }: { block: ContentBlock }) {
  if (block.type === 'h2') {
    return (
      <h2 className="mb-5 mt-14 font-display text-[clamp(1.4rem,2.4vw,2rem)] uppercase leading-[1.25] text-foreground">
        {block.text}
      </h2>
    );
  }

  if (block.type === 'p') {
    return (
      <p className="mb-6 font-art text-[1.08rem] leading-[1.85] text-foreground/80 md:text-lg">
        {block.text}
      </p>
    );
  }

  // Terminal block — commands type out, code and output fade in sequence
  return (
    <div className="my-6">
      <Terminal className="w-full max-w-none max-h-none rounded-2xl border-white/15 bg-[#0a0a0c]">
        {block.lines.map((line, i) =>
          line.kind === 'cmd' ? (
            <TypingAnimation key={i} duration={20} className="text-green-400">
              {`$ ${line.text}`}
            </TypingAnimation>
          ) : (
            <AnimatedSpan
              key={i}
              className={
                line.kind === 'out' ? 'text-white/50' : 'text-white/90'
              }
            >
              {line.text || ' '}
            </AnimatedSpan>
          ),
        )}
      </Terminal>
    </div>
  );
}

export default function BlogPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const [liked, setLiked] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  const [shared, setShared] = useState(false);
  const articleRef = useRef<HTMLDivElement>(null);

  const resolvedParams = use(params);
  const post = getPostById(resolvedParams.id);

  // GSAP — each content block fades up as it enters the viewport
  useEffect(() => {
    const article = articleRef.current;
    if (!article || !post) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-blog-block]').forEach((el) => {
        gsap.fromTo(
          el,
          { autoAlpha: 0, y: 24 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.55,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 90%' },
          },
        );
      });
    }, article);

    return () => ctx.revert();
  }, [post]);

  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  if (!post) {
    return (
      <div className="relative min-h-screen w-full">
        <main className="mx-auto max-w-3xl px-4 pb-32 pt-40 text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-muted-foreground">Journal · 404</p>
          <h1 className="mt-6 font-display text-[clamp(2.2rem,6vw,4.5rem)] uppercase leading-[1.15] text-foreground">Post not found</h1>
          <p className="mt-4 font-art text-lg text-foreground/70">This article doesn&apos;t exist, or it has been taken down.</p>
          <Link href="/blog" className="mt-8 inline-flex rounded-full bg-foreground px-6 py-3 font-art text-sm font-bold uppercase tracking-[0.12em] text-background">
            Browse all posts
          </Link>
        </main>
        <FooterSection />
      </div>
    );
  }

  const relatedPosts = [
    ...blogPosts.filter(
      (p) => p.id !== post.id && p.category === post.category,
    ),
    ...blogPosts.filter(
      (p) => p.id !== post.id && p.category !== post.category,
    ),
  ].slice(0, 2);

  const VIOLET = '#a98bff';
  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) await navigator.share({ title: post.title, url });
      else await navigator.clipboard.writeText(url);
      setShared(true);
      setTimeout(() => setShared(false), 2000);
    } catch {
      /* the visitor closed the share sheet */
    }
  };
  const action =
    'inline-flex items-center gap-2 rounded-full border-2 px-4 py-2 font-art text-sm font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2';

  return (
    <div className="relative min-h-screen w-full">
      <main className="pb-24" style={{ '--accent': VIOLET } as React.CSSProperties}>
        <header className="mx-auto max-w-[1700px] px-4 pt-32 md:px-8 md:pt-40">
          <p className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.24em]">
            <span style={{ color: VIOLET }}>{post.category}</span>
            <Rule color={VIOLET} className="max-w-[10rem]" />
          </p>
          <h1 className="mt-10 max-w-6xl font-display text-[clamp(1.9rem,4.4vw,4.2rem)] uppercase leading-[1.2] text-foreground">
            {post.title}
          </h1>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-border/60 pt-5 font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
            <span className="flex items-center gap-3 normal-case tracking-normal">
              <img src={author.avatar} alt="" className="h-8 w-8 rounded-full bg-[#efe7d6] object-cover" />
              <span className="font-art text-sm font-semibold text-foreground">Derrick Mugisha</span>
            </span>
            <span>{formatDate(post.date)}</span>
            <span>{post.readTime}</span>
            <span style={{ color: VIOLET }}>{post.category}</span>
          </div>
        </header>

        <figure className="mx-auto mt-10 max-w-[1700px] px-4 md:px-8">
          <div className="relative aspect-[21/9] overflow-hidden rounded-[2rem] bg-black">
            <img src={post.image} alt="" className="absolute inset-0 h-full w-full object-cover" />
          </div>
        </figure>

        <div className="mx-auto mt-14 grid max-w-[1700px] gap-12 px-4 md:px-8 lg:grid-cols-12">
          <aside className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-32 space-y-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-muted-foreground">In this article</p>
              <ol className="space-y-3">
                {post.content
                  .filter((b): b is Extract<ContentBlock, { type: 'h2' }> => b.type === 'h2')
                  .map((b, i) => (
                    <li key={b.text} className="flex gap-3 font-art text-sm leading-snug text-foreground/70">
                      <span className="font-mono text-muted-foreground">{String(i + 1).padStart(2, '0')}</span>
                      {b.text}
                    </li>
                  ))}
              </ol>
            </div>
          </aside>

          <article className="min-w-0 lg:col-span-7">
            <div ref={articleRef}>
              {post.content.map((block, i) => (
                <div key={i} data-blog-block>
                  <BlockRenderer block={block} />
                </div>
              ))}
            </div>

            <div className="mt-12 flex flex-wrap gap-x-4 gap-y-2 border-t border-border/70 pt-8">
              {post.tags.map((tag) => (
                <Link key={tag} href="/blog" className="font-art text-sm text-foreground/70 hover:text-[var(--accent)]">
                  #{tag}
                </Link>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                aria-pressed={liked}
                onClick={() => setLiked(!liked)}
                className={`${action} ${liked ? 'border-[var(--accent)] bg-[var(--accent)] text-[#111322]' : 'border-border text-foreground/80 hover:border-foreground/60'}`}
              >
                <ThumbsUp className="h-4 w-4" /> {liked ? 'Liked' : 'Like'}
              </button>
              <button
                type="button"
                aria-pressed={bookmarked}
                onClick={() => setBookmarked(!bookmarked)}
                className={`${action} ${bookmarked ? 'border-[var(--accent)] bg-[var(--accent)] text-[#111322]' : 'border-border text-foreground/80 hover:border-foreground/60'}`}
              >
                <Bookmark className="h-4 w-4" /> {bookmarked ? 'Saved' : 'Save'}
              </button>
              <button type="button" onClick={share} className={`${action} border-border text-foreground/80 hover:border-foreground/60`}>
                <Share2 className="h-4 w-4" /> {shared ? 'Link copied' : 'Share'}
              </button>
            </div>
          </article>
        </div>

        {relatedPosts.length > 0 && (
          <section className="mx-auto mt-24 max-w-[1700px] px-4 md:px-8">
            <div className="mb-8 flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.24em]">
              <span style={{ color: VIOLET }}>Keep reading</span>
              <Rule color={VIOLET} />
              <Link href="/blog" className="text-muted-foreground hover:text-foreground">All articles <Arrow dir="right" /></Link>
            </div>
            <div className="grid gap-8 md:grid-cols-2">
              {relatedPosts.map((related) => (
                <Link key={related.id} href={`/blog/${related.id}`} className="group block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
                  <div className="relative aspect-[16/9] overflow-hidden rounded-[1.5rem] bg-black">
                    <img src={related.image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                  </div>
                  <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                    {related.category} · {formatDate(related.date)}
                  </p>
                  <h3 className="mt-2 font-art text-xl font-bold leading-snug text-foreground transition-colors group-hover:text-[var(--accent)]">{related.title}</h3>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
      <FooterSection />
    </div>
  );
}
