'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useMemo } from 'react';
import { ArrowLeft, Github, ExternalLink } from 'lucide-react';
import { Button } from '@/app/(visitors)/components/ui/button';
import { DemoOne } from '@/app/(visitors)/components/Newbg';
import FooterSection from '@/app/(visitors)/components/sections/FooterSection';

// 🟢 Move your featuredProjects array into a shared file
import { featuredProjects } from '@/lib/projects';

export default function ProjectPage({ params }: { params: { id: string } }) {
  const { id } = params;

  // Find the project based on ID
  const project = useMemo(
    () => featuredProjects.find((p) => p.id === id),
    [id],
  );

  if (!project) {
    return (
      <div className="relative min-h-screen w-full">
        <div className="fixed inset-0 w-full h-full -z-10">
          <DemoOne />
        </div>
        <div className="flex min-h-screen flex-col items-center justify-center">
          <h1 className="text-2xl font-bold text-white">Project not found</h1>
          <Link
            href="/#work"
            className="mt-4 text-white/70 underline hover:text-white transition-colors"
          >
            Back to Projects
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen w-full">
      {/* Full Screen Background */}
      <div className="fixed inset-0 w-full h-full -z-10">
        <DemoOne />
      </div>

      <main className="pt-24 pb-12">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <Button
              asChild
              variant="ghost"
              className="text-white hover:text-white/80 -ml-4"
            >
              <Link href="/#work" className="flex items-center">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Projects
              </Link>
            </Button>
          </div>

          <div className="max-w-6xl mx-auto space-y-8">
            {/* Project Header */}
            <div className="space-y-4">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl text-white">
                {project.title}
              </h1>
              <p className="text-white/70 md:text-xl">{project.description}</p>
            </div>

            {/* Hero Image */}
            <div className="overflow-hidden rounded-xl border border-white/20">
              <Image
                src={project.image || '/placeholder.svg'}
                width={1200}
                height={600}
                alt={project.title}
                className="w-full object-cover"
              />
            </div>

            {/* Details */}
            <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">
              {/* Left - Overview */}
              <div className="space-y-8">
                <div className="space-y-4">
                  <h2 className="text-2xl font-bold text-white">
                    Project Overview
                  </h2>
                  <p className="text-white/70">{project.description}</p>
                </div>

                <div className="space-y-4">
                  <h2 className="text-2xl font-bold text-white">
                    Technologies Used
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-lg border border-white/20 bg-white/5 backdrop-blur-sm text-sm text-white/80"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right - Links */}
              <aside className="space-y-4">
                <Button
                  asChild
                  className="w-full gap-2 bg-white text-black hover:bg-white/90"
                >
                  <a
                    href={project.demoLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink className="h-4 w-4" /> Live Demo
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="w-full gap-2 text-white border-white/20 hover:bg-white/10"
                >
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github className="h-4 w-4" /> View Code
                  </a>
                </Button>
              </aside>
            </div>
          </div>
        </div>
      </main>
      <FooterSection />
    </div>
  );
}
