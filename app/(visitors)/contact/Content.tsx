'use client';

import type React from 'react';

import { useState } from 'react';
import { Send } from 'lucide-react';
import { useToast } from '@/app/(visitors)/components/ui/use-toast';
import PageHead from '@/app/(visitors)/components/art/PageHead';
import FooterSection from '@/app/(visitors)/components/sections/FooterSection';
import Arrow from '@/app/(visitors)/components/art/Arrow';

export default function ContactPage() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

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
          subject: formData.subject,
          message: formData.message,
          to: 'derrickmugisha169@gmail.com', // The recipient email
        }),
      });

      const data = await response.json();

      if (response.ok) {
        // Show success notification
        toast({
          title: 'Message sent successfully!',
          description: 'Thank you! Your email has been sent to Derrick.',
          variant: 'default',
          className: 'bg-green-600 text-white border-green-700',
        });

        // Show success messages in form
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 5000);

        // Reset form after successful submission
        setFormData({
          name: '',
          email: '',
          subject: '',
          message: '',
        });
      } else {
        toast({
          title: 'Error sending messages',
          description: data.error || 'Something went wrong. Please try again.',
          variant: 'destructive',
        });
      }
    } catch (error) {
      toast({
        title: 'Error sending messages',
        description: 'An unexpected error occurred. Please try again later.',
        variant: 'destructive',
      });
      console.error('Error sending email:', error);
    } finally {
      setLoading(false);
    }
  };

  const YELLOW = '#ffd84d';
  const field =
    'w-full border-0 border-b-2 border-border bg-transparent px-0 py-3 font-art text-lg text-foreground placeholder:text-muted-foreground/60 focus:border-[var(--accent)] focus:outline-hidden focus:ring-0';
  const label = 'font-mono text-[11px] uppercase tracking-[0.24em] text-muted-foreground';
  const lines = [
    { k: 'Email', v: 'derrickmugisha169@gmail.com', href: 'mailto:derrickmugisha169@gmail.com' },
    { k: 'LinkedIn', v: 'Derrick Mugisha', href: 'https://www.linkedin.com/in/derrickmugisha/' },
    { k: 'WhatsApp', v: '+250 793 094 202', href: 'https://wa.me/250793094202' },
    { k: 'Phone', v: '+250 793 094 202', href: 'tel:+250793094202' },
  ];

  return (
    <div className="relative min-h-screen w-full">
      <main className="pb-24" style={{ '--accent': YELLOW } as React.CSSProperties}>
        <PageHead
          index="06"
          eyebrow="Contact"
          title="Let's Talk"
          description="Have a product in mind, or one that needs help? Tell me about it. I reply within a day."
          study={5}
          meta={['Kigali, Rwanda · GMT+2', 'Remote worldwide', 'Open for new projects']}
        />

        <div className="mx-auto grid max-w-[1700px] gap-16 px-4 pt-6 md:px-8 lg:grid-cols-12">
          <form onSubmit={handleSubmit} className="space-y-10 lg:col-span-7">
            {showSuccess && (
              <p role="status" className="rounded-2xl border border-emerald-400/40 bg-emerald-400/10 px-5 py-4 font-art text-emerald-300">
                Thank you. Your message is on its way to Derrick.
              </p>
            )}
            <div className="grid gap-10 md:grid-cols-2">
              <label className="block">
                <span className={label}>01 · Your name</span>
                <input id="name" name="name" value={formData.name} onChange={handleChange} required placeholder="Jane Doe" className={field} />
              </label>
              <label className="block">
                <span className={label}>02 · Your email</span>
                <input id="email" name="email" type="email" value={formData.email} onChange={handleChange} required placeholder="jane@company.com" className={field} />
              </label>
            </div>
            <label className="block">
              <span className={label}>03 · Subject</span>
              <input id="subject" name="subject" value={formData.subject} onChange={handleChange} required placeholder="A new product, a redesign, a question" className={field} />
            </label>
            <label className="block">
              <span className={label}>04 · Message</span>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                placeholder="What are you building, who is it for, and when do you need it?"
                className={`${field} resize-none`}
              />
            </label>
            <button
              type="submit"
              disabled={loading}
              className="group inline-flex items-center gap-3 rounded-full bg-[var(--accent)] px-7 py-4 font-art text-sm font-bold uppercase tracking-[0.12em] text-[#111322] transition-transform duration-300 hover:-rotate-1 disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              <Send className="h-4 w-4" />
              {loading ? 'Sending…' : 'Send message'}
            </button>
          </form>

          <aside className="lg:col-span-4 lg:col-start-9">
            <p className={label}>Direct lines</p>
            <ul className="mt-4 border-t border-border/70">
              {lines.map((l) => (
                <li key={l.k} className="border-b border-border/70">
                  <a
                    href={l.href}
                    target={l.href.startsWith('http') ? '_blank' : undefined}
                    rel={l.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="group flex items-baseline justify-between gap-4 py-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                  >
                    <span className="font-display text-[clamp(1.3rem,2vw,1.8rem)] uppercase text-foreground transition-colors group-hover:text-[var(--accent)]">{l.k}</span>
                    <span className="min-w-0 truncate font-mono text-xs text-muted-foreground">{l.v} <Arrow /></span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-10 rounded-[1.75rem] border border-border/70 p-7">
              <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.24em] text-foreground">
                <span aria-hidden className="inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                Available for new projects
              </p>
              <ol className="mt-6 space-y-3 font-art text-sm text-foreground/75">
                <li><span className="mr-3 font-mono text-muted-foreground">01</span>You write. Rough notes are fine.</li>
                <li><span className="mr-3 font-mono text-muted-foreground">02</span>I reply within a day with questions or a plan.</li>
                <li><span className="mr-3 font-mono text-muted-foreground">03</span>We agree scope, then I build in the open.</li>
              </ol>
            </div>
          </aside>
        </div>
      </main>

      <FooterSection />
    </div>
  );
}
