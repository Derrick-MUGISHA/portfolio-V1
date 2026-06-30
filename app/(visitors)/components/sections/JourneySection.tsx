'use client';

import { motion } from 'framer-motion';
import Timeline from '@/app/(visitors)/components/timeline';

export default function JourneySection() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-background/70 backdrop-blur-md" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mx-auto text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35 }}
            className="inline-block text-xs font-bold tracking-widest uppercase text-muted-foreground mb-4 px-4 py-1.5 glass rounded-full"
          >
            Experience
          </motion.span>
          <h2 className="section-title">My Journey</h2>
          <p className="text-muted-foreground mt-2 text-sm sm:text-base leading-relaxed">
            A timeline of my professional experience and key milestones.
          </p>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.25 }}
            className="font-mono text-xs text-violet-500 dark:text-violet-400 mt-3"
          >
            {`for (let year = startYear; year <= currentYear; year++) { levelUp(); }`}
          </motion.p>
        </motion.div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="max-w-5xl mx-auto"
        >
          <Timeline />
        </motion.div>
      </div>
    </section>
  );
}
