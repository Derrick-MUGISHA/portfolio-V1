'use client';

import type React from 'react';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Send,
  Code,
  Server,
  Palette,
  Database,
  Globe,
  Smartphone,
  Cpu,
  Cloud,
} from 'lucide-react';
import { useToast } from '@/app/(visitors)/components/ui/use-toast';
import Image from 'next/image';
import { scrollToTarget } from '@/lib/smooth-scroll';
import PageHead from '@/app/(visitors)/components/art/PageHead';
import { CHAPTER_COLORS } from '@/app/(visitors)/components/art/Doodle';
import { STUDIES } from '@/lib/masterpieces';
import FooterSection from '@/app/(visitors)/components/sections/FooterSection';
import Rule from '@/app/(visitors)/components/art/Rule';
import Arrow from '@/app/(visitors)/components/art/Arrow';

export default function ServicesPage() {
  const { toast } = useToast();
  const stackRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const [active, setActive] = useState(0);

  // Which service chapter is in the middle of the screen drives the sticky
  // index; each chapter's drawing drifts against the scroll.
  useEffect(() => {
    const root = stackRef.current;
    if (!root) return;
    const chapters = Array.from(root.querySelectorAll<HTMLElement>('[data-svc]'));
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(Number((e.target as HTMLElement).dataset.svc))),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    chapters.forEach((c) => io.observe(c));

    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      chapters.forEach((c, i) => {
        const art = c.querySelector('[data-svc-art]');
        if (art) {
          gsap.fromTo(
            art,
            { yPercent: 18, rotate: i % 2 ? 6 : -6, opacity: 0.2 },
            { yPercent: -18, rotate: i % 2 ? -3 : 3, opacity: 0.9, ease: 'none', scrollTrigger: { trigger: c, start: 'top bottom', end: 'bottom top', scrub: true } },
          );
        }
        gsap.from(c.querySelectorAll('[data-svc-rise]'), {
          yPercent: 40,
          opacity: 0,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: { trigger: c, start: 'top 75%', end: 'top 35%', scrub: 0.6 },
        });
      });
    });
    return () => {
      io.disconnect();
      media.revert();
    };
  }, []);

  const go = (i: number) => {
    scrollToTarget(`#svc-${i}`, -96);
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuccessMessage('');

    try {
      // Send data to API route
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: `Service Inquiry: ${formData.service}`,
          message: formData.message,
          to: 'derrickmugisha169@gmail.com', // The recipient email
          type: 'service-inquiry', // Helps identify the form type
        }),
      });

      const data = await response.json();

      if (response.ok) {
        // Set success messages with green notification
        setSuccessMessage('Email successfully sent to Derrick!');

        toast({
          title: 'Inquiry sent!',
          description:
            "Thank you for your interest. I'll get back to you soon about your project.",
          variant: 'default', // Using default variant
        });

        // Reset form after successful submission
        setFormData({
          name: '',
          email: '',
          service: '',
          message: '',
        });
      } else {
        toast({
          title: 'Error sending inquiry',
          description: data.error || 'Something went wrong. Please try again.',
          variant: 'destructive',
        });
      }
    } catch (error) {
      toast({
        title: 'Error sending inquiry',
        description: 'An unexpected error occurred. Please try again later.',
        variant: 'destructive',
      });
      console.error('Error sending email:', error);
    } finally {
      setLoading(false);
    }
  };

  const services = [
    {
      title: 'Frontend Development',
      description:
        'Creating responsive, modern, and interactive user interfaces with React, Next.js, and Three.js.',
      details:
        'From a static landing page to a rich interactive product, I build interfaces that load fast, feel smooth, and work on every screen size. I use React and Next.js for structure and performance, Tailwind for consistent styling, and Three.js or GSAP where motion and 3D genuinely add value, never as decoration for its own sake.',
      icon: <Code className="h-7 w-7 text-white/80" />,
      features: [
        'Responsive web design',
        'Interactive 3D experiences',
        'Single page applications',
        'Progressive web apps',
        'Animations and transitions',
      ],
    },
    {
      title: 'Backend Development',
      description:
        'Building robust, scalable, and secure server-side applications with Node.js and various databases.',
      details:
        'I design and build the server side that keeps your product reliable under real traffic: clean REST or GraphQL APIs, sensible authentication and authorization, and data layers that stay fast as they grow. Everything ships with validation, error handling, and logging so problems surface early instead of in production.',
      icon: <Server className="h-7 w-7 text-white/80" />,
      features: [
        'RESTful API development',
        'GraphQL implementation',
        'Authentication & authorization',
        'Database design',
        'Performance optimization',
      ],
    },
    {
      title: 'UI/UX Design',
      description:
        'Designing intuitive and engaging user interfaces and experiences that delight users and achieve business goals.',
      details:
        'Good design is invisible: users just get where they need to go. I start from user research and flows, wireframe and prototype in Figma, and iterate with real feedback before a line of code is written. The result is a coherent design system your product can grow with, not a one-off set of screens.',
      icon: <Palette className="h-7 w-7 text-white/80" />,
      features: [
        'User research',
        'Wireframing & prototyping',
        'Visual design',
        'Usability testing',
        'Design systems',
      ],
    },
    {
      title: 'Database Design',
      description:
        'Creating efficient and secure database structures for optimal data management and retrieval.',
      details:
        'The database is the foundation everything else stands on. I model your domain carefully SQL or NoSQL depending on the problem index for the queries you actually run, and plan migrations so schema changes never take your product down. Data integrity and backup strategy are part of the design, not an afterthought.',
      icon: <Database className="h-7 w-7 text-white/80" />,
      features: [
        'Schema design',
        'Data modeling',
        'Query optimization',
        'Migration strategies',
        'NoSQL & SQL databases',
      ],
    },
    {
      title: 'Web Performance',
      description:
        'Optimizing websites and applications for speed, efficiency, and better user experience.',
      details:
        'Every second of load time costs you users. I audit with real metrics Core Web Vitals, bundle analysis, waterfall traces then fix what actually matters: code splitting, image and asset optimization, caching, and rendering strategy. You get measurable before/after numbers, not vague promises.',
      icon: <Globe className="h-7 w-7 text-white/80" />,
      features: [
        'Performance auditing',
        'Load time optimization',
        'Code splitting',
        'Asset optimization',
        'Caching strategies',
      ],
    },
    {
      title: 'Mobile Development',
      description:
        'Building native and cross-platform mobile applications for iOS and Android.',
      details:
        'One codebase, both platforms: with React Native and progressive web app techniques I ship mobile experiences that feel native smooth gestures, offline support, push notifications without the cost of maintaining two separate apps. I handle the full path from first build to app store release.',
      icon: <Smartphone className="h-7 w-7 text-white/80" />,
      features: [
        'React Native development',
        'Progressive web apps',
        'Mobile-first design',
        'App store deployment',
        'Push notifications',
      ],
    },
    {
      title: 'System Architecture',
      description:
        'Designing scalable and maintainable system architectures for complex applications.',
      details:
        'Before code comes structure. I map your requirements to an architecture that fits monolith, microservices, or serverless and document the trade-offs so the team understands why. The goal is a system that a growing team can work on without stepping on each other, and that scales when traffic does.',
      icon: <Cpu className="h-7 w-7 text-white/80" />,
      features: [
        'Microservices design',
        'Serverless architecture',
        'Distributed systems',
        'High availability systems',
        'Scalability planning',
      ],
    },
    {
      title: 'Cloud Services',
      description:
        'Deploying and managing applications on cloud platforms like AWS, Azure, and Google Cloud.',
      details:
        'I take your application from “works on my machine” to running reliably in the cloud: infrastructure as code, CI/CD pipelines that deploy on every merge, and monitoring so you know about issues before your users do. I also keep an eye on the bill cost optimization is part of the job.',
      icon: <Cloud className="h-7 w-7 text-white/80" />,
      features: [
        'Cloud migration',
        'Infrastructure as code',
        'Serverless deployment',
        'CI/CD pipelines',
        'Cost optimization',
      ],
    },
  ];

  const PINK = CHAPTER_COLORS['02'];
  const field =
    'w-full border-0 border-b-2 border-border bg-transparent px-0 py-3 font-art text-lg text-foreground placeholder:text-muted-foreground/50 focus:border-[var(--accent)] focus:outline-hidden focus:ring-0';
  const label = 'font-mono text-[11px] uppercase tracking-[0.24em] text-muted-foreground';
  const filled = [formData.service, formData.name, formData.email, formData.message].filter(Boolean).length;

  return (
    <div className="relative min-h-screen w-full">
      <main style={{ '--accent': PINK } as React.CSSProperties}>
        <PageHead
          variant="center"
          index="02"
          eyebrow="What I do"
          title="Services"
          description="Design and engineering for products that have to work: interfaces, the systems behind them, and the pipeline that ships them."
          study={4}
          meta={[`${services.length} disciplines`, 'One person, start to finish', 'Kigali · remote worldwide']}
        />

        {/* ── Index + chapters: the left column stays, the right one explains ── */}
        <div ref={stackRef} className="mx-auto grid max-w-[1700px] gap-10 px-4 pb-24 md:px-8 lg:grid-cols-12">
          <nav aria-label="Services" className="hidden lg:col-span-4 lg:block">
            <div className="sticky top-28">
              <p className={label}>The index</p>
              <ol className="mt-6 border-t border-border/70">
                {services.map((sv, i) => {
                  const on = i === active;
                  return (
                    <li key={sv.title} className="border-b border-border/70">
                      <button
                        type="button"
                        onClick={() => go(i)}
                        aria-current={on ? 'true' : undefined}
                        className="flex w-full items-baseline gap-4 py-3 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                      >
                        <span className="font-mono text-[11px] tabular-nums" style={{ color: on ? PINK : undefined }}>
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span
                          className={`uppercase leading-[1.15] transition-all duration-500 ${on ? 'font-display text-[1.7rem] text-foreground' : 'font-art text-sm font-semibold tracking-[0.06em] text-muted-foreground hover:text-foreground'}`}
                        >
                          {sv.title}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
              <Rule color={PINK} progress={(active + 1) / services.length} className="mt-6 w-full" />
            </div>
          </nav>

          <div className="lg:col-span-8">
            {services.map((service, index) => {
              const art = STUDIES[(index + 5) % STUDIES.length];
              return (
                <section
                  key={service.title}
                  id={`svc-${index}`}
                  data-svc={index}
                  className="relative scroll-mt-28 border-t border-border/70 py-20 md:min-h-[90svh] md:py-28"
                >
                  <figure aria-hidden data-svc-art className="pointer-events-none absolute right-0 top-16 w-[min(38%,320px)] opacity-60">
                    <Image src={art.src} alt="" width={art.w} height={art.h} sizes="320px" className="h-auto w-full" />
                    <figcaption className="mt-2 text-right font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
                      {art.title} · after {art.artist}
                    </figcaption>
                  </figure>

                  <div className="relative max-w-3xl">
                    <p data-svc-rise className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.24em]" style={{ color: PINK }}>
                      <span className="grid h-10 w-10 place-items-center rounded-full border border-current [&_svg]:h-5 [&_svg]:w-5 [&_svg]:text-current">{service.icon}</span>
                      Chapter {String(index + 1).padStart(2, '0')} of {String(services.length).padStart(2, '0')}
                    </p>
                    <h2 data-svc-rise className="mt-8 font-display uppercase leading-[1.12] text-foreground text-[clamp(2.2rem,5vw,4.8rem)]">
                      {service.title}
                    </h2>
                    <p data-svc-rise className="mt-6 font-art text-xl font-semibold leading-snug text-foreground md:text-2xl">
                      {service.description}
                    </p>
                    <p data-svc-rise className="mt-6 max-w-2xl font-art text-base leading-[1.8] text-foreground/70 md:text-lg">
                      {service.details}
                    </p>

                    <div data-svc-rise className="mt-10">
                      <p className={label}>What you get</p>
                      <ul className="mt-4 grid gap-x-8 sm:grid-cols-2">
                        {service.features.map((feature, fi) => (
                          <li key={feature} className="flex items-baseline gap-3 border-b border-border/60 py-3 font-art text-base text-foreground/85">
                            <span className="font-mono text-[10px] text-muted-foreground">{String(fi + 1).padStart(2, '0')}</span>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link
                      data-svc-rise
                      href="#contact-form"
                      onClick={() => setFormData((prev) => ({ ...prev, service: service.title }))}
                      className="group mt-10 inline-flex items-center gap-3 font-art text-sm font-bold uppercase tracking-[0.14em] text-foreground"
                    >
                      <span className="grid h-11 w-11 place-items-center rounded-full text-[#111322] transition-transform duration-300 group-hover:rotate-45" style={{ background: PINK }}><Arrow /></span>
                      Brief me on {service.title.toLowerCase()}
                    </Link>
                  </div>
                </section>
              );
            })}
          </div>
        </div>

        {/* ── Brief builder: the ticket on the left writes itself as you fill the form ── */}
        <section id="contact-form" className="scroll-mt-24 border-t border-border/70 bg-[#0d0d10]">
          <div className="mx-auto grid max-w-[1700px] gap-14 px-4 py-24 md:px-8 md:py-32 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <p className={label} style={{ color: PINK }}>02 · Start here</p>
                <h2 className="mt-5 font-display uppercase leading-[1.12] text-foreground text-[clamp(2.4rem,5vw,4.6rem)]">
                  Write the brief
                </h2>
                <p className="mt-4 max-w-md font-art text-lg leading-snug text-foreground/70">
                  Four short answers. I reply within a day with next steps, scope and a proposal.
                </p>

                {/* live brief */}
                <div aria-live="polite" className="relative mt-10 max-w-md rotate-[-1.5deg] rounded-[1.25rem] border-2 border-dashed p-6" style={{ borderColor: `${PINK}88` }}>
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
                    <span>Brief · draft</span>
                    <span style={{ color: PINK }}>{filled}/4</span>
                  </div>
                  <p className="mt-5 font-display text-2xl uppercase leading-[1.15] text-foreground">
                    {formData.service || 'A new project'}
                  </p>
                  <dl className="mt-5 space-y-2 font-art text-sm">
                    <div className="flex gap-3"><dt className="w-14 shrink-0 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">From</dt><dd className="text-foreground/85">{formData.name || '…'}</dd></div>
                    <div className="flex gap-3"><dt className="w-14 shrink-0 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Reply</dt><dd className="truncate text-foreground/85">{formData.email || '…'}</dd></div>
                    <div className="flex gap-3"><dt className="w-14 shrink-0 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Notes</dt><dd className="line-clamp-3 text-foreground/70">{formData.message || 'Goals, timeline, budget…'}</dd></div>
                  </dl>
                  <Rule color={PINK} progress={filled / 4} className="mt-6 w-full" />
                </div>

                <p className="mt-8 font-art text-sm text-foreground/60">
                  Rather talk?{' '}
                  <a href="https://wa.me/250793094202" target="_blank" rel="noopener noreferrer" className="font-bold text-foreground underline-offset-4 hover:underline">WhatsApp ↗</a>
                  {' · '}
                  <a href="mailto:derrickmugisha169@gmail.com" className="font-bold text-foreground underline-offset-4 hover:underline">Email <Arrow /></a>
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-12 lg:col-span-7">
              {successMessage && (
                <p role="status" className="rounded-2xl border border-emerald-400/40 bg-emerald-400/10 px-5 py-4 font-art text-emerald-300">
                  {successMessage}
                </p>
              )}

              <fieldset>
                <legend className={`${label} mb-5`}>01 · What do you need?</legend>
                <div className="grid gap-2 sm:grid-cols-2">
                  {[...services.map((sv) => sv.title), 'Other'].map((title, i) => {
                    const on = formData.service === title;
                    return (
                      <button
                        key={title}
                        type="button"
                        aria-pressed={on}
                        onClick={() => setFormData((prev) => ({ ...prev, service: title }))}
                        className={`flex items-center justify-between rounded-2xl border-2 px-4 py-3 text-left font-art text-sm font-bold transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${
                          on ? 'border-[var(--accent)] bg-[var(--accent)] text-[#111322]' : 'border-border text-foreground/80 hover:-translate-y-0.5 hover:border-foreground/50'
                        }`}
                      >
                        {title}
                        <span className="font-mono text-[10px] opacity-60">{String(i + 1).padStart(2, '0')}</span>
                      </button>
                    );
                  })}
                </div>
                <select id="service" name="service" value={formData.service} onChange={handleChange} required className="sr-only" tabIndex={-1} aria-hidden>
                  <option value="" />
                  {[...services.map((sv) => sv.title), 'Other'].map((title) => (
                    <option key={title} value={title}>{title}</option>
                  ))}
                </select>
              </fieldset>

              <div className="grid gap-10 md:grid-cols-2">
                <label className="block">
                  <span className={label}>02 · Your name</span>
                  <input id="name" name="name" value={formData.name} onChange={handleChange} required placeholder="Jane Doe" className={field} />
                </label>
                <label className="block">
                  <span className={label}>03 · Your email</span>
                  <input id="email" name="email" type="email" value={formData.email} onChange={handleChange} required placeholder="jane@company.com" className={field} />
                </label>
              </div>

              <label className="block">
                <span className={label}>04 · The project</span>
                <textarea id="message" name="message" value={formData.message} onChange={handleChange} required rows={4} placeholder="Goals, timeline, budget, links. Rough notes are fine." className={`${field} resize-none`} />
              </label>

              <div className="flex flex-wrap items-center gap-6">
                <button
                  type="submit"
                  disabled={loading}
                  className="group inline-flex items-center gap-3 rounded-full px-7 py-4 font-art text-sm font-bold uppercase tracking-[0.12em] text-[#111322] transition-transform duration-300 hover:-rotate-1 disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
                  style={{ background: PINK }}
                >
                  <Send className="h-4 w-4" />
                  {loading ? 'Sending…' : 'Send the brief'}
                </button>
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Replies within a day</span>
              </div>
            </form>
          </div>
        </section>
      </main>
      <FooterSection />
    </div>
  );
}
