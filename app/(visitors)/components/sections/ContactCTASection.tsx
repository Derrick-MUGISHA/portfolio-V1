"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/app/(visitors)/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

export default function ContactCTASection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-background/70 backdrop-blur-md" />

      {/* Decorative orbs */}
      {!prefersReducedMotion && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-violet-500/5 dark:bg-violet-500/8 blur-3xl" />
        </div>
      )}

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl mx-auto text-center"
        >
          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
            className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-6 text-sm text-muted-foreground"
          >
            <Sparkles className="h-4 w-4 text-violet-500" />
            Available for new projects
          </motion.div>

          <h2 className="text-3xl md:text-5xl font-black mb-4 tracking-tight text-foreground">
            Ready to Start Your{" "}
            <span className="gradient-text-accent">Project?</span>
          </h2>

          <p className="text-muted-foreground text-sm sm:text-base mb-4 leading-relaxed">
            Let&apos;s discuss how I can help bring your ideas to life with
            cutting-edge technology and beautiful design.
          </p>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="font-mono text-xs text-cyan-500 dark:text-cyan-400 mb-10"
          >
            await project.start(yourIdea);
          </motion.p>

          <motion.div
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            <Button
              asChild
              size="lg"
              className="rounded-full px-10 py-6 text-base font-bold gap-2 shadow-lg shadow-foreground/10 dark:shadow-black/30"
            >
              <Link href="/contact">
                Let&apos;s Talk
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
