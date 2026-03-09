"use client";

import Link from "next/link";
import Image from "next/image";
import { useMemo } from "react";
import { ArrowLeft, Github, ExternalLink } from "lucide-react";
import { Button } from "@/app/(visitors)/components/ui/button";

// 🟢 Move your featuredProjects array into a shared file
import { featuredProjects } from "@/lib/projects"; 

export default function ProjectPage({ params }: { params: { id: string } }) {
  const { id } = params;

  // Find the project based on ID
  const project = useMemo(
    () => featuredProjects.find((p) => p.id === id),
    [id]
  );

  if (!project) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center">
        <h1 className="text-2xl font-bold">Project not found</h1>
        <Link href="/#work" className="mt-4 text-primary underline">
          Back to Projects
        </Link>
      </div>
    );
  }

  return (
    <main className="flex-1">
      <section className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6 space-y-8">
          {/* Back Link */}
          <Link
            href="/#work"
            className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Projects
          </Link>

          {/* Project Header */}
          <div className="space-y-4">
            <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl">
              {project.title}
            </h1>
            <p className="text-muted-foreground md:text-xl">
              {project.description}
            </p>
          </div>

          {/* Hero Image */}
          <div className="overflow-hidden rounded-lg border">
            <Image
              src={project.image || "/placeholder.svg"}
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
                <h2 className="text-2xl font-bold">Project Overview</h2>
                <p className="text-muted-foreground">
                  {project.description}
                </p>
              </div>

              <div className="space-y-4">
                <h2 className="text-2xl font-bold">Technologies Used</h2>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-lg border text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right - Links */}
            <aside className="space-y-4">
              <Button asChild className="w-full gap-2">
                <a
                  href={project.demoLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="h-4 w-4" /> Live Demo
                </a>
              </Button>
              <Button asChild variant="outline" className="w-full gap-2">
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
      </section>
    </main>
  );
}
