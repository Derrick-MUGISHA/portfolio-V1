'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Calendar, Clock, Search, ChevronRight } from 'lucide-react';
import { Button } from '@/app/(visitors)/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/app/(visitors)/components/ui/card';
import { Badge } from '@/app/(visitors)/components/ui/badge';
import { Input } from '@/app/(visitors)/components/ui/input';
import { DemoOne } from '@/app/(visitors)/components/Newbg';
import BlogScene from '@/app/(visitors)/components/blog-scene';
import FooterSection from '@/app/(visitors)/components/sections/FooterSection';
import { blogPosts } from './data';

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

  return (
    <div className="relative min-h-screen w-full">
      {/* Full Screen Background */}
      <div className="fixed inset-0 w-full h-full -z-10 brightness-[1.6]">
        <DemoOne />
      </div>
      <BlogScene />

      <main className="pt-28 pb-12">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-16"
            >
              <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
                  Blog
                </h1>
                <p className="text-xl text-white/70 max-w-3xl mx-auto">
                  Thoughts, insights, and tutorials on web development, design,
                  and technology.
                  <span className="block mt-2 text-white/50 font-mono text-base">
                    {`// console.log("Welcome to my digital garden");`}
                  </span>
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-2">
                  <div className="relative mb-8">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/50" />
                    <Input
                      type="text"
                      placeholder="Search articles by title, tag, or category..."
                      className="pl-10 bg-white/5 border-white/10 text-white"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>

                  <div ref={listRef} className="space-y-8">
                    {filteredPosts.length > 0 ? (
                      filteredPosts.map((post) => (
                        <div key={post.id} data-post-card>
                          <Card className="bg-black/60 backdrop-blur-sm border border-white/10 overflow-hidden hover:border-white/30 transition-all duration-300">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                              <div className="md:col-span-1">
                                <Link
                                  href={`/blog/${post.id}`}
                                  className="block h-48 md:h-full relative group"
                                >
                                  <img
                                    src={post.image}
                                    alt={post.title}
                                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                  />
                                  <div className="absolute top-2 left-2">
                                    <Badge className="bg-black/60 text-white border-none">
                                      {post.category}
                                    </Badge>
                                  </div>
                                </Link>
                              </div>
                              <div className="md:col-span-2 p-6">
                                <CardHeader className="p-0 pb-4">
                                  <CardTitle className="text-white text-xl">
                                    <Link
                                      href={`/blog/${post.id}`}
                                      className="hover:text-white/70 transition-colors"
                                    >
                                      {post.title}
                                    </Link>
                                  </CardTitle>
                                  <CardDescription className="text-white/70 mt-2 flex items-center space-x-4">
                                    <span className="flex items-center">
                                      <Calendar className="mr-1 h-4 w-4" />
                                      {formatDate(post.date)}
                                    </span>
                                    <span className="flex items-center">
                                      <Clock className="mr-1 h-4 w-4" />
                                      {post.readTime}
                                    </span>
                                  </CardDescription>
                                </CardHeader>
                                <CardContent className="p-0 pb-4">
                                  <p className="text-white/80">
                                    {post.excerpt}
                                  </p>
                                  <div className="flex flex-wrap gap-2 mt-4">
                                    {post.tags.map((tag) => (
                                      <Badge
                                        key={tag}
                                        variant="outline"
                                        className="text-white/80 border-white/20"
                                      >
                                        {tag}
                                      </Badge>
                                    ))}
                                  </div>
                                </CardContent>
                                <CardFooter className="p-0">
                                  <Button
                                    asChild
                                    variant="ghost"
                                    className="text-white hover:text-white/70 p-0"
                                  >
                                    <Link
                                      href={`/blog/${post.id}`}
                                      className="flex items-center"
                                    >
                                      Read More
                                      <ChevronRight className="ml-1 h-4 w-4" />
                                    </Link>
                                  </Button>
                                </CardFooter>
                              </div>
                            </div>
                          </Card>
                        </div>
                      ))
                    ) : (
                      <div className="text-center py-12 text-white/70">
                        <p>No articles found matching your search criteria.</p>
                        <Button
                          variant="outline"
                          className="mt-4 text-white border-white/20 hover:bg-white/10"
                          onClick={() => setSearchQuery('')}
                        >
                          Clear Search
                        </Button>
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-8">
                  <Card className="bg-black/60 backdrop-blur-sm border border-white/10">
                    <CardHeader>
                      <CardTitle className="text-white">Categories</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        {categories.map((category) => (
                          <Button
                            key={category}
                            variant="ghost"
                            className="w-full justify-start text-white/80 hover:text-white hover:bg-white/10"
                            onClick={() => setSearchQuery(category)}
                          >
                            {category}
                            <Badge className="ml-auto bg-white/10 hover:bg-white/20">
                              {
                                blogPosts.filter(
                                  (post) => post.category === category,
                                ).length
                              }
                            </Badge>
                          </Button>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-black/60 backdrop-blur-sm border border-white/10">
                    <CardHeader>
                      <CardTitle className="text-white">Popular Tags</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-2">
                        {allTags.map((tag) => (
                          <Badge
                            key={tag}
                            variant="outline"
                            className="text-white/80 border-white/20 cursor-pointer hover:bg-white/10"
                            onClick={() => setSearchQuery(tag)}
                          >
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-black/60 backdrop-blur-sm border border-white/10">
                    <CardHeader>
                      <CardTitle className="text-white">
                        About the Author
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center space-x-4">
                        <div className="w-16 h-16 rounded-full overflow-hidden">
                          <img
                            src="https://clone-15su.onrender.com/images/IMG-20231225-WA0019-removebg-preview__1_-removebg-preview.png"
                            alt="Derrick Mugisha"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div>
                          <h3 className="text-white font-medium">
                            DERRICK MUGISHA
                          </h3>
                          <p className="text-white/70 text-sm">
                            Full Stack Developer
                          </p>
                        </div>
                      </div>
                      <p className="text-white/80">
                        I write about web development, design patterns, and the
                        latest in tech. Follow along for insights and tutorials.
                      </p>
                      <Button
                        asChild
                        variant="outline"
                        className="w-full text-white border-white/20 hover:bg-white/10"
                      >
                        <Link href="/about">More About Me</Link>
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </main>
      <FooterSection />
    </div>
  );
}
