'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { GraduationCap, Camera } from 'lucide-react';
import { Button } from '@/app/(visitors)/components/ui/button';
import { Card, CardContent } from '@/app/(visitors)/components/ui/card';
import { TextReveal } from '@/components/ui/text-reveal';
import Text3DFlip from '@/components/ui/text-3d-flip';
import { BentoCard, BentoGrid } from '@/components/ui/bento-grid';
import { IconCloud } from '@/components/ui/icon-cloud';
import TextType from '@/app/(visitors)/components/ui/TextType';
import { DemoOne } from '@/app/(visitors)/components/Newbg';
import FooterSection from '@/app/(visitors)/components/sections/FooterSection';

const storyImages = [
  {
    src: 'https://clone-15su.onrender.com/images/IMG-20231225-WA0019-removebg-preview__1_-removebg-preview.png',
    alt: 'Me during a coding session',
    caption:
      'Deep in the zone, debugging a particularly tricky recursive function.',
  },
  {
    src: 'https://res.cloudinary.com/dvl1iht4u/image/upload/v1750875742/IMG_20250622_160124_375_vgbjus.jpg',
    alt: 'Speaking at the VidariPay conference',
    caption: 'Sharing my insights on my work at VidariPay, 2025.',
  },
  {
    src: 'https://res.cloudinary.com/dvl1iht4u/image/upload/v1750875741/Snapchat-1742999027_kri1xv.jpg',
    alt: 'My working space',
    caption:
      'My workspace where the magic happens — coffee, code, and creativity.',
  },
  {
    src: 'https://res.cloudinary.com/dvl1iht4u/image/upload/v1750876131/Snapchat-272213231_i0ghvp.jpg',
    alt: 'Kigali corner',
    caption: 'Where ideas come to life — coding in the heart of Kigali.',
  },
  {
    src: 'https://res.cloudinary.com/dvl1iht4u/image/upload/v1750876541/Snapchat-1388004638_grkyes.jpg',
    alt: 'VidariPay team',
    caption:
      'Proud to be part of VidariPay, revolutionizing digital payments in Africa.',
  },
  {
    src: 'https://res.cloudinary.com/dvl1iht4u/image/upload/v1751402101/IMG_2194.JPEG_fouw7g.jpg',
    alt: 'Conference speech',
    caption: 'On stage — my speech at the VidariPay conference.',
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
      'Going deeper than syntax — learning how to think in algorithms, structure data, and solve problems before writing a single line.',
    image:
      'https://i.postimg.cc/XJsZgNnw/www-freecodecamp-org-certification-MUGISHA-Derrick-javascript-algorithms-and-data-structures-v8.png',
  },
  {
    year: '2021',
    title: 'Digital Skills Certificate',
    place: 'Rwanda Education Board',
    description:
      'National recognition of digital competency — the foundation that opened the door to everything that followed.',
    image: 'https://i.postimg.cc/sDhFYncX/0479290133-MD.png',
  },
  {
    year: '2022',
    title: 'Web Development Bootcamp',
    place: 'SheCanCode',
    description:
      'Twelve intensive weeks of web development fundamentals — UI/UX design, HTML, CSS, JavaScript, and shipping real projects with a real team.',
    image: 'https://i.postimg.cc/gkVp9S67/Derrick-MUGISHA.png',
  },
  {
    year: '2025',
    title: 'Full-Stack Development Intern',
    place: 'Codveda Technologies',
    description:
      'Putting it all together in production: frontend and backend work across diverse projects — APIs, database performance, and robust, user-friendly solutions.',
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

// A row of photo cards shown between story chapters
function PhotoRow({ indices }: { indices: number[] }) {
  return (
    <div className="container mx-auto px-4 my-8">
      <div className="max-w-6xl mx-auto">
        <BentoGrid className="grid-cols-1 md:grid-cols-3 auto-rows-[16rem]">
          {indices.map((idx) => {
            const img = storyImages[idx];
            return (
              <BentoCard
                key={img.src}
                name={img.alt}
                className="col-span-1"
                Icon={Camera}
                description={img.caption}
                href={img.src}
                cta="View photo"
                background={
                  <div className="absolute inset-0">
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                  </div>
                }
              />
            );
          })}
        </BentoGrid>
      </div>
    </div>
  );
}

export default function AboutPage() {
  // Picked on the client after mount so server and client HTML always match
  const [funFact, setFunFact] = useState(funFacts[0]);
  useEffect(() => {
    setFunFact(funFacts[Math.floor(Math.random() * funFacts.length)]);
  }, []);

  return (
    <div className="relative min-h-screen w-full">
      {/* Full Screen Background */}
      <div className="fixed inset-0 w-full h-full -z-10 brightness-[1.6]">
        <DemoOne />
      </div>

      <main className="pt-28 pb-12">
        {/* ── Opening ── */}
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto text-center mb-8"
          >
            <Text3DFlip
              as="h1"
              className="justify-center text-4xl md:text-6xl font-black text-white mb-6"
              flipTextClassName="text-white/40"
            >
              My Story
            </Text3DFlip>
            <div className="text-lg md:text-2xl font-mono text-white font-semibold min-h-[4rem] flex items-center justify-center">
              <TextType
                text={[
                  'const developer = { name: "DERRICK MUGISHA" }',
                  'developer.passion = "Building amazing digital experiences"',
                  'developer.caffeineLevel = Infinity',
                ]}
                typingSpeed={45}
                loop
              />
            </div>
            <motion.p
              animate={{ y: [0, 8, 0] }}
              transition={{
                duration: 1.8,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="mt-6 text-white/70 text-sm uppercase tracking-widest"
            >
              Scroll — the story unfolds ↓
            </motion.p>
          </motion.div>
        </div>

        {/* ── Chapter 1: The Beginning ── */}
        <TextReveal className="text-white/20 h-[150vh]">
          My journey in tech began at 16, when I disassembled my first computer
          much to my parents' dismay. Putting it back together taught me the
          lesson that still drives me: nothing about technology is magic. It can
          all be understood, and it can all be built.
        </TextReveal>

        {/* Photos between the words */}
        <PhotoRow indices={[0, 2, 3]} />

        {/* ── Chapter 2: The Craft ── */}
        <TextReveal className="text-white/20 h-[150vh]">
          Curiosity became a craft. Today I work across the entire stack
          crafting pixel-perfect frontends with React and Three.js, and
          architecting backend systems with Node.js that stay reliable under
          real traffic. Every project sharpens the same goal: software that
          makes a difference.
        </TextReveal>

        {/* Photos between the words */}
        <PhotoRow indices={[1, 5, 4]} />

        {/* ── Chapter 3: Beyond the code ── */}
        <TextReveal className="text-white/20 h-[150vh]">
          Away from the keyboard you'll find me hiking mountains, experimenting
          in the kitchen, or lost in a good sci-fi novel. Diverse experiences
          fuel creative problem-solving the best solutions rarely come from
          staring at the screen longer.
        </TextReveal>

        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {/* ── My Studies — points in time ── */}
            <div className="mt-32 mb-24">
              <div className="text-center mb-16">
                <Text3DFlip
                  as="h2"
                  className="justify-center text-3xl md:text-5xl font-black text-white mb-4"
                  flipTextClassName="text-white/40"
                >
                  My Studies
                </Text3DFlip>
                <p className="text-white/60 max-w-2xl mx-auto">
                  Every skill has a date it was earned. These are the points in
                  time that built the developer writing this page.
                </p>
              </div>

              <div className="relative">
                {/* Center line */}
                <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 md:-translate-x-px bg-gradient-to-b from-white/5 via-white/25 to-white/5" />

                <div className="space-y-16">
                  {studies.map((study, index) => (
                    <motion.div
                      key={`${study.year}-${study.title}`}
                      initial={{ opacity: 0, y: 24 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-60px' }}
                      transition={{ duration: 0.5 }}
                      className={`relative flex flex-col md:flex-row items-start gap-6 ${
                        index % 2 === 0 ? 'md:flex-row-reverse' : ''
                      }`}
                    >
                      {/* Point on the line */}
                      <div className="absolute left-6 md:left-1/2 -translate-x-1/2 top-2 z-10 flex flex-col items-center">
                        <span className="w-4 h-4 rounded-full bg-white ring-4 ring-white/20" />
                      </div>

                      {/* Year marker */}
                      <div
                        className={`hidden md:flex w-[calc(50%-40px)] ${
                          index % 2 === 0
                            ? 'justify-start pl-12'
                            : 'justify-end pr-12'
                        } pt-1`}
                      >
                        <span className="font-mono text-5xl font-black text-white/25 select-none">
                          {study.year}
                        </span>
                      </div>

                      {/* Card */}
                      <div className="w-[calc(100%-3.5rem)] md:w-[calc(50%-40px)] ml-14 md:ml-0">
                        <div
                          className="rounded-2xl border border-white/15 overflow-hidden"
                          style={{ backgroundColor: 'rgb(10, 10, 12)' }}
                        >
                          <div className="relative h-40">
                            <img
                              src={study.image}
                              alt={study.title}
                              className="absolute inset-0 w-full h-full object-cover object-top"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0c] to-transparent" />
                            <span className="md:hidden absolute top-3 right-3 font-mono text-sm font-bold text-white bg-black/60 px-2.5 py-1 rounded-full border border-white/15">
                              {study.year}
                            </span>
                          </div>
                          <div className="p-5">
                            <div className="flex items-center gap-2 text-white/50 text-xs uppercase tracking-widest mb-2">
                              <GraduationCap className="h-4 w-4" />
                              {study.place}
                            </div>
                            <h3 className="text-lg font-bold text-white mb-2">
                              {study.title}
                            </h3>
                            <p className="text-sm text-white/70 leading-relaxed">
                              {study.description}
                            </p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* ── Tech stack — interactive icon cloud ── */}
            <div className="mb-24">
              <div className="text-center mb-6">
                <Text3DFlip
                  as="h2"
                  className="justify-center text-3xl md:text-5xl font-black text-white mb-4"
                  flipTextClassName="text-white/40"
                >
                  My Tech Stack
                </Text3DFlip>
                <p className="text-white/60 max-w-2xl mx-auto">
                  Every language, framework, and tool I work with — drag the
                  cloud to explore.
                </p>
              </div>

              <div className="relative flex items-center justify-center overflow-hidden">
                <IconCloud
                  images={techs.map(
                    (t) => `https://cdn.simpleicons.org/${t.slug}/ffffff`,
                  )}
                />
              </div>

              <div className="flex flex-wrap justify-center gap-2 max-w-4xl mx-auto mt-6">
                {techs.map((t) => (
                  <span
                    key={t.name}
                    className="px-3 py-1 rounded-full text-sm text-white/70 bg-white/5 border border-white/15 hover:bg-white/10 hover:text-white transition-colors"
                  >
                    {t.name}
                  </span>
                ))}
              </div>
            </div>

            {/* ── Fun fact ── */}
            <div className="mb-24 max-w-3xl mx-auto">
              <h3 className="text-xl font-bold text-white mb-4 text-center">
                Fun Fact
              </h3>
              <Card className="bg-white/5 backdrop-blur-sm border border-white/10">
                <CardContent className="p-6">
                  <p className="text-white/80 italic text-center">
                    "{funFact}"
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* ── Closing ── */}
            <div className="text-center">
              <Text3DFlip
                as="h2"
                className="justify-center text-3xl md:text-4xl font-black text-white mb-6"
                flipTextClassName="text-white/40"
              >
                Let's Connect
              </Text3DFlip>
              <p className="text-xl text-white/70 mb-8 max-w-2xl mx-auto">
                Whether you want to discuss a project, talk about technology, or
                just say hello, I'd love to hear from you!
              </p>
              <Button
                asChild
                size="lg"
                className="bg-white text-black hover:bg-white/90"
              >
                <Link href="/contact">Get In Touch</Link>
              </Button>

              <div className="mt-8 text-white/60 font-mono text-sm">
                <p>while(alive) {'{'}</p>
                <p className="ml-4">code();</p>
                <p className="ml-4">learn();</p>
                <p className="ml-4">create();</p>
                <p>{'}'}</p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <FooterSection />
    </div>
  );
}
