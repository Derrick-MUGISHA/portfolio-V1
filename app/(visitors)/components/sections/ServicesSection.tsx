'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { Button } from '@/app/(visitors)/components/ui/button';
import {
  ArrowRight,
  Globe,
  Smartphone,
  Palette,
  Server,
  Database,
  Rocket,
} from 'lucide-react';
import { useState } from 'react';

const services = [
  {
    title: 'Web Development',
    description:
      'Creating responsive, modern websites and web applications using the latest technologies and best practices.',
    icon: <Globe className="w-full h-full" />,
  },
  {
    title: 'Mobile Development',
    description:
      'Building native and cross-platform mobile applications for iOS and Android with seamless user experiences.',
    icon: <Smartphone className="w-full h-full" />,
  },
  {
    title: 'UI/UX Design',
    description:
      'Designing intuitive and engaging user interfaces and experiences that delight users and drive conversions.',
    icon: <Palette className="w-full h-full" />,
  },
  {
    title: 'Backend Development',
    description:
      'Developing robust and scalable server-side applications, REST APIs, and microservices with security in mind.',
    icon: <Server className="w-full h-full" />,
  },
  {
    title: 'Database Design',
    description:
      'Creating efficient and secure database structures for optimal data management and query performance.',
    icon: <Database className="w-full h-full" />,
  },
  {
    title: 'DevOps & Deployment',
    description:
      'Setting up CI/CD pipelines and managing cloud infrastructure for seamless, reliable deployment.',
    icon: <Rocket className="w-full h-full" />,
  },
];

export default function ServicesSection() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="services" className="py-24 relative overflow-hidden">
      {/* Background */}
      {/* <div className="absolute inset-0 bg-background/70 backdrop-blur-md" /> */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/40 to-background/60" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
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
            What I Do
          </motion.span>
          <h2 className="section-title">My Services</h2>
          <p className="text-muted-foreground mt-2 text-sm sm:text-base leading-relaxed">
            I offer a wide range of services to help businesses and individuals
            achieve their digital goals.
          </p>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.25 }}
            className="font-mono text-xs text-sky-500 dark:text-sky-400 mt-3"
          >
            {`function solveYourProblems() { return "Amazing Solutions"; }`}
          </motion.p>
        </motion.div>

        {/* Interactive Services Accordion / Flex Stack */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="flex flex-col lg:flex-row min-h-[400px] sm:min-h-[500px] lg:h-[500px] w-full gap-3 max-w-6xl mx-auto"
        >
          {services.map((service, index) => {
            const isActive = activeIndex === index;
            const springTransition = {
              type: 'spring' as const,
              stiffness: 280,
              damping: 32,
              mass: 0.9,
            };
            return (
              <motion.div
                key={service.title}
                layout
                onClick={() => setActiveIndex(index)}
                onMouseEnter={() => setActiveIndex(index)}
                animate={{
                  flex: isActive ? 5 : 1,
                }}
                transition={springTransition}
                style={{ willChange: 'flex' }}
                className={`relative group rounded-[2.5rem] border overflow-hidden cursor-pointer flex flex-col bg-zinc-200/40 dark:bg-zinc-900/40 border-zinc-300/50 dark:border-zinc-800/50 backdrop-blur-xl hover:bg-zinc-200/70 dark:hover:bg-zinc-800/60 transition-colors duration-300`}
              >
                {/* Active dark overlay to give depth when expanded */}
                <div
                  className={`absolute inset-0 bg-black/5 dark:bg-black/20 transition-opacity duration-700 ${isActive ? 'opacity-100' : 'opacity-0'}`}
                />

                <div
                  className={`relative z-10 flex flex-col h-full py-8 px-4 md:px-6 overflow-hidden items-center text-center ${isActive ? 'justify-center' : 'justify-between'}`}
                >
                  {/* Top part: Icon */}
                  <motion.div
                    layout="position"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    className={`w-10 h-10 lg:w-14 lg:h-14 shrink-0 transition-all duration-700 text-zinc-800 dark:text-zinc-200 ${isActive ? 'scale-125 mb-6' : 'scale-100 group-hover:scale-110 mb-4'}`}
                  >
                    {service.icon}
                  </motion.div>

                  {/* Bottom part: Title and Description */}
                  <motion.div
                    layout="position"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    className={`flex flex-col shrink-0 w-full items-center`}
                  >
                    {/* Active Title */}
                    {isActive ? (
                      <div className="w-full flex flex-col items-center">
                        <h3
                          className={`font-bold text-zinc-950 dark:text-white text-2xl lg:text-4xl whitespace-normal tracking-tight drop-shadow-sm`}
                        >
                          {service.title}
                        </h3>
                      </div>
                    ) : (
                      /* Inactive Title (Vertical on Desktop) */
                      <>
                        <h3
                          className={`font-bold text-zinc-800 dark:text-zinc-300 text-lg lg:hidden text-center leading-tight drop-shadow-sm`}
                        >
                          {service.title}
                        </h3>
                        <div className="hidden lg:flex w-full overflow-visible relative flex-1 min-h-[180px] items-end justify-center pb-4">
                          <h3
                            className={`font-bold text-zinc-500 dark:text-zinc-400 text-xl tracking-widest whitespace-nowrap transition-colors duration-300 group-hover:text-zinc-900 dark:group-hover:text-white`}
                            style={{
                              writingMode: 'vertical-rl',
                              transform: 'rotate(180deg)',
                            }}
                          >
                            {service.title}
                          </h3>
                        </div>
                      </>
                    )}

                    {/* Description & Button expand area */}
                    <div
                      className={`overflow-hidden flex flex-col items-center ${isActive ? 'max-h-64 opacity-100 mt-5' : 'max-h-0 opacity-0 mt-0'}`}
                      style={{ transition: 'max-height 0.5s cubic-bezier(0.22,1,0.36,1), opacity 0.35s ease, margin-top 0.35s ease' }}
                    >
                      <p className="text-sm md:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-md">
                        {service.description}
                      </p>
                      <div className="mt-8">
                        <Button
                          asChild
                          variant="outline"
                          size="sm"
                          className="rounded-full bg-transparent hover:bg-zinc-900 hover:text-white dark:hover:bg-white dark:hover:text-black border-zinc-400 dark:border-zinc-600 font-semibold transition-all duration-300"
                        >
                          <Link href="/services">
                            Explore Details{' '}
                            <ArrowRight className="ml-2 h-4 w-4" />
                          </Link>
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Global smooth scrolling behavior enabled via CSS */}
      </div>
    </section>
  );
}
