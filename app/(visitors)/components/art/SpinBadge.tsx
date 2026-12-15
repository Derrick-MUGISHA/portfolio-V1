'use client';

import { useId } from 'react';
import Link from 'next/link';
import Arrow from '@/app/(visitors)/components/art/Arrow';

/**
 * Circular link: its label runs around a ring that spins slowly and speeds up
 * with scroll velocity (`--scroll-rot`, set by SmoothScroll).
 */
export default function SpinBadge({ href, label, className = '' }: { href: string; label: string; className?: string }) {
  const id = `badge-${useId().replace(/[^a-zA-Z0-9-]/g, '')}`;
  const text = `${label} ✦ ${label} ✦ `.toUpperCase();

  return (
    <Link href={href} aria-label={label} className={`spin-badge ${className}`}>
      <svg viewBox="0 0 200 200" aria-hidden className="spin-badge__ring">
        <defs>
          <path id={id} d="M100,100 m-76,0 a76,76 0 1,1 152,0 a76,76 0 1,1 -152,0" />
        </defs>
        <text>
          <textPath href={`#${id}`} textLength="470" lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      <span aria-hidden className="spin-badge__core"><Arrow /></span>
    </Link>
  );
}
