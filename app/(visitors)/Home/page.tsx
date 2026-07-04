import React from 'react';
import type { Metadata } from 'next';
import Hero from '../components/Home/Hero';
import FooterSection from '../components/sections/FooterSection';

export const metadata: Metadata = {
  title:
    'Derrick Mugisha | Premium Digital Solutions — Build Faster. Scale Smarter.',
  description:
    'Transform your business with intelligent technology solutions designed for performance, security, and sustainable growth.',
  keywords: [
    'digital solutions',
    'web development',
    'software engineering',
    'technology consulting',
    'Derrick Mugisha',
  ],
  openGraph: {
    title: 'Derrick Mugisha | Premium Digital Solutions',
    description:
      'Transform your business with intelligent technology solutions designed for performance, security, and sustainable growth.',
    url: 'https://derrickmugisha.com',
    siteName: 'Derrick Mugisha',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Derrick Mugisha | Premium Digital Solutions',
    description:
      'Transform your business with intelligent technology solutions designed for performance, security, and sustainable growth.',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Derrick Mugisha',
  url: 'https://derrickmugisha.com',
  description:
    'Transform your business with intelligent technology solutions designed for performance, security, and sustainable growth.',
  foundingDate: '2024',
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'inquiries',
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <FooterSection />
    </>
  );
}
