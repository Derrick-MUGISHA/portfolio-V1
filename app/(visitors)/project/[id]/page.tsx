'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useMemo, use } from 'react';
import FooterSection from '@/app/(visitors)/components/sections/FooterSection';
import TechIcon from '@/app/(visitors)/components/art/TechIcon';
import { featuredProjects } from '@/lib/projects';
import Rule from '@/app/(visitors)/components/art/Rule';
import Arrow from '@/app/(visitors)/components/art/Arrow';

const LIME = '#b8f55a';

export default function ProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const index = useMemo(() => featuredProjects.findIndex((p) => p.id === id), [id]);
  const project = index >= 0 ? featuredProjects[index] : undefined;

  if (!project) {
    return (
      <div className="relative min-h-screen w-full">
        <main className="mx-auto max-w-3xl px-4 pb-32 pt-40 text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-muted-foreground">Work · 404</p>
          <h1 className="mt-6 font-display text-[clamp(2.2rem,6vw,4.5rem)] uppercase leading-[1.15] text-foreground">Project not found</h1>
          <Link href="/work" className="mt-8 inline-flex rounded-full bg-foreground px-6 py-3 font-art text-sm font-bold uppercase tracking-[0.12em] text-background">
            See all the work
          </Link>
        </main>
        <FooterSection />
      </div>
    );
  }

  const next = featuredProjects[(index + 1) % featuredProjects.length];
  const no = String(index + 1).padStart(2, '0');
  const links = [
    { label: 'Live site', href: project.demoLink },
    { label: 'Source code', href: project.githubLink },
  ].filter((l) => l.href && l.href !== '#');

  return (
    <div className="relative min-h-screen w-full">
      <main className="pb-24">
        <header className="mx-auto max-w-[1700px] px-4 pt-32 md:px-8 md:pt-40">
          <p className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.24em]">
            <span style={{ color: LIME }}>Case study No. {no}</span>
            <Rule color={LIME} className="max-w-[10rem]" />
          </p>
          <h1 className="mt-10 max-w-6xl font-display text-[clamp(2.2rem,6.4vw,6.4rem)] uppercase leading-[1.12] text-foreground">
            {project.title}
          </h1>
          <div className="mt-8 grid gap-6 border-t border-border/60 pt-6 lg:grid-cols-12">
            <p className="font-art text-lg leading-relaxed text-foreground/80 md:text-xl lg:col-span-7">{project.description}</p>
            <div className="flex flex-wrap items-start gap-3 lg:col-span-5 lg:justify-end">
              {links.map((l, i) => (
                <a
                  key={l.label}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 rounded-full px-6 py-3 font-art text-sm font-bold uppercase tracking-[0.12em] transition-transform duration-300 hover:-rotate-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 ${
                    i === 0 ? 'text-[#111322]' : 'border-2 border-border text-foreground'
                  }`}
                  style={i === 0 ? { background: LIME } : undefined}
                >
                  {l.label} <span aria-hidden><Arrow /></span>
                </a>
              ))}
            </div>
          </div>
        </header>

        <figure className="mx-auto mt-12 max-w-[1700px] px-4 md:px-8">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-black md:aspect-[16/9]">
            <Image
              src={project.image || '/placeholder.svg'}
              width={1600}
              height={900}
              priority
              sizes="(min-width: 1700px) 1640px, 100vw"
              alt={project.title}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        </figure>

        <section className="mx-auto mt-16 grid max-w-[1700px] gap-12 px-4 md:px-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.24em]" style={{ color: LIME }}>Overview</p>
            <p className="mt-4 font-art text-lg leading-[1.8] text-foreground/80">{project.description}</p>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <p className="font-mono text-[11px] uppercase tracking-[0.24em]" style={{ color: LIME }}>Built with</p>
            <ul className="mt-4 border-t border-border/60">
              {project.technologies.map((tech) => (
                <li key={tech} className="flex items-center gap-3 border-b border-border/60 py-3 font-art text-base font-semibold text-foreground/85">
                  <TechIcon name={tech} />
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* next project */}
        {next && next.id !== project.id && (
          <Link
            href={`/project/${next.id}`}
            className="group mx-auto mt-24 block max-w-[1700px] px-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 md:px-8"
          >
            <div className="border-t border-border/70 pt-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-muted-foreground">Next project <Arrow dir="right" /></p>
              <p className="mt-4 font-display text-[clamp(2rem,5.6vw,5.6rem)] uppercase leading-[1.12] text-foreground transition-colors group-hover:text-[var(--next)]" style={{ '--next': LIME } as React.CSSProperties}>
                {next.title}
              </p>
            </div>
          </Link>
        )}
      </main>
      <FooterSection />
    </div>
  );
}
