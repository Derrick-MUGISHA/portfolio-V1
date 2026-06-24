"use client";

import { Suspense } from "react";
import { motion } from "framer-motion";
import { Github } from "lucide-react";
import { Button } from "@/app/(visitors)/components/ui/button";
import GitHubActivity from "@/app/(visitors)/components/github-activity";
import type { GitHubData } from "@/types/github";

function GitHubSkeleton() {
  return (
    <div className="space-y-4 animate-pulse">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="glass rounded-2xl h-24 shimmer" />
        ))}
      </div>
      <div className="glass rounded-2xl h-48 shimmer" />
    </div>
  );
}

interface GitHubSectionProps {
  data: GitHubData | null;
  loading: boolean;
}

export default function GitHubSection({ data, loading }: GitHubSectionProps) {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-muted/30 dark:bg-card/50 backdrop-blur-md" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="inline-block text-xs font-bold tracking-widest uppercase text-muted-foreground mb-4 px-4 py-1.5 glass rounded-full"
          >
            Open Source
          </motion.span>
          <h2 className="section-title">GitHub Activity</h2>
          <p className="text-muted-foreground mt-2 text-sm sm:text-base leading-relaxed">
            Stay updated with my latest code contributions and projects.
          </p>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="font-mono text-xs text-amber-500 dark:text-yellow-400 mt-3"
          >
            {`git commit -m "Fixed bugs that shouldn't exist in parallel universes"`}
          </motion.p>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="max-w-5xl mx-auto"
        >
          {loading ? (
            <GitHubSkeleton />
          ) : (
            <GitHubActivity data={data} />
          )}

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="mt-8 text-center"
          >
            <Button
              asChild
              variant="outline"
              className="rounded-full gap-2 font-semibold glass border-border hover:bg-foreground hover:text-background transition-all"
            >
              <a
                href="https://github.com/Derrick-MUGISHA"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github className="h-4 w-4" />
                View GitHub Profile
              </a>
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
