'use client';

import { useEffect, useRef, useState, use } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Calendar,
  Clock,
  Tag,
  Share2,
  Bookmark,
  MessageSquare,
  ThumbsUp,
} from 'lucide-react';
import { Button } from '@/app/(visitors)/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/app/(visitors)/components/ui/card';
import { Badge } from '@/app/(visitors)/components/ui/badge';
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@/app/(visitors)/components/ui/avatar';
import { Separator } from '@/app/(visitors)/components/ui/separator';
import {
  Terminal,
  TypingAnimation,
  AnimatedSpan,
} from '@/components/ui/terminal';
import { DemoOne } from '@/app/(visitors)/components/Newbg';
import BlogScene from '@/app/(visitors)/components/blog-scene';
import FooterSection from '@/app/(visitors)/components/sections/FooterSection';
import { blogPosts, getPostById, type ContentBlock } from '../data';

const author = {
  name: 'DERRICK MUGISHA',
  avatar:
    'https://clone-15su.onrender.com/images/IMG-20231225-WA0019-removebg-preview__1_-removebg-preview.png',
  bio: 'Full Stack Developer specializing in React and Node.js. Passionate about creating beautiful, responsive web applications.',
};

function BlockRenderer({ block }: { block: ContentBlock }) {
  if (block.type === 'h2') {
    return (
      <h2 className="text-2xl md:text-3xl font-bold text-white mt-12 mb-5">
        {block.text}
      </h2>
    );
  }

  if (block.type === 'p') {
    return (
      <p className="text-base md:text-lg text-white/80 leading-8 mb-6">
        {block.text}
      </p>
    );
  }

  // Terminal block — commands type out, code and output fade in sequence
  return (
    <div className="my-6">
      <Terminal className="w-full max-w-none max-h-none bg-[#0a0a0c] border-white/15">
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
        <div className="fixed inset-0 w-full h-full -z-10 brightness-[1.6]">
          <DemoOne />
        </div>
        <div className="container mx-auto px-4 pt-32">
          <div className="text-center py-12 text-white/70">
            <h2 className="text-2xl font-bold text-white mb-4">
              Post Not Found
            </h2>
            <p>
              The blog post you're looking for doesn't exist or has been
              removed.
            </p>
            <Button
              asChild
              variant="outline"
              className="mt-4 text-white border-white/20 hover:bg-white/10"
            >
              <Link href="/blog">Browse All Posts</Link>
            </Button>
          </div>
        </div>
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

  return (
    <div className="relative min-h-screen w-full">
      {/* Full Screen Background */}
      <div className="fixed inset-0 w-full h-full -z-10 brightness-[1.6]">
        <DemoOne />
      </div>
      <BlogScene />

      <main className="pt-28 pb-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-16"
            >
              <div className="mb-8 text-center">
                <Badge className="mb-4 bg-white/10 text-white hover:bg-white/20">
                  {post.category}
                </Badge>
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
                  {post.title}
                </h1>
                <div className="flex items-center justify-center space-x-4 text-white/70">
                  <span className="flex items-center">
                    <Calendar className="mr-1 h-4 w-4" />
                    {formatDate(post.date)}
                  </span>
                  <span className="flex items-center">
                    <Clock className="mr-1 h-4 w-4" />
                    {post.readTime}
                  </span>
                </div>
              </div>

              <div className="mb-8 rounded-xl overflow-hidden border border-white/15">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-auto max-h-[420px] object-cover"
                />
              </div>

              <div className="flex items-center space-x-4 mb-10">
                <Avatar>
                  <AvatarImage src={author.avatar} alt={author.name} />
                  <AvatarFallback>{author.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-medium text-white">{author.name}</div>
                  <div className="text-sm text-white/70">{author.bio}</div>
                </div>
              </div>

              <div ref={articleRef} className="mb-8">
                {post.content.map((block, i) => (
                  <div key={i} data-blog-block>
                    <BlockRenderer block={block} />
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-2 mb-8">
                {post.tags.map((tag) => (
                  <Badge
                    key={tag}
                    variant="outline"
                    className="text-white/80 border-white/20"
                  >
                    <Tag className="mr-1 h-4 w-4" />
                    {tag}
                  </Badge>
                ))}
              </div>

              <Separator className="bg-white/10 my-8" />

              <div className="flex justify-between items-center">
                <div className="flex space-x-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    className={`flex items-center gap-2 ${liked ? 'text-white' : 'text-white/70'}`}
                    onClick={() => setLiked(!liked)}
                  >
                    <ThumbsUp className="h-4 w-4" />
                    {liked ? 'Liked' : 'Like'}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="flex items-center gap-2 text-white/70"
                  >
                    <MessageSquare className="h-4 w-4" />
                    Comment
                  </Button>
                </div>
                <div className="flex space-x-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    className={`flex items-center gap-2 ${bookmarked ? 'text-white' : 'text-white/70'}`}
                    onClick={() => setBookmarked(!bookmarked)}
                  >
                    <Bookmark className="h-4 w-4" />
                    {bookmarked ? 'Saved' : 'Save'}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="flex items-center gap-2 text-white/70"
                  >
                    <Share2 className="h-4 w-4" />
                    Share
                  </Button>
                </div>
              </div>

              <Separator className="bg-white/10 my-8" />

              <Card className="bg-black/60 backdrop-blur-sm border border-white/10">
                <CardHeader>
                  <CardTitle className="text-white">Related Posts</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {relatedPosts.map((related) => (
                      <Link
                        key={related.id}
                        href={`/blog/${related.id}`}
                        className="group"
                      >
                        <div className="flex items-start space-x-4">
                          <div className="w-16 h-16 rounded overflow-hidden flex-shrink-0">
                            <img
                              src={related.image}
                              alt={related.title}
                              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                            />
                          </div>
                          <div>
                            <h3 className="font-medium text-white group-hover:text-white/70 transition-colors line-clamp-2">
                              {related.title}
                            </h3>
                            <p className="text-sm text-white/70">
                              {formatDate(related.date)}
                            </p>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </main>
      <FooterSection />
    </div>
  );
}
