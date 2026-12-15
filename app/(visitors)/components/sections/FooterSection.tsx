'use client';

import { FaLinkedinIn } from 'react-icons/fa6';
import { SiGithub, SiGmail, SiWhatsapp, SiX } from 'react-icons/si';
import type { IconType } from 'react-icons';
import Rule from '@/app/(visitors)/components/art/Rule';
import Arrow from '@/app/(visitors)/components/art/Arrow';

/**
 * The footer is only the social part: one big row per real account. On hover a
 * row floods with the brand colour from the left. No page links: the header
 * and chapter rail already handle navigation.
 */

const SOCIALS: { name: string; handle: string; href: string; Icon: IconType; color: string; ink: string }[] = [
  { name: 'GitHub', handle: '@Derrick-MUGISHA', href: 'https://github.com/Derrick-MUGISHA', Icon: SiGithub, color: '#f0f0f0', ink: '#0d1117' },
  { name: 'LinkedIn', handle: 'Mugisha Derrick', href: 'https://www.linkedin.com/in/mugisha-derrick-479788332', Icon: FaLinkedinIn, color: '#0a66c2', ink: '#ffffff' },
  { name: 'X', handle: '@__derr1ck__', href: 'https://x.com/__derr1ck__', Icon: SiX, color: '#f0f0f0', ink: '#000000' },
  { name: 'WhatsApp', handle: '+250 793 094 202', href: 'https://wa.me/250793094202', Icon: SiWhatsapp, color: '#25d366', ink: '#06301a' },
  { name: 'Email', handle: 'derrickmugisha169@gmail.com', href: 'mailto:derrickmugisha169@gmail.com', Icon: SiGmail, color: '#ea4335', ink: '#ffffff' },
];

export default function FooterSection() {
  const external = (href: string) => href.startsWith('http');

  return (
    <footer aria-label="Social" className="relative border-t border-border/60 bg-background">
      <div className="mx-auto max-w-[1700px] px-4 pt-24 md:px-8 md:pt-32">
        <p className="mb-10 flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.25em] text-foreground/55">
          <span>Find me</span>
          <Rule />
          <span>Kigali, Rwanda</span>
        </p>

        <ul className="flex flex-col gap-2">
          {SOCIALS.map(({ name, handle, href, Icon, color, ink }) => (
            <li key={name} className="border-b border-border/60 pb-2 last:border-b-0">
              <a
                href={href}
                target={external(href) ? '_blank' : undefined}
                rel={external(href) ? 'noopener noreferrer' : undefined}
                className="group relative flex items-center gap-4 overflow-hidden rounded-2xl px-4 py-5 md:gap-8 md:px-8 md:py-7"
                style={{ '--brand': color, '--ink': ink } as React.CSSProperties}
              >
                {/* brand flood */}
                <span
                  aria-hidden
                  className="absolute inset-0 origin-left scale-x-0 rounded-2xl bg-[var(--brand)] transition-transform duration-500 ease-studio group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none"
                />
                <span className="relative grid h-11 w-11 shrink-0 place-items-center rounded-full border border-border text-foreground transition-colors duration-300 group-hover:border-transparent group-hover:bg-[var(--ink)] group-hover:text-[var(--brand)] md:h-14 md:w-14">
                  <Icon className="h-5 w-5 md:h-6 md:w-6" />
                </span>
                <span className="relative font-display text-[clamp(1.8rem,5vw,4.6rem)] uppercase leading-[1.2] text-foreground transition-colors duration-300 group-hover:text-[var(--ink)]">
                  {name}
                </span>
                <span className="relative ml-auto hidden truncate font-mono text-sm text-foreground/60 transition-colors duration-300 group-hover:text-[var(--ink)] sm:block md:text-base">
                  {handle}
                </span>
                <span aria-hidden className="relative text-2xl text-foreground/50 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[var(--ink)] md:text-3xl">
                  <Arrow />
                </span>
              </a>
            </li>
          ))}
        </ul>

        <p className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-border/60 pb-28 pt-10 font-mono text-xs text-foreground/50">
          <span>© {new Date().getFullYear()} Derrick Mugisha</span>
          <span>Designed and built in Kigali</span>
        </p>
      </div>
    </footer>
  );
}
