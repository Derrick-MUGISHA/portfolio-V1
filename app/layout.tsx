import type { Metadata, Viewport } from 'next/types';
import { Inter } from 'next/font/google';
import '@/app/globals.css';
import { ThemeProvider } from '@/app/(visitors)/components/theme-provider';
import { QueryProvider } from '@/app/(visitors)/components/query-provider';
import { ReduxProvider } from '@/app/(visitors)/components/redux-provider';
import ResponsiveNavigation from '@/app/(visitors)/components/shared/responsive-navigation';
import LoadingScreen from '@/app/(visitors)/components/loading-screen';
import WhatsAppContact from '@/app/(visitors)/components/whatsapp-contact';
import { FloatingThemeToggle } from '@/app/(visitors)/components/theme-toggle';
import 'remixicon/fonts/remixicon.css';
import Script from 'next/script';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  preload: true,
});

export const metadata: Metadata = {
  title: 'DERRICK MUGISHA - Full Stack Software Developer',
  description:
    'Derrick Mugisha — Full Stack Software Developer & UI/UX Designer based in Kigali, Rwanda. Specializing in React, Next.js, TypeScript, Python, Java, and building exceptional digital experiences.',

  keywords: [
    'Derrick Mugisha',
    'Derrick MUGISHA',
    'software developer Rwanda',
    'full stack developer Kigali',
    'Next.js developer',
    'React developer',
    'TypeScript developer',
    'UI UX designer',
    'web developer Africa',
    'Python developer',
    'Java developer',
    'portfolio',
  ],

  metadataBase: new URL('https://derr1ck.vercel.app'),
  alternates: {
    canonical: 'https://derr1ck.vercel.app',
  },
  verification: {
    google: 'dIz5T8N4WLx8VeWF01M2IA1-MU3QmOrj0WWqAX5hcXE',
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.svg',
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    title: 'DERRICK MUGISHA - Full Stack Software Developer',
    description:
      'Explore the portfolio of Derrick Mugisha – Developer, Designer, and Tech Visionary building beautiful digital experiences.',
    url: 'https://derr1ck.vercel.app',
    siteName: 'Derrick Mugisha Portfolio',
    images: [
      {
        url: '/images/188050182.png',
        width: 1200,
        height: 630,
        alt: 'Derrick Mugisha Portfolio Preview',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DERRICK MUGISHA - Full Stack Software Developer',
    description:
      'Explore the portfolio of Derrick Mugisha – Developer, Designer, and Tech Visionary.',
    images: ['/images/188050182.png'],
    creator: '@__derr1ck__',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f4f4f6' },
    { media: '(prefers-color-scheme: dark)', color: '#0b0c12' },
  ],
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Derrick Mugisha',
  url: 'https://derr1ck.vercel.app',
  image: 'https://derr1ck.vercel.app/images/188050182.png',
  sameAs: [
    'https://github.com/Derrick-MUGISHA',
    'https://www.linkedin.com/in/mugisha-derrick-479788332',
    'https://x.com/__derr1ck__',
  ],
  jobTitle: 'Full Stack Software Developer',
  worksFor: {
    '@type': 'Organization',
    name: 'Freelance',
  },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Kigali',
    addressCountry: 'RW',
  },
  knowsAbout: [
    'React',
    'Next.js',
    'TypeScript',
    'JavaScript',
    'Python',
    'Java',
    'Node.js',
    'UI/UX Design',
    'Full Stack Development',
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={inter.className}>
        <ReduxProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            themes={['light', 'dark']}
          >
            <QueryProvider>
              <LoadingScreen />
              <ResponsiveNavigation />
              <FloatingThemeToggle />
              {children}
              <WhatsAppContact />
            </QueryProvider>
          </ThemeProvider>
        </ReduxProvider>

        {/* Google Analytics - single instance */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-0Z7K6WH4RH"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-0Z7K6WH4RH');
          `}
        </Script>
      </body>
    </html>
  );
}
